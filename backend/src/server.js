const express = require("express");
const mongoose = require("mongoose");
const orderRoutes = require("./routes/orderRoutes");

const app = express();
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/orderup");

app.use("/api/orders", orderRoutes);

app.listen(5000, () => console.log("Backend running on port 5000"));
