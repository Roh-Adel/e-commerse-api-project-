require("dotenv").config();

const express = require("express");

const connectDB = require("./db/connect");

const config = require("./config/config");

const productRoutes = require("./routes/products");
const cartRoutes = require("./routes/cart.routes");
const orderRoutes = require("./routes/order.routes");
const categoryRoutes = require("./routes/category.routes");

const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(express.json());

app.use("/api/categories", categoryRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

app.use(errorHandler);

async function startServer() {
  await connectDB();

  app.listen(config.port, () => {
  console.log(`Server running on port ${config.port}`);
});
}

startServer();