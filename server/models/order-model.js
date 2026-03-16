const { Schema, model } = require("mongoose");

const orderSchema = new Schema({
    user: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    items: [{
        title: String,
        price: String,
        quantity: Number,
        image: String
    }],
    subtotal: Number,
    discount: Number,
    total: Number,
    status: {
        type: String,
        enum: ["Pending", "Processing", "Completed", "Cancelled"],
        default: "Completed" // For real apps, start as Pending
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const Order = new model("Order", orderSchema);
module.exports = Order;
