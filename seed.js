require("dotenv").config();

const mongoose = require("mongoose");

const Category = require("./models/category.model");
const Product = require("./models/product.model");

async function seedDatabase() {
  try {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected to MongoDB");

  await Product.deleteMany({});
  await Category.deleteMany({});

  console.log("Old data cleared");

  const categories = await Category.insertMany([
  {
    name: "Electronics",
    description: "Electronic devices and accessories",
  },
  {
    name: "Clothing",
    description: "Fashion and clothes",
  },
  {
    name: "Books",
    description: "Different types of books",
  },
]);

const products = await Product.insertMany([
  {
    name: "iPhone 15",
    description: "Apple smartphone",
    price: 999,
    stock: 10,
    category: categories[0]._id,
    images: [],
  },
  {
    name: "Wireless Headphones",
    description: "Bluetooth headphones",
    price: 120,
    stock: 25,
    category: categories[0]._id,
    images: [],
  },
  {
    name: "T-Shirt",
    description: "Cotton T-Shirt",
    price: 30,
    stock: 50,
    category: categories[1]._id,
    images: [],
  },
  {
    name: "Jeans",
    description: "Blue denim jeans",
    price: 60,
    stock: 20,
    category: categories[1]._id,
    images: [],
  },
  {
    name: "JavaScript Book",
    description: "Learn JavaScript programming",
    price: 45,
    stock: 15,
    category: categories[2]._id,
    images: [],
  },
  {
    name: "Node.js Guide",
    description: "Backend development book",
    price: 55,
    stock: 0,
    category: categories[2]._id,
    images: [],
  },
]);

console.log(
  `Seed completed successfully: ${categories.length} Categories and ${products.length} Products added`
);

} catch (error) {
  console.error(error);
} finally {
  await mongoose.disconnect();
  console.log("Disconnected from MongoDB");
}

}

seedDatabase();