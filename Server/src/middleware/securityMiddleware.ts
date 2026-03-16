import type { Request, Response, NextFunction } from 'express'

export function securityMiddleware(req: Request, res: Response, next: NextFunction) {
  // Remove powered-by header (helmet handles most, this is extra)
  res.removeHeader('X-Powered-By')
  // Prevent MIME sniffing
  res.setHeader('X-Content-Type-Options', 'nosniff')
  next()
}
