const express = require('express');
const app = express();
const port = 3000;

// 1. GLOBAL MIDDLEWARE
// Logging middleware: logs method and URL for every request
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Middleware to parse JSON bodies (required for POST requests)
app.use(express.json()); 

// Serve static files from the "public" folder
app.use(express.static('public')); 

// 2. DATA STORE
const items = ['Apple', 'Banana', 'Orange']; 

// 3. ROUTES
// Home route
app.get('/', (req, res) => {
    res.send('Hello, World!'); 
});

// Route to display the list of items
app.get('/items', (req, res) => {
    res.json(items); 
});

// Route to handle adding new items
app.post('/items', (req, res) => {
    const newItem = req.body.item; 
    items.push(newItem);
    res.json(items); 
});

// 4. ERROR HANDLING MIDDLEWARE
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Something broke!'); 
});

// 5. START SERVER
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`); 
});