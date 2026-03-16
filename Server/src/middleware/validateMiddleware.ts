import type { Request, Response, NextFunction } from 'express'
import type { ObjectSchema } from 'joi'

export function validate(schema: ObjectSchema) {
  return (req: Request, res: Response, next: NextFunction) => {
    const { error } = schema.validate(req.body, { abortEarly: false })
    if (error) {
      const details = error.details.map((d) => d.message)
      return res.status(422).json({ status: 'fail', errors: details })
    }
    next()
  }
}
