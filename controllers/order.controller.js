const Order = require("../models/order.model");
const Cart = require("../models/cart.model");
const Product = require("../models/product.model");
const asyncHandler = require("../utils/asyncHandler");
const AppError = require("../utils/AppError");


const createOrder = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ user: "guest" }).populate("items.product");

  if (!cart || cart.items.length === 0) {
    throw new AppError("Cart is empty", 400);
  }


  let totalPrice = 0;
const orderItems = [];

for (const item of cart.items) {
  const product = await Product.findById(item.product._id);

  if (!product) {
    throw new AppError(`Product ${item.product.name} not found`, 404);
  }

  if (product.stock < item.quantity) {
    throw new AppError(
      `Not enough stock for ${product.name}. Available: ${product.stock}`,
      400
    );
  }

  totalPrice += product.price * item.quantity;

  orderItems.push({
    product: product._id,
    name: product.name,
    price: product.price,
    quantity: item.quantity,
  });
}


const order = await Order.create({
  items: orderItems,
  totalPrice,
  shippingAddress: req.body.shippingAddress,
});

for (const item of orderItems) {
  await Product.findByIdAndUpdate(item.product, {
    $inc: { stock: -item.quantity },
  });
}

cart.items = [];
cart.totalPrice = 0;

await cart.save();

res.status(201).json({
  status: "success",
  message: "Order created successfully",
  data: order,
});


});

// GET /api/orders
const getOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find();

  res.status(200).json({
    status: "success",
    message: "Orders retrieved successfully",
    data: orders,
  });
});

// GET /api/orders/:id
const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);

  if (!order) {
    throw new AppError("Order not found", 404);
  }

  res.status(200).json({
    status: "success",
    message: "Order retrieved successfully",
    data: order,
  });
});

// PATCH /api/orders/:id/status
const updateOrderStatus = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);

  if (!order) {
    throw new AppError("Order not found", 404);
  }

  order.status = req.body.status;

  await order.save();

  res.status(200).json({
    status: "success",
    message: "Order status updated successfully",
    data: order,
  });
});

module.exports = {
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
};