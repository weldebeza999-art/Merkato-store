const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;
app.use(cors()); // Enables cross-origin communication
app.use(express.json()); // Allows server to understand JSON
const products = [
  {
    id: 1,
    name: 'Headphones',
    price: 99,
    image: 'https://images.unsplash.com/photo-1511376777868-611b54f68947?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 2,
    name: 'Running Shoes',
    price: 59,
    image: 'https://images.unsplash.com/photo-1528701800489-20c9e896f2f5?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 3,
    name: 'Smart Watch',
    price: 199,
    image: 'https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?auto=format&fit=crop&w=400&q=80'
  }
];
app.get('/api/products', (req, res) => {
  res.json(products); // Sending the data to the frontend
});
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});