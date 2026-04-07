const express = require('express');
const router = express.Router();
const fs = require('fs');
const bcrypt = require('bcryptjs');
const path = require('path');

const usersPath = path.join(__dirname, '../data/users.json');

// Helper to read users
const getUsers = () => JSON.parse(fs.readFileSync(usersPath));

// Register Logic
router.post('/register', async (req, res) => {
    const { username, password } = req.body;
    const users = getUsers();

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    users.push({ username, password: hashedPassword });
    fs.writeFileSync(usersPath, JSON.stringify(users, null, 2));

    res.status(201).send({ message: "User registered successfully" });
});

// Login Logic
router.post('/login', async (req, res) => {
    const { username, password } = req.body;
    const users = getUsers();
    const user = users.find(u => u.username === username);

    if (user && await bcrypt.compare(password, user.password)) {
        res.send({ token: "dummy-token" });
    } else {
        res.status(401).send({ message: "Invalid credentials" });
    }
});

module.exports = router;
