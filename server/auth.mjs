import crypto from 'node:crypto'

const COOKIE_NAME = 'srr_admin_session'
const TOKEN_TTL_MS = 1000 * 60 * 60 * 12 // 12 hours

function getSecret() {
  return process.env.ADMIN_TOKEN_SECRET || process.env.ADMIN_PASS || 'change-me-in-env'
}

function sha256Equal(a, b) {
  const ha = crypto.createHash('sha256').update(String(a || '')).digest()
  const hb = crypto.createHash('sha256').update(String(b || '')).digest()
  return crypto.timingSafeEqual(ha, hb)
}

export function verifyAdminCredentials(username, password) {
  const expectedUser = process.env.ADMIN_USER
  const expectedPass = process.env.ADMIN_PASS
  if (!expectedUser || !expectedPass) {
    throw new Error('ADMIN_USER / ADMIN_PASS environment variables are not configured.')
  }
  return sha256Equal(String(username).trim(), expectedUser) && sha256Equal(password, expectedPass)
}

export function createAdminToken(username) {
  const payload = {
    sub: username,
    exp: Date.now() + TOKEN_TTL_MS,
  }
  const encoded = Buffer.from(JSON.stringify(payload)).toString('base64url')
  const sig = crypto.createHmac('sha256', getSecret()).update(encoded).digest('base64url')
  return `${encoded}.${sig}`
}

export function verifyAdminToken(token) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null
  const [encoded, sig] = token.split('.')
  if (!encoded || !sig) return null
  const expectedSig = crypto.createHmac('sha256', getSecret()).update(encoded).digest('base64url')
  if (!sha256Equal(sig, expectedSig)) return null
  try {
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'))
    if (!payload?.sub || !payload?.exp || Date.now() > Number(payload.exp)) return null
    return { username: String(payload.sub) }
  } catch {
    return null
  }
}

function parseCookies(cookieHeader) {
  const out = {}
  if (!cookieHeader) return out
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=')
    if (idx === -1) continue
    const key = part.slice(0, idx).trim()
    const val = part.slice(idx + 1).trim()
    out[key] = decodeURIComponent(val)
  }
  return out
}

export function getAdminSession(req) {
  const authHeader = req.headers.get('authorization') || ''
  if (authHeader.toLowerCase().startsWith('bearer ')) {
    const session = verifyAdminToken(authHeader.slice(7).trim())
    if (session) return session
  }
  const cookies = parseCookies(req.headers.get('cookie') || '')
  return verifyAdminToken(cookies[COOKIE_NAME])
}

export function buildSessionCookie(token, isHttps = false) {
  const maxAge = Math.floor(TOKEN_TTL_MS / 1000)
  const parts = [
    `${COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${maxAge}`,
  ]
  if (isHttps) parts.push('Secure')
  return parts.join('; ')
}

export function buildLogoutCookie(isHttps = false) {
  const parts = [
    `${COOKIE_NAME}=`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    'Max-Age=0',
  ]
  if (isHttps) parts.push('Secure')
  return parts.join('; ')
}
