const mongoose = require('mongoose');

const orderSchema = mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    items: [
        {
            menuItem: { type: mongoose.Schema.Types.ObjectId, ref: 'MenuItem' },
            quantity: { type: Number, default: 1 }
        }
    ],
    status: { type: String, enum: ['pending', 'progressing', 'delivered','cancelled'], default: 'pending' },
    paymentMethod: { type: String, default: 'cash' },
    country: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);