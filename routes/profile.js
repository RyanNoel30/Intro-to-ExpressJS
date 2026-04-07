const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    const token = req.headers['authorization'];

    if (token === 'dummy-token') {
        res.send({ message: "Welcome to your protected profile!", user: "john" });
    } else {
        res.status(403).send({ message: "Forbidden: Invalid or missing token" });
    }
});

module.exports = router;
