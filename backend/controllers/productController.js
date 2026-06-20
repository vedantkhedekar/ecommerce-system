const Product = require('../models/Product');

exports.getProducts = async (req, res) => {
  const products = await Product.find();
  res.json(products);
};

exports.createProduct = async (req, res) => {
  const product = await Product.create({
    name: req.body.name,
    description: req.body.description,
    price: req.body.price,
    category: req.body.category,
    image: req.file?.filename
  });

  res.status(201).json(product);
};

exports.updateProduct = async (req, res) => {
  const updatedProduct =
    await Product.findByIdAndUpdate(
      req.params.id,
      {
        ...req.body,
        image: req.file?.filename
      },
      {
        new: true
      }
    );

  res.json(updatedProduct);
};

exports.deleteProduct = async (req, res) => {
  await Product.findByIdAndDelete(
    req.params.id
  );

  res.json({
    message: 'Product deleted'
  });
};