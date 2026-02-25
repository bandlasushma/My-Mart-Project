const express = require("express");
const cors = require("cors");
const createConnection = require("./config/connection");
const app = express();
const AuthRoute = require("./routes/auth");
const productsRoute = require("./routes/products");
const cartRoute = require("./routes/cart");
const { seedProducts } = require("./controllers/productController");
const port = 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use("/auth", AuthRoute);
app.use("/products", productsRoute);
app.use("/cart", cartRoute);

// Seed products endpoint
app.post("/products/seed", seedProducts);

app.listen(port, () => {
  console.log("Server is Started on Port Number", port);
  createConnection();
});
