const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  sku: { type: String, required: true, unique: true, trim: true },
  category: { 
    type: String, 
    required: true, 
    enum: ['Rust Preventive Oils', 'Green Energy Lubricants', 'Metal Cleaning Agents', 'Eco-friendly Industrial Fluids']
  },
  shortDescription: { type: String, required: true },
  longDescription: { type: String },
  features: [{ type: String }],
  specifications: {
    viscosityAt40C: { type: String },
    flashPoint: { type: String },
    density: { type: String },
    rustProtectionPeriod: { type: String },
    biodegradability: { type: String }
  },
  image: { type: String, default: '/images/products/placeholder.jpg' },
  sdsUrl: { type: String },
  pdsUrl: { type: String },
  isFeatured: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
