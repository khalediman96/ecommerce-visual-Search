import { Router } from 'express'
import { searchByImage, getHistory, reindexProductEmbeddings } from '../controllers/visualSearchController'
import { protect, restrictTo } from '../middleware/authMiddleware'
import { upload } from '../config/multer'

const router = Router()

router.post('/', upload.single('image'), searchByImage)
router.get('/history', protect, getHistory)
router.post('/reindex', protect, restrictTo('admin'), reindexProductEmbeddings)

export default router
