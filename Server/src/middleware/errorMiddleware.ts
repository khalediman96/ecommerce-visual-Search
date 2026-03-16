import type { Request, Response, NextFunction } from 'express'

interface AppError extends Error {
  statusCode?: number
  status?: string
}

export function errorHandler(err: AppError, _req: Request, res: Response, _next: NextFunction) {
  const statusCode = err.statusCode ?? 500
  const status = err.status ?? 'error'
  const message = err.message ?? 'Internal Server Error'

  console.error(`[${statusCode}] ${message}`, err)

  res.status(statusCode).json({ status, message })
}
