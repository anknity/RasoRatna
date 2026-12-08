import crypto from 'node:crypto'
import { ObjectId } from 'mongodb'
import {
  buildLogoutCookie,
  buildSessionCookie,
  createAdminToken,
  getAdminSession,
  verifyAdminCredentials,
} from './auth.mjs'
import {
  downloadSignedCloudinaryFile,
  extractPublicIdFromUrl,
  isCloudinaryConfigured,
  uploadResumeToCloudinary,
} from './cloudinary.mjs'
import { getDb } from './db.mjs'

const CANDIDATE_STATUSES = new Set([
  'Registered',
  'Contacted',
  'Shortlisted',
  'Interview Scheduled',
  'Selected',
  'Not Selected',
  'Withdrawn',
])

const INQUIRY_STATUSES = new Set(['New', 'Contacted', 'Quoted', 'Closed'])

function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...extraHeaders,
    },
  })
}

async function readJsonBody(req, maxBytes = 8 * 1024 * 1024) {
  const raw = await req.text()
  if (raw.length > maxBytes) {
    const err = new Error('Request payload exceeds allowed size.')
    err.statusCode = 413
    throw err
  }
  if (!raw.trim()) return {}
  try {
    return JSON.parse(raw)
  } catch {
    const err = new Error('Invalid JSON request body.')
    err.statusCode = 400
    throw err
  }
}

function normalizePath(urlStr) {
  const u = new URL(urlStr, 'http://localhost')
  let p = u.pathname
  if (p.startsWith('/.netlify/functions/api')) {
    p = '/api' + p.slice('/.netlify/functions/api'.length)
  }
  return { path: p.replace(/\/+$/, '') || '/', searchParams: u.searchParams, protocol: u.protocol }
}

