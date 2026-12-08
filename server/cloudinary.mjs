import crypto from 'node:crypto'

const ALLOWED_EXTENSIONS = new Set(['pdf', 'doc', 'docx'])
const ALLOWED_MIMES = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/octet-stream',
])
const MAX_RESUME_BYTES = 5 * 1024 * 1024 // 5 MB

export function isCloudinaryConfigured() {
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME?.trim() &&
      process.env.CLOUDINARY_API_KEY?.trim() &&
      process.env.CLOUDINARY_API_SECRET?.trim()
  )
}

export async function pingCloudinary() {
  if (!isCloudinaryConfigured()) {
    return { ok: false, reason: 'Credentials missing in .env' }
  }
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME.trim()
  const apiKey = process.env.CLOUDINARY_API_KEY.trim()
  const apiSecret = process.env.CLOUDINARY_API_SECRET.trim()
  const auth = Buffer.from(`${apiKey}:${apiSecret}`).toString('base64')
  const resp = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/ping`, {
    headers: { Authorization: `Basic ${auth}` },
  })
  const data = await resp.json().catch(() => ({}))
  if (!resp.ok) {
    throw new Error(data?.error?.message || `HTTP ${resp.status}`)
  }
  return { ok: true, cloudName, status: data?.status || 'ok' }
}

function sanitizeBaseName(filename) {
  const base = String(filename || 'resume')
    .replace(/\.[^.]+$/, '')
    .replace(/[^a-zA-Z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48)
  return base || 'candidate-resume'
}

export async function uploadResumeToCloudinary({ filename, mimeType, base64 }) {
  if (!isCloudinaryConfigured()) {
    const err = new Error(
      'Cloudinary credentials are not configured yet. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET.'
    )
    err.statusCode = 503
    throw err
  }

  const ext = String(filename || '')
    .split('.')
    .pop()
    ?.toLowerCase()
  if (!ext || !ALLOWED_EXTENSIONS.has(ext)) {
    const err = new Error('Only PDF, DOC, or DOCX resume files are allowed.')
    err.statusCode = 400
    throw err
  }

  if (mimeType && !ALLOWED_MIMES.has(String(mimeType).toLowerCase())) {
    const err = new Error('Unsupported resume file format. Upload PDF, DOC, or DOCX.')
    err.statusCode = 400
    throw err
  }

  const rawB64 = String(base64 || '').replace(/^data:[^;]+;base64,/, '').trim()
  if (!rawB64) {
    const err = new Error('Resume file payload is empty.')
    err.statusCode = 400
    throw err
  }

  const buffer = Buffer.from(rawB64, 'base64')
  if (buffer.length === 0 || buffer.length > MAX_RESUME_BYTES) {
    const err = new Error('Resume file size must be under 5 MB.')
    err.statusCode = 400
    throw err
  }

  const cloudName = process.env.CLOUDINARY_CLOUD_NAME.trim()
  const apiKey = process.env.CLOUDINARY_API_KEY.trim()
  const apiSecret = process.env.CLOUDINARY_API_SECRET.trim()
  const folder = (process.env.CLOUDINARY_UPLOAD_FOLDER || 'uploads').trim()
  const timestamp = Math.floor(Date.now() / 1000)
  const publicId = `${sanitizeBaseName(filename)}-${Date.now()}.${ext}`

  // Cloudinary SHA-1 signature requires parameters sorted alphabetically
  const paramsToSign = `folder=${folder}&public_id=${publicId}&timestamp=${timestamp}${apiSecret}`
  const signature = crypto.createHash('sha1').update(paramsToSign).digest('hex')

  const form = new FormData()
  form.append('file', new Blob([buffer], { type: mimeType || 'application/octet-stream' }), filename)
  form.append('api_key', apiKey)
  form.append('timestamp', String(timestamp))
  form.append('folder', folder)
  form.append('public_id', publicId)
  form.append('signature', signature)

  const resp = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/raw/upload`, {
    method: 'POST',
    body: form,
  })
  const data = await resp.json().catch(() => ({}))
  if (!resp.ok || !data?.secure_url) {
    const err = new Error(data?.error?.message || `Cloudinary upload failed (${resp.status}).`)
    err.statusCode = 502
    throw err
  }

  return {
    url: String(data.secure_url),
    publicId: String(data.public_id || publicId),
    fileName: String(filename),
    bytes: Number(data.bytes || buffer.length),
  }
}

export function extractPublicIdFromUrl(url) {
  const m = String(url || '').match(/\/raw\/upload\/(?:v\d+\/)?(.+)$/)
  return m ? decodeURIComponent(m[1]) : ''
}

function mimeForFileName(fileName) {
  const ext = String(fileName || '')
    .split('.')
    .pop()
    ?.toLowerCase()
  if (ext === 'pdf') return 'application/pdf'
  if (ext === 'doc') return 'application/msword'
  if (ext === 'docx') {
    return 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  }
  return 'application/octet-stream'
}

export async function downloadSignedCloudinaryFile(publicId, fileName = 'resume.pdf') {
  if (!isCloudinaryConfigured()) {
    const err = new Error('Cloudinary credentials are not configured.')
    err.statusCode = 503
    throw err
  }
  if (!publicId) {
    const err = new Error('Resume Cloudinary ID is missing.')
    err.statusCode = 404
    throw err
  }

  const cloudName = process.env.CLOUDINARY_CLOUD_NAME.trim()
  const apiKey = process.env.CLOUDINARY_API_KEY.trim()
  const apiSecret = process.env.CLOUDINARY_API_SECRET.trim()
  const ts = Math.floor(Date.now() / 1000)

  const paramsToSign = `attachment=false&public_id=${publicId}&timestamp=${ts}&type=upload`
  const signature = crypto.createHash('sha1').update(`${paramsToSign}${apiSecret}`).digest('hex')
  const dlUrl =
    `https://api.cloudinary.com/v1_1/${cloudName}/raw/download` +
    `?api_key=${encodeURIComponent(apiKey)}` +
    `&attachment=false` +
    `&public_id=${encodeURIComponent(publicId)}` +
    `&signature=${signature}` +
    `&timestamp=${ts}` +
    `&type=upload`

  const resp = await fetch(dlUrl)
  if (!resp.ok) {
    const err = new Error(`Failed to fetch resume from Cloudinary (${resp.status}).`)
    err.statusCode = resp.status === 404 ? 404 : 502
    throw err
  }

  const buffer = Buffer.from(await resp.arrayBuffer())
  const respType = resp.headers.get('content-type') || ''
  const mimeType =
    respType && !respType.includes('octet-stream') ? respType : mimeForFileName(fileName || publicId)
  return { buffer, mimeType }
}
