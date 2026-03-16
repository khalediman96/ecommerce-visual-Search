import { Router } from 'express'
import { register, login, logout, forgotPassword, resetPassword } from '../controllers/authController'
import { authRateLimiter } from '../config/rateLimiter'

const router = Router()

router.post('/register', authRateLimiter, register)
router.post('/login', authRateLimiter, login)
router.post('/logout', logout)
router.post('/forgot-password', forgotPassword)
router.post('/reset-password/:token', resetPassword)

export default router