function escapeRegex(str) {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function serializeDoc(doc) {
  if (!doc) return doc
  return {
    ...doc,
    _id: doc._id ? String(doc._id) : undefined,
  }
}

export async function handleApiRequest(req) {
  const method = req.method.toUpperCase()
  const { path, searchParams, protocol } = normalizePath(req.url)
  const isHttps = protocol === 'https:' || req.headers.get('x-forwarded-proto') === 'https'

  if (method === 'OPTIONS') {
    return new Response(null, { status: 204 })
  }

  try {
    // ── Public Health Check ──
    if (method === 'GET' && path === '/api/health') {
      let dbConnected = false
      try {
        const db = await getDb()
        await db.command({ ping: 1 })
        dbConnected = true
      } catch {
        dbConnected = false
      }
      return json({
        ok: true,
        dbConnected,
        cloudinaryConfigured: isCloudinaryConfigured(),
      })
    }

    // ── Public Cloudinary Resume Upload ──
    if (method === 'POST' && path === '/api/upload-resume') {
      const body = await readJsonBody(req, 8 * 1024 * 1024)
      const uploaded = await uploadResumeToCloudinary({
        filename: body.filename,
        mimeType: body.mimeType,
        base64: body.base64,
      })
      return json({ ok: true, ...uploaded }, 201)
    }

    // ── Public Job Seeker Registration Submission ──
    if (method === 'POST' && path === '/api/candidates/register') {
      const body = await readJsonBody(req, 512 * 1024)
      const personal = body.personal || {}
      const education = body.education || {}
      const preferences = body.preferences || {}
      const workHistory = body.workHistory || {}
      const documents = body.documents || {}
      const consent = body.consent || {}

      const candidateName = String(body.candidateName || personal.fullName || '').trim()
      const mobile = String(body.mobile || personal.mobile || '').trim()
      const district = String(personal.currentDistrict || '').trim()
      const city = String(personal.currentCityVillage || '').trim()
      const qualification = String(body.qualification || education.highestQualification || '').trim()
      const jobProfile = Array.isArray(body.jobProfile) ? body.jobProfile : preferences.jobRoles || []
      const preferredLocation = Array.isArray(body.preferredLocation)
        ? body.preferredLocation
        : preferences.preferredLocations || []
      const preferredJobTypes = Array.isArray(preferences.preferredJobTypes)
        ? preferences.preferredJobTypes
        : []
      const experience = String(body.experience || workHistory.workExperience || '').trim()

      if (!candidateName || !mobile || !district || !city || !qualification || !experience) {
        return json({ message: 'Missing required candidate profile details.' }, 400)
      }
      if (!jobProfile.length || !preferredLocation.length || !preferredJobTypes.length) {
        return json({ message: 'Job roles, locations, and job types are required.' }, 400)
      }
      if (
        !consent.accurate ||
        !consent.contactAllowed ||
        !consent.noGuaranteeAcknowledged ||
        !consent.shareWithEmployers
      ) {
        return json({ message: 'All four consent declarations are required.' }, 400)
      }

      const nowIso = new Date().toISOString()
      const registrationId = `SRR-${new Date().toISOString().slice(2, 10).replace(/-/g, '')}-${crypto
        .randomBytes(2)
        .toString('hex')
        .toUpperCase()}`

      const doc = {
        registrationId,
        candidateName,
        mobile,
        whatsapp: String(body.whatsapp || personal.whatsapp || mobile).trim(),
        email: String(body.email || personal.email || '').trim(),
        qualification,
        jobProfile,
        preferredLocation,
        experience,
        salaryExpectation: String(body.salaryExpectation || preferences.preferredSalary || '').trim(),
        registrationDate: nowIso,
        consent: {
          accurate: true,
          contactAllowed: true,
          noGuaranteeAcknowledged: true,
          shareWithEmployers: true,
          consentedAt: consent.consentedAt || nowIso,
        },
        status: 'Registered',
        notes: String(body.notes || workHistory.skillsDetails || '').trim(),
        adminNotes: '',
        personal: {
          fullName: candidateName,
          fatherOrGuardianName: String(personal.fatherOrGuardianName || '').trim(),
          mobile,
          whatsapp: String(personal.whatsapp || mobile).trim(),
          email: String(personal.email || '').trim(),
          age: typeof personal.age === 'number' ? personal.age : null,
          gender: String(personal.gender || '').trim(),
          currentDistrict: district,
          currentCityVillage: city,
          fullAddress: String(personal.fullAddress || '').trim(),
        },
        education: {
          highestQualification: qualification,
          courseTradeDegree: String(education.courseTradeDegree || '').trim(),
          passingYear: String(education.passingYear || '').trim(),
          institutionName: String(education.institutionName || '').trim(),
        },
        preferences: {
          jobRoles: jobProfile,
          otherJobRole: String(preferences.otherJobRole || '').trim(),
          preferredLocations: preferredLocation,
          willingToRelocate: String(preferences.willingToRelocate || '').trim(),
          preferredSalary: String(preferences.preferredSalary || '').trim(),
          preferredJobTypes,
          preferredShift: String(preferences.preferredShift || '').trim(),
        },
        workHistory: {
          workExperience: experience,
          previousCompany: String(workHistory.previousCompany || '').trim(),
          previousDesignation: String(workHistory.previousDesignation || '').trim(),
          skillsDetails: String(workHistory.skillsDetails || '').trim(),
          currentlyEmployed: String(workHistory.currentlyEmployed || '').trim(),
          expectedJoiningTime: String(workHistory.expectedJoiningTime || '').trim(),
        },
        documents: {
          resumeLink: String(documents.resumeLink || '').trim(),
          resumeFileUrl: String(documents.resumeFileUrl || '').trim(),
          resumeFileName: String(documents.resumeFileName || '').trim(),
          resumeCloudinaryId: String(documents.resumeCloudinaryId || '').trim(),
        },
        dataRightsNote: String(body.dataRightsNote || '').trim(),
        updatedAt: nowIso,
      }

      const db = await getDb()
      await db.collection('candidates').insertOne(doc)
      return json({ ok: true, registrationId, status: doc.status }, 201)
    }

    // ── Public Client / Footer Inquiry Submission ──
    if (method === 'POST' && path === '/api/inquiries') {
      const body = await readJsonBody(req, 256 * 1024)
      const source = String(body.source || 'contact-page').trim()
      const name = String(body.name || body.contactPerson || '').trim()
      const company = String(body.companyName || body.org || '').trim()
      const phone = String(body.phone || '').trim()
      const email = String(body.email || '').trim()

      if (!phone && !email) {
        return json({ message: 'Phone number or email address is required.' }, 400)
      }

      const nowIso = new Date().toISOString()
      const inquiryId = `INQ-${new Date().toISOString().slice(2, 10).replace(/-/g, '')}-${crypto
        .randomBytes(2)
        .toString('hex')
        .toUpperCase()}`

      const doc = {
        inquiryId,
        source,
        companyName: company,
        contactPerson: name,
        phone,
        email,
        engagementModel: String(body.engagementModel || '').trim(),
        sector: String(body.sector || body.service || '').trim(),
        location: String(body.location || '').trim(),
        headcount: String(body.headcount || '').trim(),
        shiftPattern: String(body.shiftPattern || '').trim(),
        timeline: String(body.timeline || '').trim(),
        notes: String(body.notes || body.message || '').trim(),
        status: 'New',
        adminNotes: '',
        createdAt: nowIso,
        updatedAt: nowIso,
      }

      const db = await getDb()
      await db.collection('inquiries').insertOne(doc)
      return json({ ok: true, inquiryId, status: doc.status }, 201)
    }

    // ── Admin Login / Logout / Session ──
    if (method === 'POST' && path === '/api/admin/login') {
      const body = await readJsonBody(req, 16 * 1024)
      const username = String(body.username || '').trim()
      const password = String(body.password || '')

      if (!verifyAdminCredentials(username, password)) {
        return json({ message: 'Invalid Admin ID or Password.' }, 401)
      }

      const token = createAdminToken(username)
      return json(
        { ok: true, token, user: { username } },
        200,
        { 'Set-Cookie': buildSessionCookie(token, isHttps) }
      )
    }

    if (method === 'POST' && path === '/api/admin/logout') {
      return json({ ok: true }, 200, { 'Set-Cookie': buildLogoutCookie(isHttps) })
    }

    if (method === 'GET' && path === '/api/admin/me') {
      const session = getAdminSession(req)
      if (!session) return json({ authenticated: false }, 401)
      return json({ authenticated: true, username: session.username })
    }

    // ── Protected /api/admin/* Routes ──
    if (path.startsWith('/api/admin/')) {
      const session = getAdminSession(req)
      if (!session) {
        return json({ message: 'Unauthorized. Please log in to Admin Dashboard.' }, 401)
      }

      const db = await getDb()
      const candidatesCol = db.collection('candidates')
      const inquiriesCol = db.collection('inquiries')

      // Overview KPIs
      if (method === 'GET' && path === '/api/admin/overview') {
        const [totalCandidates, statusAgg, totalInquiries, newInquiries, recentCandidates, recentInquiries] =
          await Promise.all([
            candidatesCol.countDocuments(),
            candidatesCol.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]).toArray(),
            inquiriesCol.countDocuments(),
            inquiriesCol.countDocuments({ status: 'New' }),
            candidatesCol.find().sort({ registrationDate: -1 }).limit(5).toArray(),
            inquiriesCol.find().sort({ createdAt: -1 }).limit(5).toArray(),
          ])

        const byStatus = {}
        for (const s of CANDIDATE_STATUSES) byStatus[s] = 0
        for (const row of statusAgg) {
          if (row?._id) byStatus[row._id] = row.count
        }

        return json({
          ok: true,
          cloudinaryConfigured: isCloudinaryConfigured(),
          stats: {
            totalCandidates,
            byStatus,
            totalInquiries,
            newInquiries,
          },
          recentCandidates: recentCandidates.map(serializeDoc),
          recentInquiries: recentInquiries.map(serializeDoc),
        })
      }

      // Candidates List
      if (method === 'GET' && path === '/api/admin/candidates') {
        const status = searchParams.get('status')?.trim()
        const q = searchParams.get('q')?.trim()
        const filter = {}
        if (status && status !== 'All') filter.status = status
        if (q) {
          const rx = new RegExp(escapeRegex(q), 'i')
          filter.$or = [
            { candidateName: rx },
            { registrationId: rx },
            { mobile: rx },
            { qualification: rx },
            { jobProfile: rx },
            { preferredLocation: rx },
            { 'personal.currentDistrict': rx },
            { 'personal.currentCityVillage': rx },
          ]
        }
        const rows = await candidatesCol.find(filter).sort({ registrationDate: -1 }).limit(500).toArray()
        return json({ ok: true, candidates: rows.map(serializeDoc) })
      }

      // Candidate Resume View / Download Proxy (Cloudinary Signed Download)
      const candResumeMatch = path.match(/^\/api\/admin\/candidates\/([^/]+)\/resume$/)
      if (candResumeMatch && method === 'GET') {
        const id = decodeURIComponent(candResumeMatch[1])
        if (!ObjectId.isValid(id)) {
          return json({ message: 'Invalid candidate ID.' }, 400)
        }
        const candidate = await candidatesCol.findOne({ _id: new ObjectId(id) })
        if (!candidate) return json({ message: 'Candidate not found.' }, 404)

        const docs = candidate.documents || {}
        const publicId = docs.resumeCloudinaryId || extractPublicIdFromUrl(docs.resumeFileUrl)
        if (!publicId) {
          return json({ message: 'No Cloudinary resume file found for this candidate.' }, 404)
        }

        const safeName = String(docs.resumeFileName || publicId.split('/').pop() || 'resume.pdf').replace(
          /[^a-zA-Z0-9._-]/g,
          '_'
        )
        const mode = searchParams.get('mode') === 'download' ? 'attachment' : 'inline'
        const { buffer, mimeType } = await downloadSignedCloudinaryFile(publicId, safeName)

        return new Response(buffer, {
          status: 200,
          headers: {
            'Content-Type': mimeType,
            'Content-Disposition': `${mode}; filename="${safeName}"`,
            'Cache-Control': 'no-store',
          },
        })
      }

      // Candidate Update / Delete
      const candMatch = path.match(/^\/api\/admin\/candidates\/([^/]+)$/)
      if (candMatch) {
        const id = decodeURIComponent(candMatch[1])
        if (!ObjectId.isValid(id)) {
          return json({ message: 'Invalid candidate ID.' }, 400)
        }
        const _id = new ObjectId(id)

        if (method === 'PATCH') {
          const body = await readJsonBody(req, 64 * 1024)
          const update = { updatedAt: new Date().toISOString() }
          if (body.status !== undefined) {
            if (!CANDIDATE_STATUSES.has(body.status)) {
              return json({ message: 'Invalid candidate status value.' }, 400)
            }
            update.status = body.status
          }
          if (body.adminNotes !== undefined) {
            update.adminNotes = String(body.adminNotes)
          }
          const updated = await candidatesCol.findOneAndUpdate(
            { _id },
            { $set: update },
            { returnDocument: 'after' }
          )
          if (!updated) return json({ message: 'Candidate not found.' }, 404)
          return json({ ok: true, candidate: serializeDoc(updated) })
        }

        if (method === 'DELETE') {
          const del = await candidatesCol.deleteOne({ _id })
          if (!del.deletedCount) return json({ message: 'Candidate not found.' }, 404)
          return json({ ok: true })
        }
      }

      // Inquiries List
      if (method === 'GET' && path === '/api/admin/inquiries') {
        const status = searchParams.get('status')?.trim()
        const q = searchParams.get('q')?.trim()
        const filter = {}
        if (status && status !== 'All') filter.status = status
        if (q) {
          const rx = new RegExp(escapeRegex(q), 'i')
          filter.$or = [
            { companyName: rx },
            { contactPerson: rx },
            { inquiryId: rx },
            { phone: rx },
            { email: rx },
            { sector: rx },
            { location: rx },
          ]
        }
        const rows = await inquiriesCol.find(filter).sort({ createdAt: -1 }).limit(500).toArray()
        return json({ ok: true, inquiries: rows.map(serializeDoc) })
      }

      // Inquiry Update / Delete
      const inqMatch = path.match(/^\/api\/admin\/inquiries\/([^/]+)$/)
      if (inqMatch) {
        const id = decodeURIComponent(inqMatch[1])
        if (!ObjectId.isValid(id)) {
          return json({ message: 'Invalid inquiry ID.' }, 400)
        }
        const _id = new ObjectId(id)

        if (method === 'PATCH') {
          const body = await readJsonBody(req, 64 * 1024)
          const update = { updatedAt: new Date().toISOString() }
          if (body.status !== undefined) {
            if (!INQUIRY_STATUSES.has(body.status)) {
              return json({ message: 'Invalid inquiry status value.' }, 400)
            }
            update.status = body.status
          }
          if (body.adminNotes !== undefined) {
            update.adminNotes = String(body.adminNotes)
          }
          const updated = await inquiriesCol.findOneAndUpdate(
            { _id },
            { $set: update },
            { returnDocument: 'after' }
          )
          if (!updated) return json({ message: 'Inquiry not found.' }, 404)
          return json({ ok: true, inquiry: serializeDoc(updated) })
        }

        if (method === 'DELETE') {
          const del = await inquiriesCol.deleteOne({ _id })
          if (!del.deletedCount) return json({ message: 'Inquiry not found.' }, 404)
          return json({ ok: true })
        }
      }
    }

    return json({ message: `Not found: ${method} ${path}` }, 404)
  } catch (err) {
    const code = Number(err?.statusCode) || 500
    console.error(`[API ${method} ${path}]`, err)
    return json({ message: err?.message || 'Internal server error' }, code)
  }
}
