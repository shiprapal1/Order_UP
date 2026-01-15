const express = require("express");
const axios = require("axios");
const Order = require("../models/Order");

const router = express.Router();

router.post("/create", async (req, res) => {
  const { items, totalPrice } = req.body;

  const aiResponse = await axios.post(
    "http://localhost:8000/predict-eta",
    { items }
  );

  const order = await Order.create({
    items,
    totalPrice,
    tokenNumber: Math.floor(Math.random() * 1000),
    predictedETA: aiResponse.data.eta
  });

  res.json(order);
});

module.exports = router;
