const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Product = require('../models/Product');

// ✅ 1. GET ALL PRODUCTS (NOW PROTECTED - REQUIRES LOGIN)
router.get('/', auth, async (req, res) => {
    try {
        const products = await Product.find({ userId: req.userId }).sort({ createdAt: -1 });
        res.json(products);
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
});

// ✅ 2. GET SINGLE PRODUCT (PROTECTED)
router.get('/:id', auth, async (req, res) => {
    try {
        const product = await Product.findOne({ _id: req.params.id, userId: req.userId });
        if (!product) {
            return res.status(404).json({ msg: 'Product not found or unauthorized' });
        }
        res.json(product);
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
});

// ✅ 3. CREATE PRODUCT (PROTECTED)
router.post('/', auth, async (req, res) => {
    try {
        const newProduct = new Product({
            ...req.body,
            userId: req.userId
        });
        const product = await newProduct.save();
        res.status(201).json(product);
    } catch (err) {
        res.status(400).json({ msg: err.message });
    }
});

// ✅ 4. UPDATE PRODUCT (PROTECTED)
router.put('/:id', auth, async (req, res) => {
    try {
        const product = await Product.findOne({ _id: req.params.id, userId: req.userId });
        if (!product) {
            return res.status(404).json({ msg: 'Product not found or unauthorized' });
        }
        
        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        res.json(updatedProduct);
    } catch (err) {
        res.status(400).json({ msg: err.message });
    }
});

// ✅ 5. DELETE PRODUCT (PROTECTED)
router.delete('/:id', auth, async (req, res) => {
    try {
        const product = await Product.findOneAndDelete({ _id: req.params.id, userId: req.userId });
        if (!product) {
            return res.status(404).json({ msg: 'Product not found or unauthorized' });
        }
        res.json({ msg: 'Product deleted successfully' });
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
});

// ✅ 5. GET FEATURED PRODUCTS (PUBLIC - Assignment requirement)
router.get('/featured', async (req, res) => {
    try {
        const products = await Product.find({ featured: true });
        res.json(products);
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
});

// ✅ 6. GET PRODUCTS BY PRICE < VALUE (PUBLIC)
router.get('/price/:value', async (req, res) => {
    try {
        const value = parseFloat(req.params.value);
        const products = await Product.find({ price: { $lt: value } });
        res.json(products);
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
});

// ✅ 7. GET PRODUCTS BY RATING > VALUE (PUBLIC)
router.get('/rating/:value', async (req, res) => {
    try {
        const value = parseFloat(req.params.value);
        const products = await Product.find({
            rating: { $gt: mongoose.Types.Decimal128.fromString(value.toString()) }
        });
        res.json(products);
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
});

module.exports = router;
