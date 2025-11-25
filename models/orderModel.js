const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
  {
    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    pharmacy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Pharmacy',
      required: true
    },
    medicines: [
      {
        name: String,
        dosage: String,
        quantity: Number
      }
    ],
    address: String,
    location: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point'
      },
      coordinates: {
        type: [Number],
        required: true
      }
    },
    status: {
      type: String,
      enum: ['pending', 'accepted', 'delivering', 'delivered', 'cancelled'],
      default: 'pending'
    }
  },
  { timestamps: true }
);

orderSchema.index({ location: '2dsphere' });

const Order = mongoose.model('Order', orderSchema);
module.exports = Order;
