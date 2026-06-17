const Order = require('../models/Order');

exports.createOrder = async (req, res) => {
    try {
        const { items, totalAmount } = req.body;
        const newOrder = await Order.create({
            userId: req.user.id,
            items,
            totalAmount
        });
        res.status(201).json(newOrder);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

exports.getMyOrders = async (req, res) => {
    try {
        const history = await Order.find({ userId: req.user.id }).sort({ createdAt: -1 });
        res.json(history);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getGlobalOrdersAdmin = async (req, res) => {
    try {
        const globalOrders = await Order.find({}).populate('userId', 'name email').sort({ createdAt: -1 });
        res.json(globalOrders);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};