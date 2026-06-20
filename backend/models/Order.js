const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },

    items: [
      {
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Product',
          required: true
        },

        quantity: {
          type: Number,
          default: 1
        }
      }
    ],

    totalAmount: {
      type: Number,
      required: true
    },

    address: {

      fullName: {
        type: String,
        required: true
      },

      phone: {
        type: String,
        required: true
      },

      addressLine: {
        type: String,
        required: true
      },

      city: {
        type: String,
        required: true
      },

      state: {
        type: String,
        required: true
      },

      pincode: {
        type: String,
        required: true
      }
    },

    paymentMethod: {
      type: String,
      enum: [
        'Cash On Delivery',
        'Card',
        'UPI',
        'Net Banking'
      ],
      required: true
    },

    status: {
      type: String,
      enum: [
        'Pending',
        'Shipped',
        'Delivered',
        'Cancelled'
      ],
      default: 'Pending'
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model(
  'Order',
  orderSchema
);