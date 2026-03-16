import type { CorsOptions } from 'cors'

const allowedOrigins = [
  'http://localhost:3000',
  process.env.CLIENT_ORIGIN ?? '',
].filter(Boolean)

export const corsOptions: CorsOptions = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true)
    } else {
      callback(new Error('Not allowed by CORS'))
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
}
