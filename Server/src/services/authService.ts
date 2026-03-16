import { User } from '../models/User'
import { signToken } from '../utils/jwt'
import type { LoginPayload, RegisterPayload } from '../types'
import { emailService } from './emailService'
import crypto from 'crypto'

export const authService = {
  async register(payload: RegisterPayload) {
    const existing = await User.findOne({ email: payload.email })
    if (existing) throw Object.assign(new Error('Email already registered'), { statusCode: 409 })

    const user = await User.create(payload)
    const token = signToken({ id: user._id.toString(), role: user.role })
    return { user: { _id: user._id, name: user.name, email: user.email, role: user.role }, token }
  },

  async login(payload: LoginPayload) {
    const user = await User.findOne({ email: payload.email }).select('+password')
    if (!user || !(await user.comparePassword(payload.password))) {
      throw Object.assign(new Error('Invalid email or password'), { statusCode: 401 })
    }
    const token = signToken({ id: user._id.toString(), role: user.role })
    return { user: { _id: user._id, name: user.name, email: user.email, role: user.role }, token }
  },

  async forgotPassword(email: string) {
    const user = await User.findOne({ email })
    if (!user) return // Silent to prevent email enumeration

    const token = crypto.randomBytes(32).toString('hex')
    user.resetPasswordToken = crypto.createHash('sha256').update(token).digest('hex')
    user.resetPasswordExpires = new Date(Date.now() + 60 * 60 * 1000) // 1 hour
    await user.save()

    await emailService.sendPasswordReset(email, token)
  },

  async resetPassword(token: string, newPassword: string) {
    const hashedToken = crypto.createHash('sha256').update(token).digest('hex')
    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpires: { $gt: new Date() },
    })
    if (!user) throw Object.assign(new Error('Invalid or expired token'), { statusCode: 400 })

    user.password = newPassword
    user.resetPasswordToken = undefined
    user.resetPasswordExpires = undefined
    await user.save()
  },
}
