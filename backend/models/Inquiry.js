const mongoose = require('mongoose');

const inquirySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  company: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true, lowercase: true },
  phone: { type: String, required: true, trim: true },
  inquiryType: { 
    type: String, 
    required: true, 
    enum: ['Product Inquiry', 'Request PDS/SDS', 'Bulk Quotation', 'Partnership', 'General Support']
  },
  productOfInterest: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Product',
    default: null
  },
  message: { type: String, required: true },
  status: { 
    type: String, 
    enum: ['New', 'In Progress', 'Resolved'], 
    default: 'New' 
  }
}, { timestamps: true });

module.exports = mongoose.model('Inquiry', inquirySchema);
