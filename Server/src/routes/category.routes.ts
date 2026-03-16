import { Router } from 'express'
import { getCategories, getCategory, createCategory, updateCategory, deleteCategory } from '../controllers/categoryController'
import { protect, restrictTo } from '../middleware/authMiddleware'

const router = Router()

router.get('/', getCategories)
router.get('/:id', getCategory)
router.post('/', protect, restrictTo('admin'), createCategory)
router.patch('/:id', protect, restrictTo('admin'), updateCategory)
router.delete('/:id', protect, restrictTo('admin'), deleteCategory)

export default router
