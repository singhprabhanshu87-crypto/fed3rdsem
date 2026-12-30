const express = require('express');

const app = express();
app.use(express.json());

// Sample in-memory products data
let products = [
  { id: 1, name: 'Laptop', category: 'Electronics', price: 55000, quantity: 10 },
  { id: 2, name: 'Wireless Mouse', category: 'Electronics', price: 799, quantity: 40 },
  { id: 3, name: 'Notebook', category: 'Stationery', price: 120, quantity: 100 },
  { id: 4, name: 'Running Shoes', category: 'Footwear', price: 2499, quantity: 20 },
];

// GET /products - Display all products
app.get('/products', (req, res) => {
  res.status(200).json(products);
});

// GET /products/category/:category - Filter products by category
// Defined before /products/:id so "category" isn't treated as an :id
app.get('/products/category/:category', (req, res) => {
  const { category } = req.params;
  const filtered = products.filter(
    (p) => p.category.toLowerCase() === category.toLowerCase()
  );

  if (filtered.length === 0) {
    return res.status(404).json({
      error: `No products found in category "${category}"`,
    });
  }

  res.status(200).json(filtered);
});

// GET /products/:id - Display a particular product
app.get('/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({
      error: `Product with ID ${req.params.id} not found`,
    });
  }

  res.status(200).json(product);
});

// POST /products - Add a new product
app.post('/products', (req, res) => {
  const { name, category, price, quantity } = req.body;

  if (!name || !category || price === undefined || quantity === undefined) {
    return res.status(400).json({
      error: 'Please provide name, category, price, and quantity',
    });
  }

  const nextId = products.length > 0 ? Math.max(...products.map((p) => p.id)) + 1 : 1;
  const newProduct = { id: nextId, name, category, price, quantity };
  products.push(newProduct);

  res.status(201).json(newProduct);
});

// PUT /products/:id - Update an existing product
app.put('/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({
      error: `Product with ID ${req.params.id} not found`,
    });
  }

  const { name, category, price, quantity } = req.body;
  if (name !== undefined) product.name = name;
  if (category !== undefined) product.category = category;
  if (price !== undefined) product.price = price;
  if (quantity !== undefined) product.quantity = quantity;

  res.status(200).json(product);
});

// DELETE /products/:id - Delete a product
app.delete('/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = products.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({
      error: `Product with ID ${req.params.id} not found`,
    });
  }

  const deleted = products.splice(index, 1)[0];
  res.status(200).json({ message: 'Product deleted successfully', product: deleted });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Product Management API running at http://localhost:${PORT}/products`);
});
