import { Router } from 'express'
import { uploadImage, deleteImage } from '../controllers/uploadController'
import { protect, restrictTo } from '../middleware/authMiddleware'
import { upload } from '../config/multer'

const router = Router()

router.post('/', protect, restrictTo('admin'), upload.single('image'), uploadImage)
router.delete('/', protect, restrictTo('admin'), deleteImage)

export default router
