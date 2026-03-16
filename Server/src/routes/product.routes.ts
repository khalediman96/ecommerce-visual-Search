import { Router } from 'express'
import { getProducts, getProduct, createProduct, updateProduct, deleteProduct } from '../controllers/productController'
import { protect, restrictTo } from '../middleware/authMiddleware'

const router = Router()

router.get('/', getProducts)
router.get('/:id', getProduct)
router.post('/', protect, restrictTo('admin'), createProduct)
router.patch('/:id', protect, restrictTo('admin'), updateProduct)
router.delete('/:id', protect, restrictTo('admin'), deleteProduct)

export default router
