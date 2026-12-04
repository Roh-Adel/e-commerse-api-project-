# E-Commerce Backend API

A RESTful E-Commerce Backend API built with **Node.js**, **Express.js**, **MongoDB**, and **Mongoose**.

This project provides complete APIs for managing categories, products, shopping carts, and orders with a full checkout workflow.

---

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- Dotenv
- Express Validator
- Express Mongo Sanitize

---

## Features

### Categories API

- Create categories
- Get all categories
- Get category by ID
- Update categories
- Delete categories

### Products API

- Full CRUD operations
- Filter products by category
- Search products by name or description
- Filter products by price range
- Show only products in stock

### Cart API

- Add products to cart
- Update product quantity
- Remove items from cart
- Clear the cart
- Calculate total price automatically

### Orders API

- Create order from cart
- Calculate total order price
- Reduce product stock after checkout
- Get all orders
- Get order by ID
- Update order status

### Additional Features

- Database seed script
- Global error handling
- Input validation using Express Validator
- MongoDB sanitization for security
- Postman Collection for API testing
- Environment-based configuration using Dotenv

---

## Prerequisites

Before running this project, make sure you have:

- Node.js (v18 or later recommended)
- MongoDB (Local installation or MongoDB Atlas)
- npm

---

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/Roh-Adel/e-commerse-api-project-
```

### 2. Navigate to the project directory

```bash
cd ecommerce-api
```

### 3. Install dependencies

```bash
npm install
```

### 4. Create a `.env` file

Create a `.env` file in the project root and add the required environment variables.

### 5. Seed the database

```bash
npm run seed
```

### 6. Run the development server

```bash
npm run dev
```

Or run the application normally:

```bash
npm start
```

The server will start at:

```text
http://localhost:5000
```

---

## Available Scripts

### Development Server

```bash
npm run dev
```

Starts the server using Nodemon.

### Production Server

```bash
npm start
```

Starts the application using Node.js.

### Seed Database

```bash
npm run seed
```

Seeds the database with sample categories and products.

---

## Environment Variables

Create a `.env` file in the project root and add the following variables:

| Variable | Description | Example |
|----------|-------------|---------|
| PORT | Server port | 5000 |
| NODE_ENV | Application environment | development |
| MONGO_URI | MongoDB connection string | mongodb://127.0.0.1:27017/ecommerce-api |

---

## API Endpoints

### Categories

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/categories` | Get all categories |
| GET | `/api/categories/:id` | Get category by ID |
| POST | `/api/categories` | Create a new category |
| PATCH | `/api/categories/:id` | Update a category |
| DELETE | `/api/categories/:id` | Delete a category |

### Products

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get product by ID |
| POST | `/api/products` | Create a product |
| PATCH | `/api/products/:id` | Update a product |
| DELETE | `/api/products/:id` | Delete a product |
| GET | `/api/products?category=:categoryId` | Filter products by category |
| GET | `/api/products?minPrice=100&maxPrice=1000` | Filter products by price |
| GET | `/api/products?inStock=true` | Get products in stock |
| GET | `/api/products?search=phone` | Search products |

### Cart

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/cart` | Get user cart |
| POST | `/api/cart/items` | Add product to cart |
| PATCH | `/api/cart/items/:productId` | Update cart item quantity |
| DELETE | `/api/cart/items/:productId` | Remove item from cart |
| DELETE | `/api/cart` | Clear cart |

### Orders

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/orders` | Create a new order |
| GET | `/api/orders` | Get all orders |
| GET | `/api/orders/:id` | Get order by ID |
| PATCH | `/api/orders/:id/status` | Update order status |

---

## Project Structure

```text
ecommerce-api/
│
├── config/
│   └── config.js
│
├── controllers/
│
├── db/
│   └── connectDB.js
│
├── middleware/
│
├── models/
│
├── postman/
│
├── routes/
│
├── utils/
│
├── .env
├── .env.example
├── .gitignore
├── app.js
├── package.json
├── package-lock.json
├── seed.js
└── README.md
```

## Folder Description

- **config/** – Stores application configuration and environment variables.
- **db/** – Contains the MongoDB connection file.
- **controllers/** – Contains the business logic for each API.
- **middleware/** – Contains custom middleware such as the global error handler.
- **models/** – Contains all Mongoose schemas.
- **routes/** – Defines all API endpoints.
- **utils/** – Contains helper utilities such as `AppError` and `asyncHandler`.
- **postman/** – Contains the exported Postman Collection and Environment files.
- **.env.example** – Example environment variables without sensitive values.
- **.gitignore** – Excludes `node_modules` and `.env` from Git.

---

## Running the Project

1. Make sure MongoDB is running.

2. Install dependencies:

```bash
npm install
```

3. Seed the database:

```bash
npm run seed
```

4. Start the development server:

```bash
npm run dev
```

5. Test the API using the exported Postman Collection.

---

## License

This project was developed for educational purposes as part of the **Digital Egypt Cubs (DECI) Level 4 Backend Track**.

---

## Author

Developed as an educational **E-Commerce Backend API** project using **Node.js**, **Express.js**, **MongoDB**, and **Mongoose**.