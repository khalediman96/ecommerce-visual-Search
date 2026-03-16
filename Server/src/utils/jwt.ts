import jwt from 'jsonwebtoken'

interface Payload {
  id: string
  role: string
}

function getJwtSecret(): jwt.Secret {
  const secret = process.env.JWT_SECRET
  if (!secret) {
    throw new Error('JWT_SECRET is not defined')
  }

  return secret
}

function getJwtExpiresIn(): jwt.SignOptions['expiresIn'] {
  const expiresIn = process.env.JWT_EXPIRES_IN
  return (expiresIn ?? '7d') as jwt.SignOptions['expiresIn']
}

export function signToken(payload: Payload): string {
  return jwt.sign(payload, getJwtSecret(), {
    expiresIn: getJwtExpiresIn(),
  })
}

export function verifyToken(token: string): Payload {
  return jwt.verify(token, getJwtSecret()) as Payload
}
