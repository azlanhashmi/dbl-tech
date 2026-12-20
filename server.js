const express = require('express');
const path = require('path');
const productsRoute = require('./api/products');
const ordersRoute = require('./api/orders');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// API Routes
app.use('/api/products', productsRoute);
app.use('/api/orders', ordersRoute);

// Fallback for home page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`DBL Tech server running at http://localhost:${PORT}`);
});