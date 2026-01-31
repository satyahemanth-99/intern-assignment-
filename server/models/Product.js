const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  productId: { type: String, required: [true, 'Product ID required'], unique: true },
  name: { type: String, required: [true, 'Name required'] },
  price: { type: Number, required: [true, 'Price required'] },
  featured: { type: Boolean, default: false },
  rating: { type: Number },
  createdAt: { type: Date, required: true, default: Date.now },
  company: { type: String, required: [true, 'Company required'] }
});

module.exports = mongoose.model('Product', productSchema);
