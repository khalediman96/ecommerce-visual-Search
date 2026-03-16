import express from 'express'
import 'dotenv/config'
import { connectDB } from './config/database'
import { corsOptions } from './config/cors'
import { helmetConfig } from './config/helmet'
import { globalRateLimiter } from './config/rateLimiter'
import { requestLogger } from './middleware/loggerMiddleware'
import { errorHandler } from './middleware/errorMiddleware'
import routes from './routes'
import cors from 'cors'
import helmet from 'helmet'

const app = express()

// Security
app.use(helmetConfig)
app.use(cors(corsOptions))
app.use(globalRateLimiter)

// Body parsing
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true }))

// Logging
app.use(requestLogger)

// Routes
app.use('/api/v1', routes)
app.use('/api', routes)

// Error handling
app.use(errorHandler)

const PORT = process.env.PORT ?? 5000

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
  })

  // Kick off product embedding index in the background on startup.
  // This ensures catalog is populated without blocking requests.
  import('./services/productEmbeddingService')
    .then(({ productEmbeddingService }) => productEmbeddingService.ensureCatalogEmbeddings())
    .catch((err) => console.error('[startup] catalog embedding sync failed:', err))
})

export default app
