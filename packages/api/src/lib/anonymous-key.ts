import { createHmac } from 'node:crypto'
import { isIP } from 'node:net'

import { ENV } from '../env'

// Cloudflare sets cf-connecting-ip. On Vercel there is no Cloudflare in front, and the Vercel edge
// overwrites x-real-ip with the visitor's address, so that header is the trusted one there.
const IP_HEADER = process.env.VERCEL === '1' ? 'x-real-ip' : 'cf-connecting-ip'

export function getAnonymousKey(headers: Headers) {
  const forwardedIp = headers.get(IP_HEADER)?.trim() ?? ''
  const ip = isIP(forwardedIp) ? forwardedIp : '0.0.0.0'

  return createHmac('sha256', ENV.IP_ADDRESS_SALT).update(ip).digest().subarray(0, 16).toString('base64url')
}
