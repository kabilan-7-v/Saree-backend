const express = require('express');
const { createOrder, getOrderById, updateOrderToPaid, updateOrderToDelivered, getAllOrders,refundOrderItem,updateShippingStatus, updateOrderStatus } = require('../controllers/OrderController');

const router = express.Router();

router.post('/', createOrder);
router.get('/', getAllOrders);
router.get('/:id', getOrderById);
router.put('/:id/pay', updateOrderToPaid);
router.put('/:id/deliver', updateOrderToDelivered);
router.put('/:id/shipping-status', updateShippingStatus);
router.put('/items/:itemId/refund', refundOrderItem);
router.put('/:id/status', updateOrderStatus);

module.exports = router;
