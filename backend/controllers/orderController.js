const Order = require('../models/Order');
const Cart = require('../models/Cart');

exports.checkout = async (req, res) => {

  try {

    const {
      address,
      paymentMethod
    } = req.body;

    const cart =
      await Cart.findOne({

        user: req.user.id

      }).populate(
        'items.product'
      );

    if (
      !cart ||
      cart.items.length === 0
    ) {

      return res.status(400).json({
        message: 'Cart is empty'
      });
    }

    let totalAmount = 0;

    cart.items.forEach(item => {

      totalAmount +=
        item.product.price *
        item.quantity;
    });

    const order =
      await Order.create({

        user: req.user.id,

        items: cart.items,

        totalAmount,

        address,

        paymentMethod,

        status: 'Pending'
      });

    cart.items = [];

    await cart.save();

    res.status(201).json({

      message:
        'Order placed successfully',

      order
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message: 'Server Error'
    });
  }
};

exports.getMyOrders =
  async (req, res) => {

    try {

      const orders =
        await Order.find({

          user: req.user.id

        })
        .populate(
          'items.product'
        )
        .sort({
          createdAt: -1
        });

      res.json(orders);

    } catch (error) {

      console.error(error);

      res.status(500).json({
        message: 'Server Error'
      });
    }
};

exports.getAllOrders =
  async (req, res) => {

    try {

      const orders =
        await Order.find()
        .populate('user')
        .populate(
          'items.product'
        )
        .sort({
          createdAt: -1
        });

      res.json(orders);

    } catch (error) {

      console.error(error);

      res.status(500).json({
        message: 'Server Error'
      });
    }
};

exports.updateOrderStatus =
  async (req, res) => {

    try {

      const order =
        await Order.findByIdAndUpdate(

          req.params.id,

          {
            status:
              req.body.status
          },

          {
            new: true
          }
        );

      res.json(order);

    } catch (error) {

      console.error(error);

      res.status(500).json({
        message: 'Server Error'
      });
    }
};