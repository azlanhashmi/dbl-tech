const express = require('express');
const router = express.Router();

const products = [
  {
    id: 1,
    name: 'DBL Ultrabook Pro 14',
    category: 'Laptops',
    price: 245000,
    rating: 4.9,
    description: '14-inch QHD+ display, 16GB RAM, 1TB NVMe SSD, aluminum chassis.',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600'
  },
  {
    id: 2,
    name: 'DBL Creator Workstation 16',
    category: 'Laptops',
    price: 385000,
    rating: 4.8,
    description: 'Designed for heavy rendering, video editing, and coding.',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600'
  },
  {
    id: 3,
    name: 'DBL Apex 75 Mechanical Keyboard',
    category: 'Keyboards',
    price: 18500,
    rating: 4.9,
    description: 'Hot-swappable gasket-mount keyboard with tri-mode wireless and RGB.',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600'
  },
  {
    id: 4,
    name: 'DBL Tactile 65 Compact',
    category: 'Keyboards',
    price: 14500,
    rating: 4.7,
    description: 'Portable 65% wireless mechanical keyboard with PBT keycaps.',
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=600'
  },
  {
    id: 5,
    name: 'DBL AirLite Wireless Mouse',
    category: 'Mice',
    price: 9800,
    rating: 4.8,
    description: 'Ultra-lightweight 52g ergonomic mouse with 26K DPI sensor.',
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=600'
  },
  {
    id: 6,
    name: 'DBL Sonic ANC Headset',
    category: 'Audio',
    price: 14900,
    rating: 4.7,
    description: 'Active noise cancelling wireless headphones with 40-hour battery.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600'
  },
  {
    id: 7,
    name: 'DBL UltraWide 34" Monitor',
    category: 'Monitors',
    price: 112000,
    rating: 4.9,
    description: '34-inch curved WQHD IPS display with USB-C hub and 144Hz refresh rate.',
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600'
  }
];

router.get('/', (req, res) => {
  const { category } = req.query;
  if (category && category !== 'All') {
    return res.json(products.filter(p => p.category.toLowerCase() === category.toLowerCase()));
  }
  res.json(products);
});

router.get('/:id', (req, res) => {
  const item = products.find(p => p.id === parseInt(req.params.id, 10));
  if (!item) return res.status(404).json({ error: 'Product not found' });
  res.json(item);
});

module.exports = router;