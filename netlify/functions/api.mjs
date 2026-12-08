import { handleApiRequest } from '../../server/router.mjs'

export default async function handler(req) {
  return handleApiRequest(req)
}

export const config = {
  path: '/api/*',
}
