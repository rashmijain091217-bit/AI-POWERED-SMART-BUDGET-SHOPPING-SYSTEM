const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');

const requireAdmin = (req, res, next) => {
    if (!req.user || !req.user.isAdmin) {
        return res.status(403).json({ message: 'Access Denied: Admin Clearance Required' });
    }
    next();
};

router.post('/', orderController.createOrder);
router.get('/my-orders', orderController.getMyOrders);
router.get('/admin-all', requireAdmin, orderController.getGlobalOrdersAdmin);

module.exports = router;