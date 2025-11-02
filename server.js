require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');


const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');


const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));


const PORT = process.env.PORT || 5000;


mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('✅ MongoDB connected'))
    .catch(err => console.error('MongoDB connection error:', err));


app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);


app.listen(PORT, () => console.log(`Server running on port ${PORT}`));