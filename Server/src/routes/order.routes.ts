import { Router } from 'express'
import { getOrders, getOrder, createOrder, cancelOrder } from '../controllers/orderController'
import { protect } from '../middleware/authMiddleware'

const router = Router()

router.use(protect)
router.get('/', getOrders)
router.get('/:id', getOrder)
router.post('/', createOrder)
router.patch('/:id/cancel', cancelOrder)

export default router
