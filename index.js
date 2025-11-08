const express = require('express');
const app = express();
const port = 3000;
const open = require('child_process').exec;
app.use(express.json());
// Sample users
let users = [
    { id: 1, name: 'Antony' },
    { id: 2, name: 'Maryanne' }
];
// GET route
app.get('/', (req, res) => {
    res.send("Welcome to Maryanne's backend server");
});
// POST route
app.post('/users', (req, res) => {
    const newUser = req.body;
    users.push(newUser);
    res.status(201).json(newUser);
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
    open('start chrome http://localhost:3000');
});