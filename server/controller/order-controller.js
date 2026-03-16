const Order = require("../models/order-model");

const placeOrder = async (req, res) => {
    try {
        const { items, subtotal, discount, total } = req.body;
        const userId = req.user._id; // Assuming authMiddleware attaches user

        if (!items || items.length === 0) {
            return res.status(400).json({ message: "No items in order" });
        }

        const newOrder = await Order.create({
            user: userId,
            items,
            subtotal,
            discount,
            total,
            status: "Completed"
        });

        res.status(201).json({ message: "Order placed successfully", orderId: newOrder._id });
    } catch (error) {
        console.error("Order error:", error);
        res.status(500).json({ message: "Internal server error during checkout" });
    }
};

module.exports = { placeOrder };
