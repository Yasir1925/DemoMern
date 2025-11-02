const express = require('express');
const Product = require('../models/Product');
const auth = require('../middleware/auth');
const multer = require('multer');
const cloudinary = require('cloudinary').v2;
const streamifier = require('streamifier');


cloudinary.config({
    cloud_name: process.env.CLOUDINARY_URL?.split('@')[1],
    api_key: process.env.CLOUDINARY_URL?.split(':')[1]?.split('/')[2],
    api_secret: process.env.CLOUDINARY_URL?.split(':')[2]?.split('@')[0]
});


const router = express.Router();


// Get all
router.get('/', async (req, res) => {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
});


// Create (protected)
router.post('/', auth, async (req, res) => {
    try {
        const { title, description, price, image } = req.body;
        const p = await Product.create({ title, description, price, image });
        res.status(201).json(p);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});


// Update (protected)
router.put('/:id', auth, async (req, res) => {
    try {
        const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updated);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});


// Delete (protected)
router.delete('/:id', auth, async (req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.json({ message: 'Deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});


module.exports = router;