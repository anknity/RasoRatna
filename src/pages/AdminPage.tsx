import { FormEvent, useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from '@iconify/react'
import { CANDIDATE_STATUS_VALUES, CandidateStatus } from '../data/careersFormData'
import {
  AdminCandidateRecord,
  AdminInquiryRecord,
  AdminOverviewData,
  INQUIRY_STATUS_VALUES,
  InquiryStatus,
  checkAdminSession,
  deleteAdminCandidate,
  deleteAdminInquiry,
  fetchAdminCandidates,
  fetchAdminInquiries,
  fetchAdminOverview,
  fetchAdminResumeBlob,
  loginAdmin,
  logoutAdmin,
  updateAdminCandidate,
  updateAdminInquiry,
} from '../services/adminApi'
import '../components/Contact.css'
import './AdminPage.css'

type AdminTab = 'overview' | 'candidates' | 'inquiries'

function formatDate(iso?: string): string {
  if (!iso) return '—'
  try {
    return new Date(iso).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  } catch {
    return iso
  }
}

function escapeCsvCell(val: unknown): string {
  const s = String(val ?? '').replace(/\r?\n/g, ' ')
  if (/[",]/.test(s)) return `"${s.replace(/"/g, '""')}"`
  return s
}

export default function AdminPage() {
  const [checkingSession, setCheckingSession] = useState(true)
  const [adminUser, setAdminUser] = useState<string | null>(null)

  // Login form state
  const [loginUser, setLoginUser] = useState('')
  const [loginPass, setLoginPass] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loginBusy, setLoginBusy] = useState(false)
  const [loginError, setLoginError] = useState('')

  // Dashboard state
  const [tab, setTab] = useState<AdminTab>('overview')
  const [overview, setOverview] = useState<AdminOverviewData | null>(null)
  const [candidates, setCandidates] = useState<AdminCandidateRecord[]>([])
  const [inquiries, setInquiries] = useState<AdminInquiryRecord[]>([])
  const [loading, setLoading] = useState(false)
  const [dashError, setDashError] = useState('')

  // Filters
  const [candStatusFilter, setCandStatusFilter] = useState<string>('All')
  const [candSearch, setCandSearch] = useState('')
  const [inqStatusFilter, setInqStatusFilter] = useState<string>('All')
  const [inqSearch, setInqSearch] = useState('')

  // Inspector modals
  const [selectedCandidate, setSelectedCandidate] = useState<AdminCandidateRecord | null>(null)
  const [candNotesDraft, setCandNotesDraft] = useState('')
  const [candStatusDraft, setCandStatusDraft] = useState<CandidateStatus>('Registered')
  const [savingCandidate, setSavingCandidate] = useState(false)

  const [selectedInquiry, setSelectedInquiry] = useState<AdminInquiryRecord | null>(null)
  const [inqNotesDraft, setInqNotesDraft] = useState('')
  const [inqStatusDraft, setInqStatusDraft] = useState<InquiryStatus>('New')
  const [savingInquiry, setSavingInquiry] = useState(false)

  const [resumeBusyId, setResumeBusyId] = useState('')
  const [resumePreview, setResumePreview] = useState<{
    candidateName: string
    fileName: string
    blobUrl: string
  } | null>(null)

  const closeResumePreview = () => {
    if (resumePreview?.blobUrl) {
      URL.revokeObjectURL(resumePreview.blobUrl)
    }
    setResumePreview(null)
  }

  const handleCandidateResume = async (
    c: AdminCandidateRecord,
    mode: 'view' | 'download'
  ) => {
    setResumeBusyId(`${c._id}:${mode}`)
    setDashError('')
    try {
      const { blobUrl, fileName } = await fetchAdminResumeBlob(c._id, mode)
      const resolvedName = c.documents?.resumeFileName || fileName
      const isPdf = resolvedName.toLowerCase().endsWith('.pdf')
      if (mode === 'view' && isPdf) {
        if (resumePreview?.blobUrl) URL.revokeObjectURL(resumePreview.blobUrl)
        setResumePreview({
          candidateName: c.candidateName,
          fileName: resolvedName,
          blobUrl,
        })
      } else {
        const a = document.createElement('a')
        a.href = blobUrl
        a.download = resolvedName
        document.body.appendChild(a)
        a.click()
        a.remove()
        setTimeout(() => URL.revokeObjectURL(blobUrl), 4000)
      }
    } catch (err) {
      setDashError(err instanceof Error ? err.message : 'Unable to open candidate resume.')
    } finally {
      setResumeBusyId('')
    }
  }

  const loadAllDashboardData = useCallback(async () => {
    setLoading(true)
    setDashError('')
    try {
      const [ov, cList, iList] = await Promise.all([
        fetchAdminOverview(),
        fetchAdminCandidates(candStatusFilter, candSearch),
        fetchAdminInquiries(inqStatusFilter, inqSearch),
      ])
      setOverview(ov)
      setCandidates(cList)
      setInquiries(iList)
    } catch (err) {
      setDashError(err instanceof Error ? err.message : 'Failed to load dashboard data.')
    } finally {
      setLoading(false)
    }
  }, [candStatusFilter, candSearch, inqStatusFilter, inqSearch])

  useEffect(() => {
    let active = true
    checkAdminSession().then((res) => {
      if (!active) return
      if (res.authenticated && res.username) {
        setAdminUser(res.username)
      }
      setCheckingSession(false)
    })
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    if (adminUser) {
      loadAllDashboardData()
    }
  }, [adminUser, loadAllDashboardData])

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault()
    setLoginBusy(true)
    setLoginError('')
    try {
      const user = await loginAdmin(loginUser, loginPass)
      setAdminUser(user.username)
      setLoginPass('')
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : 'Login failed.')
    } finally {
      setLoginBusy(false)
    }
  }

  const handleLogout = async () => {
    await logoutAdmin()
    setAdminUser(null)
    setOverview(null)
    setCandidates([])
    setInquiries([])
  }

  const openCandidateInspector = (c: AdminCandidateRecord) => {
    setSelectedCandidate(c)
    setCandNotesDraft(c.adminNotes || '')
    setCandStatusDraft(c.status)
  }

  const openInquiryInspector = (inq: AdminInquiryRecord) => {
    setSelectedInquiry(inq)
    setInqNotesDraft(inq.adminNotes || '')
    setInqStatusDraft(inq.status)
  }

  const handleQuickCandidateStatus = async (c: AdminCandidateRecord, nextStatus: CandidateStatus) => {
    try {
      const updated = await updateAdminCandidate(c._id, { status: nextStatus })
      setCandidates((prev) => prev.map((row) => (row._id === updated._id ? updated : row)))
      loadAllDashboardData()
    } catch (err) {
      setDashError(err instanceof Error ? err.message : 'Could not update status.')
    }
  }

  const handleSaveCandidateModal = async () => {
    if (!selectedCandidate) return
    setSavingCandidate(true)
    try {
      const updated = await updateAdminCandidate(selectedCandidate._id, {
        status: candStatusDraft,
        adminNotes: candNotesDraft,
      })
      setSelectedCandidate(updated)
      setCandidates((prev) => prev.map((row) => (row._id === updated._id ? updated : row)))
      loadAllDashboardData()
    } catch (err) {
      setDashError(err instanceof Error ? err.message : 'Could not save candidate updates.')
    } finally {
      setSavingCandidate(false)
    }
  }

  const handleDeleteCandidate = async (c: AdminCandidateRecord) => {
    if (!window.confirm(`Delete registration for ${c.candidateName}? This cannot be undone.`)) return
    try {
      await deleteAdminCandidate(c._id)
      if (selectedCandidate?._id === c._id) setSelectedCandidate(null)
      loadAllDashboardData()
    } catch (err) {
      setDashError(err instanceof Error ? err.message : 'Could not delete candidate.')
    }
  }

  const handleQuickInquiryStatus = async (inq: AdminInquiryRecord, nextStatus: InquiryStatus) => {
    try {
      const updated = await updateAdminInquiry(inq._id, { status: nextStatus })
      setInquiries((prev) => prev.map((row) => (row._id === updated._id ? updated : row)))
      loadAllDashboardData()
    } catch (err) {
      setDashError(err instanceof Error ? err.message : 'Could not update inquiry status.')
    }
  }

  const handleSaveInquiryModal = async () => {
    if (!selectedInquiry) return
    setSavingInquiry(true)
    try {
      const updated = await updateAdminInquiry(selectedInquiry._id, {
        status: inqStatusDraft,
        adminNotes: inqNotesDraft,
      })
      setSelectedInquiry(updated)
      setInquiries((prev) => prev.map((row) => (row._id === updated._id ? updated : row)))
      loadAllDashboardData()
    } catch (err) {
      setDashError(err instanceof Error ? err.message : 'Could not save inquiry updates.')
    } finally {
      setSavingInquiry(false)
    }
  }

  const handleDeleteInquiry = async (inq: AdminInquiryRecord) => {
    if (
      !window.confirm(
        `Delete inquiry from ${inq.companyName || inq.contactPerson || inq.email || 'client'}?`
      )
    ) {
      return
    }
    try {
      await deleteAdminInquiry(inq._id)
      if (selectedInquiry?._id === inq._id) setSelectedInquiry(null)
      loadAllDashboardData()
    } catch (err) {
      setDashError(err instanceof Error ? err.message : 'Could not delete inquiry.')
    }
  }

  const exportCandidatesCsv = () => {
    const header = [
      'Registration ID',
      'Candidate Name',
      'Mobile',
      'WhatsApp',
      'Email',
      'District',
      'City / Village',
      'Qualification',
      'Job Profile',
      'Preferred Location',
      'Experience',
      'Expected Joining',
      'Salary Expectation',
      'Resume URL',
      'Registration Date',
      'Status',
      'Admin Notes',
    ]
    const lines = candidates.map((c) =>
      [
        c.registrationId || c._id,
        c.candidateName,
        c.mobile,
        c.whatsapp || '',
        c.email || '',
        c.personal?.currentDistrict || '',
        c.personal?.currentCityVillage || '',
        c.qualification,
        (c.jobProfile || []).join('; '),
        (c.preferredLocation || []).join('; '),
        c.experience,
        c.workHistory?.expectedJoiningTime || '',
        c.salaryExpectation || '',
        c.documents?.resumeFileUrl || c.documents?.resumeLink || '',
        c.registrationDate,
        c.status,
        c.adminNotes || '',
      ]
        .map(escapeCsvCell)
        .join(',')
    )
    const csv = [header.map(escapeCsvCell).join(','), ...lines].join('\r\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `shree-ratna-candidates-${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  if (checkingSession) {
    return (
      <div className="adm-login-wrap">
        <div className="adm-login-card">
          <strong>Verifying Admin Session…</strong>
        </div>
      </div>
    )
  }

  if (!adminUser) {
    return (
      <div className="adm-login-wrap">
        <div className="adm-login-card">
          <div className="adm-login-brand">
            <img src="/images/logo.png" alt="SHREE RaSo RATNA" />
            <div>
              <strong>SHREE RaSo RATNA</strong>
              <span>Recruitment &amp; Operations Admin</span>
            </div>
          </div>

          <h1>Admin Portal Sign In</h1>
          <p className="adm-login-sub">
            Access Job Seeker registrations, Cloudinary resumes, and Client staffing inquiries.
          </p>

          {loginError && (
            <div
              role="alert"
              style={{
                background: '#fef2f2',
                border: '1px solid #fecaca',
                color: '#991b1b',
                borderRadius: '14px',
                padding: '10px 14px',
                fontSize: '0.82rem',
                fontWeight: 600,
              }}
            >
              {loginError}
            </div>
          )}

          <form className="cc-form" onSubmit={handleLogin}>
            <div className="cc-field">
              <label htmlFor="adm-user">Admin ID</label>
              <input
                id="adm-user"
                type="text"
                autoComplete="username"
                required
                value={loginUser}
                onChange={(e) => setLoginUser(e.target.value)}
                placeholder="Enter admin ID"
              />
            </div>

            <div className="cc-field">
              <label htmlFor="adm-pass">Password</label>
              <div className="adm-pass-wrap">
                <input
                  id="adm-pass"
                  type={showPass ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={loginPass}
                  onChange={(e) => setLoginPass(e.target.value)}
                  placeholder="Enter password"
                />
                <button
                  type="button"
                  className="adm-pass-toggle"
                  onClick={() => setShowPass(!showPass)}
                  aria-label={showPass ? 'Hide password' : 'Show password'}
                >
                  <Icon icon={showPass ? 'lucide:eye-off' : 'lucide:eye'} width={18} />
                </button>
              </div>
            </div>

            <button type="submit" className="btn-clean-lime cc-submit" disabled={loginBusy}>
              <span>{loginBusy ? 'Signing In…' : 'Open Dashboard'}</span>
              <Icon icon="lucide:arrow-right" width={16} />
            </button>
          </form>

          <Link to="/" className="adm-back-link">
            <Icon icon="lucide:arrow-left" width={15} />
            <span>Back to SHREE RaSo RATNA Website</span>
          </Link>
        </div>
      </div>
    )
  }

  const totalCandidates = overview?.stats.totalCandidates ?? candidates.length
  const newRegistered = overview?.stats.byStatus?.Registered ?? 0
  const shortlistedCount =
    (overview?.stats.byStatus?.Shortlisted ?? 0) +
    (overview?.stats.byStatus?.['Interview Scheduled'] ?? 0)
  const totalInquiries = overview?.stats.totalInquiries ?? inquiries.length
  const newInquiries = overview?.stats.newInquiries ?? 0

  return (
    <div className="adm-shell">
      <header className="adm-topbar">
        <div className="adm-topbar-inner">
          <div className="adm-brand">
            <img src="/images/logo.png" alt="SHREE RaSo RATNA" />
            <div>
              <strong>SHREE RaSo RATNA · Admin</strong>
              <span>Signed in as {adminUser}</span>
            </div>
          </div>

          <nav className="adm-nav-pills" aria-label="Dashboard sections">
            <button
              type="button"
              className={`adm-tab-btn ${tab === 'overview' ? 'adm-tab-btn--active' : ''}`}
              onClick={() => setTab('overview')}
            >
              <Icon icon="lucide:layout-dashboard" width={15} />
              <span>Overview</span>
            </button>
            <button
              type="button"
              className={`adm-tab-btn ${tab === 'candidates' ? 'adm-tab-btn--active' : ''}`}
              onClick={() => setTab('candidates')}
            >
              <Icon icon="lucide:users" width={15} />
              <span>Job Seekers ({totalCandidates})</span>
            </button>
            <button
              type="button"
              className={`adm-tab-btn ${tab === 'inquiries' ? 'adm-tab-btn--active' : ''}`}
              onClick={() => setTab('inquiries')}
            >
              <Icon icon="lucide:briefcase" width={15} />
              <span>Client Inquiries ({totalInquiries})</span>
            </button>
          </nav>

          <div className="adm-top-actions">
            {overview && (
              <span
                className={`adm-status-pill ${overview.cloudinaryConfigured ? '' : 'adm-status-pill--warn'}`}
                title="Cloudinary Upload Status"
              >
                <Icon icon="lucide:cloud" width={13} />
                <span>{overview.cloudinaryConfigured ? 'Cloudinary Ready' : 'Cloudinary Keys Pending'}</span>
              </span>
            )}
            <button type="button" className="adm-icon-btn" onClick={loadAllDashboardData} disabled={loading}>
              <Icon icon="lucide:refresh-cw" width={14} />
              <span>{loading ? 'Syncing…' : 'Refresh'}</span>
            </button>
            <Link to="/" className="adm-icon-btn">
              <Icon icon="lucide:external-link" width={14} />
              <span>Live Site</span>
            </Link>
            <button type="button" className="adm-icon-btn" onClick={handleLogout}>
              <Icon icon="lucide:log-out" width={14} />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="adm-main">
        {dashError && (
          <div
            role="alert"
            style={{
              background: '#fef2f2',
              border: '1px solid #fecaca',
              color: '#991b1b',
              borderRadius: '16px',
              padding: '12px 16px',
              fontSize: '0.84rem',
              fontWeight: 600,
            }}
          >
            {dashError}
          </div>
        )}

        {/* OVERVIEW TAB */}
        {tab === 'overview' && (
          <>
            <div className="adm-kpi-grid">
              <div className="adm-kpi-card adm-kpi-card--dark">
                <div className="adm-kpi-head">
                  <span>Total Registered Job Seekers</span>
                  <Icon icon="lucide:users" width={18} />
                </div>
                <div className="adm-kpi-val">{totalCandidates}</div>
                <div className="adm-kpi-sub">Synced with MongoDB Atlas</div>
              </div>

              <div className="adm-kpi-card">
                <div className="adm-kpi-head">
                  <span>Awaiting First Call</span>
                  <Icon icon="lucide:user-plus" width={18} />
                </div>
                <div className="adm-kpi-val">{newRegistered}</div>
                <div className="adm-kpi-sub">Status: Registered</div>
              </div>

              <div className="adm-kpi-card">
                <div className="adm-kpi-head">
                  <span>Shortlisted &amp; Interview</span>
                  <Icon icon="lucide:check-square" width={18} />
                </div>
                <div className="adm-kpi-val">{shortlistedCount}</div>
                <div className="adm-kpi-sub">Active recruitment pipeline</div>
              </div>

              <div className="adm-kpi-card">
                <div className="adm-kpi-head">
                  <span>Client Staffing Inquiries</span>
                  <Icon icon="lucide:building-2" width={18} />
                </div>
                <div className="adm-kpi-val">{totalInquiries}</div>
                <div className="adm-kpi-sub">{newInquiries} new inquiries waiting</div>
              </div>
            </div>

            <div className="adm-panel">
              <div className="adm-panel-head">
                <h2>Candidate Recruitment Pipeline (Click to Filter)</h2>
                <button type="button" className="btn-clean-lime" onClick={exportCandidatesCsv}>
                  <Icon icon="lucide:download" width={15} />
                  <span>Export CSV</span>
                </button>
              </div>
              <div className="adm-pipeline-grid">
                {CANDIDATE_STATUS_VALUES.map((st) => (
                  <button
                    key={st}
                    type="button"
                    className="adm-pipe-chip"
                    onClick={() => {
                      setCandStatusFilter(st)
                      setTab('candidates')
                    }}
                  >
                    <span>{st}</span>
                    <strong>{overview?.stats.byStatus?.[st] ?? 0}</strong>
                  </button>
                ))}
              </div>
            </div>

            <div className="adm-two-col">
              <div className="adm-panel">
                <div className="adm-panel-head">
                  <h2>Recent Job Seekers</h2>
                  <button
                    type="button"
                    className="adm-row-btn"
                    onClick={() => setTab('candidates')}
                  >
                    View All
                  </button>
                </div>
                <div className="adm-mini-list">
                  {(overview?.recentCandidates || []).length === 0 ? (
                    <div className="adm-empty">No job seeker registrations recorded yet.</div>
                  ) : (
                    overview!.recentCandidates.map((c) => (
                      <button
                        key={c._id}
                        type="button"
                        className="adm-mini-row"
                        onClick={() => openCandidateInspector(c)}
                      >
                        <div>
                          <strong>{c.candidateName}</strong>
                          <span>
                            {c.qualification} · {(c.jobProfile || []).slice(0, 2).join(', ')}
                          </span>
                        </div>
                        <span className="adm-badge adm-badge--lime">{c.status}</span>
                      </button>
                    ))
                  )}
                </div>
              </div>

              <div className="adm-panel">
                <div className="adm-panel-head">
                  <h2>Recent Client Inquiries</h2>
                  <button
                    type="button"
                    className="adm-row-btn"
                    onClick={() => setTab('inquiries')}
                  >
                    View All
                  </button>
                </div>
                <div className="adm-mini-list">
                  {(overview?.recentInquiries || []).length === 0 ? (
                    <div className="adm-empty">No client inquiries recorded yet.</div>
                  ) : (
                    overview!.recentInquiries.map((inq) => (
                      <button
                        key={inq._id}
                        type="button"
                        className="adm-mini-row"
                        onClick={() => openInquiryInspector(inq)}
                      >
                        <div>
                          <strong>
                            {inq.companyName || inq.contactPerson || inq.email || 'Inquiry'}
                          </strong>
                          <span>
                            {inq.location || 'Bihar/Jharkhand'} · {inq.headcount || inq.source}
                          </span>
                        </div>
                        <span className="adm-badge">{inq.status}</span>
                      </button>
                    ))
                  )}
                </div>
              </div>
            </div>
          </>
        )}

        {/* CANDIDATES TAB */}
        {tab === 'candidates' && (
          <div className="adm-panel">
            <div className="adm-toolbar">
              <div className="adm-search-box">
                <Icon icon="lucide:search" width={16} />
                <input
                  type="text"
                  value={candSearch}
                  onChange={(e) => setCandSearch(e.target.value)}
                  placeholder="Search by name, ref ID, mobile, district, role, qualification…"
                />
              </div>
              <button type="button" className="btn-clean-lime" onClick={exportCandidatesCsv}>
                <Icon icon="lucide:download" width={15} />
                <span>Export CSV ({candidates.length})</span>
              </button>
            </div>

            <div className="adm-filter-strip">
              {(['All', ...CANDIDATE_STATUS_VALUES] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  className={`adm-filter-pill ${candStatusFilter === st ? 'adm-filter-pill--active' : ''}`}
                  onClick={() => setCandStatusFilter(st)}
                >
                  {st}
                </button>
              ))}
            </div>

            {candidates.length === 0 ? (
              <div className="adm-empty">No matching job seeker registrations found.</div>
            ) : (
              <div className="adm-table-wrap">
                <table className="adm-table">
                  <thead>
                    <tr>
                      <th>Candidate</th>
                      <th>Contact</th>
                      <th>Education &amp; Exp</th>
                      <th>Roles &amp; Locations</th>
                      <th>Resume</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {candidates.map((c) => {
                      const hasCloudFile = Boolean(
                        c.documents?.resumeFileUrl || c.documents?.resumeCloudinaryId
                      )
                      const driveLink = c.documents?.resumeLink
                      const viewBusy = resumeBusyId === `${c._id}:view`
                      const dlBusy = resumeBusyId === `${c._id}:download`
                      return (
                        <tr key={c._id}>
                          <td>
                            <span className="adm-cell-main">{c.candidateName}</span>
                            <span className="adm-cell-sub">
                              {c.registrationId || c._id.slice(-6)} · {formatDate(c.registrationDate)}
                            </span>
                            <span className="adm-cell-sub">
                              {c.personal?.currentCityVillage}, {c.personal?.currentDistrict}
                            </span>
                          </td>
                          <td>
                            <a href={`tel:${c.mobile}`} className="adm-cell-main">
                              {c.mobile}
                            </a>
                            {c.email && <span className="adm-cell-sub">{c.email}</span>}
                          </td>
                          <td>
                            <span className="adm-cell-main">{c.qualification}</span>
                            <span className="adm-cell-sub">{c.experience}</span>
                            <span className="adm-cell-sub">
                              Join: {c.workHistory?.expectedJoiningTime || '—'}
                            </span>
                          </td>
                          <td>
                            <span className="adm-cell-main">
                              {(c.jobProfile || []).slice(0, 3).join(', ')}
                              {(c.jobProfile || []).length > 3
                                ? ` +${c.jobProfile.length - 3}`
                                : ''}
                            </span>
                            <span className="adm-cell-sub">
                              {(c.preferredLocation || []).join(', ')}
                            </span>
                          </td>
                          <td>
                            {hasCloudFile || driveLink ? (
                              <div className="adm-resume-cell">
                                {hasCloudFile && (
                                  <>
                                    <span className="adm-cell-sub" style={{ marginTop: 0 }}>
                                      {c.documents?.resumeFileName || 'Uploaded Resume'}
                                    </span>
                                    <div className="adm-row-actions">
                                      <button
                                        type="button"
                                        className="adm-row-btn"
                                        disabled={viewBusy || dlBusy}
                                        onClick={() => handleCandidateResume(c, 'view')}
                                      >
                                        <Icon icon="lucide:eye" width={13} />
                                        <span>{viewBusy ? 'Opening…' : 'View'}</span>
                                      </button>
                                      <button
                                        type="button"
                                        className="adm-row-btn adm-row-btn--lime"
                                        disabled={viewBusy || dlBusy}
                                        onClick={() => handleCandidateResume(c, 'download')}
                                      >
                                        <Icon icon="lucide:download" width={13} />
                                        <span>{dlBusy ? 'Saving…' : 'Download'}</span>
                                      </button>
                                    </div>
                                  </>
                                )}
                                {driveLink && (
                                  <a
                                    href={driveLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="adm-badge adm-badge--lime"
                                  >
                                    Open Link ↗
                                  </a>
                                )}
                              </div>
                            ) : (
                              <span className="adm-cell-sub">None</span>
                            )}
                          </td>
                          <td>
                            <select
                              aria-label={`Update status for ${c.candidateName}`}
                              className="adm-status-select"
                              value={c.status}
                              onChange={(e) =>
                                handleQuickCandidateStatus(c, e.target.value as CandidateStatus)
                              }
                            >
                              {CANDIDATE_STATUS_VALUES.map((st) => (
                                <option key={st} value={st}>
                                  {st}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td>
                            <div className="adm-row-actions">
                              <button
                                type="button"
                                className="adm-row-btn"
                                onClick={() => openCandidateInspector(c)}
                              >
                                <Icon icon="lucide:eye" width={13} />
                                <span>Inspect</span>
                              </button>
                              <button
                                type="button"
                                className="adm-row-btn adm-row-btn--danger"
                                onClick={() => handleDeleteCandidate(c)}
                                aria-label={`Delete ${c.candidateName}`}
                              >
                                <Icon icon="lucide:trash-2" width={13} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* INQUIRIES TAB */}
        {tab === 'inquiries' && (
          <div className="adm-panel">
            <div className="adm-toolbar">
              <div className="adm-search-box">
                <Icon icon="lucide:search" width={16} />
                <input
                  type="text"
                  value={inqSearch}
                  onChange={(e) => setInqSearch(e.target.value)}
                  placeholder="Search inquiries by company, contact name, phone, email, sector…"
                />
              </div>
            </div>

            <div className="adm-filter-strip">
              {(['All', ...INQUIRY_STATUS_VALUES] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  className={`adm-filter-pill ${inqStatusFilter === st ? 'adm-filter-pill--active' : ''}`}
                  onClick={() => setInqStatusFilter(st)}
                >
                  {st}
                </button>
              ))}
            </div>

            {inquiries.length === 0 ? (
              <div className="adm-empty">No matching client inquiries found.</div>
            ) : (
              <div className="adm-table-wrap">
                <table className="adm-table">
                  <thead>
                    <tr>
                      <th>Company / Contact</th>
                      <th>Phone &amp; Email</th>
                      <th>Sector &amp; Scope</th>
                      <th>Location &amp; Timeline</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {inquiries.map((inq) => (
                      <tr key={inq._id}>
                        <td>
                          <span className="adm-cell-main">
                            {inq.companyName || inq.contactPerson || 'Quick Connect Lead'}
                          </span>
                          {inq.contactPerson && inq.companyName && (
                            <span className="adm-cell-sub">{inq.contactPerson}</span>
                          )}
                          <span className="adm-cell-sub">
                            {inq.inquiryId || inq._id.slice(-6)} · {inq.source} ·{' '}
                            {formatDate(inq.createdAt)}
                          </span>
                        </td>
                        <td>
                          {inq.phone && (
                            <a href={`tel:${inq.phone}`} className="adm-cell-main">
                              {inq.phone}
                            </a>
                          )}
                          {inq.email && <span className="adm-cell-sub">{inq.email}</span>}
                        </td>
                        <td>
                          <span className="adm-cell-main">{inq.sector || 'General Inquiry'}</span>
                          <span className="adm-cell-sub">
                            {inq.engagementModel || ''} {inq.headcount ? `· ${inq.headcount}` : ''}
                          </span>
                        </td>
                        <td>
                          <span className="adm-cell-main">{inq.location || '—'}</span>
                          <span className="adm-cell-sub">{inq.timeline || '—'}</span>
                        </td>
                        <td>
                          <select
                            aria-label={`Update inquiry status for ${inq.inquiryId}`}
                            className="adm-status-select"
                            value={inq.status}
                            onChange={(e) =>
                              handleQuickInquiryStatus(inq, e.target.value as InquiryStatus)
                            }
                          >
                            {INQUIRY_STATUS_VALUES.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td>
                          <div className="adm-row-actions">
                            <button
                              type="button"
                              className="adm-row-btn"
                              onClick={() => openInquiryInspector(inq)}
                            >
                              <Icon icon="lucide:eye" width={13} />
                              <span>Inspect</span>
                            </button>
                            <button
                              type="button"
                              className="adm-row-btn adm-row-btn--danger"
                              onClick={() => handleDeleteInquiry(inq)}
                              aria-label="Delete inquiry"
                            >
                              <Icon icon="lucide:trash-2" width={13} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </main>

      {/* CANDIDATE INSPECTOR MODAL */}
      {selectedCandidate && (
        <div
          className="adm-modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedCandidate(null)}
        >
          <div className="adm-modal" onClick={(e) => e.stopPropagation()}>
            <div className="adm-modal-head">
              <div>
                <strong>{selectedCandidate.candidateName}</strong>
                <span>
                  {selectedCandidate.registrationId || selectedCandidate._id} · Registered{' '}
                  {formatDate(selectedCandidate.registrationDate)}
                </span>
              </div>
              <button
                type="button"
                className="adm-icon-btn"
                onClick={() => setSelectedCandidate(null)}
              >
                <Icon icon="lucide:x" width={16} />
              </button>
            </div>

            <div className="adm-modal-body">
              <div className="adm-detail-grid">
                <div className="adm-detail-box">
                  <span>Mobile &amp; WhatsApp</span>
                  <strong>
                    {selectedCandidate.mobile}
                    {selectedCandidate.whatsapp ? ` / WA: ${selectedCandidate.whatsapp}` : ''}
                  </strong>
                </div>
                <div className="adm-detail-box">
                  <span>Email / Age / Gender</span>
                  <strong>
                    {selectedCandidate.email || '—'} ·{' '}
                    {selectedCandidate.personal?.age ? `${selectedCandidate.personal.age} yrs` : '—'} ·{' '}
                    {selectedCandidate.personal?.gender || '—'}
                  </strong>
                </div>
                <div className="adm-detail-box">
                  <span>District &amp; City / Village</span>
                  <strong>
                    {selectedCandidate.personal?.currentCityVillage},{' '}
                    {selectedCandidate.personal?.currentDistrict}
                  </strong>
                </div>
                <div className="adm-detail-box">
                  <span>Father / Guardian</span>
                  <strong>{selectedCandidate.personal?.fatherOrGuardianName || '—'}</strong>
                </div>
                <div className="adm-detail-box adm-detail-box--full">
                  <span>Full Address</span>
                  <strong>{selectedCandidate.personal?.fullAddress || '—'}</strong>
                </div>
                <div className="adm-detail-box">
                  <span>Qualification &amp; Course</span>
                  <strong>
                    {selectedCandidate.qualification}
                    {selectedCandidate.education?.courseTradeDegree
                      ? ` (${selectedCandidate.education.courseTradeDegree})`
                      : ''}
                  </strong>
                </div>
                <div className="adm-detail-box">
                  <span>Institution &amp; Passing Year</span>
                  <strong>
                    {selectedCandidate.education?.institutionName || '—'} (
                    {selectedCandidate.education?.passingYear || '—'})
                  </strong>
                </div>
                <div className="adm-detail-box adm-detail-box--full">
                  <span>Target Job Roles</span>
                  <strong>{(selectedCandidate.jobProfile || []).join(', ')}</strong>
                </div>
                <div className="adm-detail-box">
                  <span>Preferred Locations &amp; Relocate</span>
                  <strong>
                    {(selectedCandidate.preferredLocation || []).join(', ')} · Relocate:{' '}
                    {selectedCandidate.preferences?.willingToRelocate || '—'}
                  </strong>
                </div>
                <div className="adm-detail-box">
                  <span>Job Types / Shift / Salary</span>
                  <strong>
                    {(selectedCandidate.preferences?.preferredJobTypes || []).join(', ')} ·{' '}
                    {selectedCandidate.preferences?.preferredShift || 'Any'} ·{' '}
                    {selectedCandidate.salaryExpectation || 'Not specified'}
                  </strong>
                </div>
                <div className="adm-detail-box">
                  <span>Experience &amp; Currently Employed</span>
                  <strong>
                    {selectedCandidate.experience} · Employed:{' '}
                    {selectedCandidate.workHistory?.currentlyEmployed || '—'}
                  </strong>
                </div>
                <div className="adm-detail-box">
                  <span>Previous Role &amp; Joining Time</span>
                  <strong>
                    {selectedCandidate.workHistory?.previousDesignation || '—'} @{' '}
                    {selectedCandidate.workHistory?.previousCompany || '—'} · Join:{' '}
                    {selectedCandidate.workHistory?.expectedJoiningTime || '—'}
                  </strong>
                </div>
                <div className="adm-detail-box adm-detail-box--full">
                  <span>Skills / Experience Details</span>
                  <strong>{selectedCandidate.workHistory?.skillsDetails || '—'}</strong>
                </div>
                <div className="adm-detail-box adm-detail-box--full">
                  <span>Resume / Documents</span>
                  <div className="adm-row-actions" style={{ marginTop: 6, flexWrap: 'wrap' }}>
                    {(selectedCandidate.documents?.resumeFileUrl ||
                      selectedCandidate.documents?.resumeCloudinaryId) && (
                      <>
                        <button
                          type="button"
                          className="adm-row-btn"
                          onClick={() => handleCandidateResume(selectedCandidate, 'view')}
                        >
                          <Icon icon="lucide:eye" width={14} />
                          <span>
                            View ({selectedCandidate.documents?.resumeFileName || 'Resume'})
                          </span>
                        </button>
                        <button
                          type="button"
                          className="adm-row-btn adm-row-btn--lime"
                          onClick={() => handleCandidateResume(selectedCandidate, 'download')}
                        >
                          <Icon icon="lucide:download" width={14} />
                          <span>Download</span>
                        </button>
                      </>
                    )}
                    {selectedCandidate.documents?.resumeLink && (
                      <a
                        href={selectedCandidate.documents.resumeLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="adm-row-btn"
                      >
                        <Icon icon="lucide:external-link" width={14} />
                        <span>Open Resume Link</span>
                      </a>
                    )}
                    {!selectedCandidate.documents?.resumeFileUrl &&
                      !selectedCandidate.documents?.resumeCloudinaryId &&
                      !selectedCandidate.documents?.resumeLink && (
                        <strong>No file or link uploaded</strong>
                      )}
                  </div>
                </div>
                {selectedCandidate.dataRightsNote && (
                  <div className="adm-detail-box adm-detail-box--full">
                    <span>Candidate Privacy / Correction Note</span>
                    <strong>{selectedCandidate.dataRightsNote}</strong>
                  </div>
                )}
              </div>

              <div className="cc-form-row">
                <div className="cc-field">
                  <label htmlFor="modal-cand-status">Candidate Status</label>
                  <select
                    id="modal-cand-status"
                    value={candStatusDraft}
                    onChange={(e) => setCandStatusDraft(e.target.value as CandidateStatus)}
                  >
                    {CANDIDATE_STATUS_VALUES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="cc-field">
                  <label htmlFor="modal-cand-notes">Coordinator / HR Notes</label>
                  <input
                    id="modal-cand-notes"
                    type="text"
                    value={candNotesDraft}
                    onChange={(e) => setCandNotesDraft(e.target.value)}
                    placeholder="Call outcome, interview date, site fit…"
                  />
                </div>
              </div>
            </div>

            <div className="adm-modal-foot">
              <div className="adm-row-actions">
                <a href={`tel:${selectedCandidate.mobile}`} className="btn-clean-outline">
                  <Icon icon="lucide:phone" width={15} />
                  <span>Call</span>
                </a>
                <a
                  href={`https://wa.me/${(selectedCandidate.whatsapp || selectedCandidate.mobile).replace(/\D/g, '').replace(/^(\d{10})$/, '91$1')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-clean-primary"
                >
                  <Icon icon="mdi:whatsapp" width={16} />
                  <span>WhatsApp</span>
                </a>
              </div>
              <button
                type="button"
                className="btn-clean-lime"
                onClick={handleSaveCandidateModal}
                disabled={savingCandidate}
              >
                {savingCandidate ? 'Saving…' : 'Save Updates'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* INQUIRY INSPECTOR MODAL */}
      {selectedInquiry && (
        <div
          className="adm-modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedInquiry(null)}
        >
          <div className="adm-modal" onClick={(e) => e.stopPropagation()}>
            <div className="adm-modal-head">
              <div>
                <strong>
                  {selectedInquiry.companyName || selectedInquiry.contactPerson || 'Client Inquiry'}
                </strong>
                <span>
                  {selectedInquiry.inquiryId || selectedInquiry._id} · Source:{' '}
                  {selectedInquiry.source} · {formatDate(selectedInquiry.createdAt)}
                </span>
              </div>
              <button
                type="button"
                className="adm-icon-btn"
                onClick={() => setSelectedInquiry(null)}
              >
                <Icon icon="lucide:x" width={16} />
              </button>
            </div>

            <div className="adm-modal-body">
              <div className="adm-detail-grid">
                <div className="adm-detail-box">
                  <span>Contact Person &amp; Company</span>
                  <strong>
                    {selectedInquiry.contactPerson || '—'} / {selectedInquiry.companyName || '—'}
                  </strong>
                </div>
                <div className="adm-detail-box">
                  <span>Phone &amp; Email</span>
                  <strong>
                    {selectedInquiry.phone || '—'} · {selectedInquiry.email || '—'}
                  </strong>
                </div>
                <div className="adm-detail-box">
                  <span>Sector &amp; Engagement Model</span>
                  <strong>
                    {selectedInquiry.sector || '—'} · {selectedInquiry.engagementModel || '—'}
                  </strong>
                </div>
                <div className="adm-detail-box">
                  <span>Location / Headcount / Shift / Timeline</span>
                  <strong>
                    {selectedInquiry.location || '—'} · {selectedInquiry.headcount || '—'} ·{' '}
                    {selectedInquiry.shiftPattern || '—'} · {selectedInquiry.timeline || '—'}
                  </strong>
                </div>
                <div className="adm-detail-box adm-detail-box--full">
                  <span>Requirements / Notes</span>
                  <strong>{selectedInquiry.notes || '—'}</strong>
                </div>
              </div>

              <div className="cc-form-row">
                <div className="cc-field">
                  <label htmlFor="modal-inq-status">Inquiry Status</label>
                  <select
                    id="modal-inq-status"
                    value={inqStatusDraft}
                    onChange={(e) => setInqStatusDraft(e.target.value as InquiryStatus)}
                  >
                    {INQUIRY_STATUS_VALUES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="cc-field">
                  <label htmlFor="modal-inq-notes">Operations Notes</label>
                  <input
                    id="modal-inq-notes"
                    type="text"
                    value={inqNotesDraft}
                    onChange={(e) => setInqNotesDraft(e.target.value)}
                    placeholder="Quote sent, callback scheduled…"
                  />
                </div>
              </div>
            </div>

            <div className="adm-modal-foot">
              <div className="adm-row-actions">
                {selectedInquiry.phone && (
                  <a href={`tel:${selectedInquiry.phone}`} className="btn-clean-outline">
                    <Icon icon="lucide:phone" width={15} />
                    <span>Call</span>
                  </a>
                )}
                {selectedInquiry.email && (
                  <a href={`mailto:${selectedInquiry.email}`} className="btn-clean-primary">
                    <Icon icon="lucide:mail" width={15} />
                    <span>Email Client</span>
                  </a>
                )}
              </div>
              <button
                type="button"
                className="btn-clean-lime"
                onClick={handleSaveInquiryModal}
                disabled={savingInquiry}
              >
                {savingInquiry ? 'Saving…' : 'Save Updates'}
              </button>
            </div>
          </div>
        </div>
      )}
      {/* INLINE PDF RESUME VIEWER MODAL */}
      {resumePreview && (
        <div
          className="adm-modal-backdrop"
          style={{ zIndex: 250 }}
          role="dialog"
          aria-modal="true"
          onClick={closeResumePreview}
        >
          <div className="adm-modal adm-modal--viewer" onClick={(e) => e.stopPropagation()}>
            <div className="adm-modal-head">
              <div>
                <strong>{resumePreview.candidateName} — Resume Preview</strong>
                <span>{resumePreview.fileName}</span>
              </div>
              <div className="adm-row-actions">
                <a
                  href={resumePreview.blobUrl}
                  download={resumePreview.fileName}
                  className="adm-icon-btn"
                >
                  <Icon icon="lucide:download" width={14} />
                  <span>Download</span>
                </a>
                <a
                  href={resumePreview.blobUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="adm-icon-btn"
                >
                  <Icon icon="lucide:external-link" width={14} />
                  <span>New Tab</span>
                </a>
                <button type="button" className="adm-icon-btn" onClick={closeResumePreview}>
                  <Icon icon="lucide:x" width={16} />
                </button>
              </div>
            </div>
            <div className="adm-viewer-body">
              <iframe
                src={resumePreview.blobUrl}
                title={`Resume preview for ${resumePreview.candidateName}`}
                className="adm-viewer-frame"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
