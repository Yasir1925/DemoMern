const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');


const router = express.Router();


// Register
router.post('/register', async (req, res) => {
    try {
        const { username, password } = req.body;
        const existing = await User.findOne({ username });
        if (existing) return res.status(400).json({ message: 'Username taken' });
        const user = new User({ username, password });
        await user.save();
        res.json({ message: 'User created' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});


// Login
router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findOne({ username });
        if (!user) return res.status(401).json({ message: 'Invalid credentials' });
        const ok = await user.comparePassword(password);
        if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
        const token = jwt.sign({ user: user.username, id: user._id }, process.env.JWT_SECRET, { expiresIn: '12h' });
        res.json({ token });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});


module.exports = router;