import { Router } from 'express'
import { getMe, updateProfile, deleteAccount } from '../controllers/userController'
import { protect } from '../middleware/authMiddleware'

const router = Router()

router.use(protect)
router.get('/me', getMe)
router.patch('/me', updateProfile)
router.delete('/me', deleteAccount)

export default router
