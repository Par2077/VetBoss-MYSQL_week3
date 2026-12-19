require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('./db');
const { getMongo, connectMongo } = require('./mongo');
const authenticateToken = require('./middleware/authenticateToken');
const authorizeRole = require('./middleware/authorizeRole');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({message: 'ERA Commerce API is running'});
});

// POST /LOGIN
app.post('/login', (req, res) => {
    
});

// POST /USERS(register)
app.post('/users', async (req, res) => {
    
});

//Get /products
app.get('/products', authenticateToken, (req, res) => {
    
});

// GET /products/category/:categoryId
app.get('/products/category/:categoryId', authenticateToken, (req, res) => {
    
});

// GET /product/:id
app.get('/product/:id', authenticateToken, async (req, res) => {
    ;
});

// POST /products - Admin only
app.post('/products', authenticateToken, authorizeRole('admin'), async (req, res) => {
    
});

// Post /orders
app.post('/orders', authenticateToken, async (req, res) => {
    
});

// GET /orders
app.get('/orders', authenticateToken, (req, res) => {
  
});

// GET /orders/my — current user orders
app.get('/orders/my', authenticateToken, (req, res) => {
 
});

// GET /orders/:id — single order with items
app.get('/orders/:id', authenticateToken, (req, res) => {
  
});

// POST /reviews
app.post('/reviews', authenticateToken, async (req, res) => {
  
});

// GET /reports/sales — admin only
app.get('/reports/sales', authenticateToken, authorizeRole('admin'), (req, res) => {
  
});

// GET /reports/top-products — admin only
app.get('/reports/top-products', authenticateToken, authorizeRole('admin'), (req, res) => {
  
});

// GET /reports/category-sales — admin only
app.get('/reports/category-sales', authenticateToken, authorizeRole('admin'), (req, res) => {
  
});

// GET /inventory — admin only
app.get('/inventory', authenticateToken, authorizeRole('admin'), (req, res) => {
  
});



// Get /categories
app.get('/categories', authenticateToken, (req, res) => {
  
});



async function startServer() {
    await connectMongo();
    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
}

startServer();