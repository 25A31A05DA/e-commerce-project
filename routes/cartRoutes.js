const express = require("express");
const Cart = require("../models/Cart");

const router = express.Router();

router.post("/add", async (req, res) => {

  try {

    const { user, product } = req.body;

    const cartItem = new Cart({
      user,
      product
    });

    await cartItem.save();

    res.status(201).json({
      message: "Product added to cart"
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server error"
    });

  }

});
router.get("/", async (req, res) => {

  try {

    const cartItems = await Cart.find()
      .populate("product");

    res.status(200).json(cartItems);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server error"
    });

  }

});
module.exports = router;