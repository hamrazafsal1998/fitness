const express = require('express');
const fs = require('fs');
const path = require('path');
const cookierParser = require('cookie-parser');
const bcrypt = require('bcrypt');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cookierParser());

app.get('/', (req, res) => {});

app.post('/register', async (req, res) => {})

app.put('/review', (req, res) => {});
app.delete('/review', (req, res) => {});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

app.get('/', (req, res) => {
    res.send('Welcome to the Advanced Fitness API');
});
app.post('/register', async (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
        return res.status(400).json({ error: 'Username and password are required.' });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const usersFilePath = path.join(__dirname, 'data', 'users.json');
    let users = [];
    if (fs.existsSync(usersFilePath)) {
        const data = fs.readFileSync(usersFilePath);
        users = JSON.parse(data);
    }

    users.push({ username, password: hashedPassword });
    fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2));
    res.status(201).json({ message: 'User registered successfully.' });
}
);
app.put('/review', (req, res) => {
    res.send('Update review endpoint');
});
app.delete('/review', (req, res) => {
    res.send('Delete review endpoint');
});




