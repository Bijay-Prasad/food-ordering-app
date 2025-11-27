const Order = require('../models/Order');

const createOrder = async (req, res) => {
    const { items, paymentMethod } = req.body;
    const order = new Order({
        user: req.user._id,
        items,
        paymentMethod,
        country: req.user.country
    });
    const createdOrder = await order.save();
    res.status(201).json(createdOrder);
};

const getOrders = async (req, res) => {
    const filter = req.user.role === 'ADMIN' ? {} : { country: req.user.country };
    const orders = await Order.find(filter)
        .populate({ path: 'user', select: 'name email role country' })
        .populate({
            path: 'items.menuItem',
            select: 'name price image restaurant',
            populate: { path: 'restaurant', select: 'name' }
        })
        .exec();
    res.json(orders);
};

const updatePayment = async (req, res) => {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    order.paymentMethod = req.body.paymentMethod;
    await order.save();
    res.json(order);
};

const cancelOrder = async (req, res) => {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    order.status = 'cancelled';
    await order.save();
    res.json(order);
};

const updateOrderStatus = async (req, res) => {
    try {
        const { orderId } = req.params;
        const { status } = req.body;

        const allowed = ["pending", "progressing", "delivered", "cancelled"];

        if (!allowed.includes(status)) {
            return res.status(400).json({ message: "Invalid status value" });
        }

        const order = await Order.findById(orderId);

        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }

        order.status = status;
        await order.save();

        return res.status(200).json({
            message: "Order status updated successfully",
            order,
        });
    } catch (error) {
        return res.status(500).json({ message: "Server error", error: error.message });
    }
};

const deleteOrderByAdmin = async (req, res) => {
    try {
        const { orderId } = req.params;

        const order = await Order.findById(orderId);

        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }

        await order.deleteOne();

        return res.status(200).json({
            message: "Order deleted successfully by admin.",
            orderId,
        });
    } catch (error) {
        return res.status(500).json({ message: "Server error", error: error.message });
    }
};


module.exports = { createOrder, getOrders, updatePayment, cancelOrder, updateOrderStatus, deleteOrderByAdmin };