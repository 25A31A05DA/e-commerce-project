const express = require("express");
const Order = require("../models/Order");
const Cart = require("../models/Cart");

const router = express.Router();

router.get("/", async (req, res) => {

  try {

    const orders = await Order.find()
      .populate("products");

    res.status(200).json(orders);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server error"
    });

  }

});


router.post("/checkout", async (req, res) => {

  try {

    const { user } = req.body;

    const cartItems = await Cart.find({ user });

    const products = cartItems.map(item => item.product);

    const order = new Order({
      user,
      products
    });

    await order.save();

    await Cart.deleteMany({ user });

    res.status(201).json({
      message: "Order placed successfully"
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server error"
    });

  }

});
module.exports = router;