const Cart = require('../models/Cart');
const Product = require('../models/Product');

exports.addToCart = async (req, res) => {
  try {

    const userId = req.user.id;

    const { productId } = req.body;

    let cart = await Cart.findOne({
      user: userId
    });

    if (!cart) {

      cart = await Cart.create({
        user: userId,
        items: []
      });
    }

    const existingItem =
      cart.items.find(
        item =>
          item.product.toString() ===
          productId
      );

    if (existingItem) {

      existingItem.quantity += 1;

    } else {

      cart.items.push({
        product: productId,
        quantity: 1
      });
    }

    await cart.save();

    res.status(200).json({
      message: 'Added to cart'
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message: 'Server Error'
    });
  }
};

exports.getCart = async (req, res) => {

  try {

    const cart =
      await Cart.findOne({

        user: req.user.id

      }).populate({
        path: 'items.product'
      });

    res.json(cart);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message: 'Server Error'
    });
  }
};

exports.removeFromCart =
  async (req, res) => {

    try {

      const cart =
        await Cart.findOne({

          user: req.user.id
        });

      if (!cart) {

        return res.status(404).json({
          message: 'Cart not found'
        });
      }

      cart.items =
        cart.items.filter(

          item =>
            item.product.toString()
            !== req.params.productId
        );

      await cart.save();

      res.json({
        message:
          'Removed from cart'
      });

    } catch (error) {

      console.error(error);

      res.status(500).json({
        message: 'Server Error'
      });
    }
  };