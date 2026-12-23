const express = require('express');
const path = require('path');

const app = express();
const port = 8000;

// Middleware to parse JSON requests
app.use(express.json());

//server static frontend files from ./public
app.use(express.static(path.join(__dirname, 'public')));

const notes = [
  { id: 1, text: "Learn Git init, add, commit, and push" },
  { id: 2, text: "Bind Express server to 0.0.0.0:8000" },
  { id: 3, text: "Verify docker build and docker logs" }
];

app.get('/', (req, res) => {
    res.status(200).json( { message: 'Welcome to the Notes app!' });
});

app.get('/notes', (req, res) => {
    res.status(200).json(notes);
});

app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok' });
});




app.listen(port, '0.0.0.0', () => {
    console.log(`Server is running on http://0.0.0.0:${port}`);
});