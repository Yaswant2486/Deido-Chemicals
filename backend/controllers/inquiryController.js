const fs = require('fs');
const path = require('path');
const Inquiry = require('../models/Inquiry');

// Helper to handle inquiries write fallback
const saveFallbackInquiry = (inquiryData) => {
  try {
    const dirPath = path.join(__dirname, '../data');
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
    }
    const dataPath = path.join(dirPath, 'inquiries.json');
    let inquiries = [];
    if (fs.existsSync(dataPath)) {
      const data = fs.readFileSync(dataPath, 'utf-8');
      inquiries = JSON.parse(data);
    }
    
    const newInquiry = {
      _id: 'mock_' + Math.random().toString(36).substr(2, 9),
      ...inquiryData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    inquiries.push(newInquiry);
    fs.writeFileSync(dataPath, JSON.stringify(inquiries, null, 2), 'utf-8');
    return newInquiry;
  } catch (error) {
    console.error('Error saving fallback inquiry JSON', error);
    throw error;
  }
};

const getFallbackInquiries = () => {
  try {
    const dataPath = path.join(__dirname, '../data/inquiries.json');
    if (fs.existsSync(dataPath)) {
      const data = fs.readFileSync(dataPath, 'utf-8');
      return JSON.parse(data);
    }
    return [];
  } catch (error) {
    console.error('Error reading fallback inquiries JSON', error);
    return [];
  }
};

// @desc    Submit a new customer inquiry form
// @route   POST /api/inquiries
// @access  Public
const createInquiry = async (req, res) => {
  try {
    const { name, company, email, phone, inquiryType, productOfInterest, message } = req.body;

    if (!name || !company || !email || !phone || !inquiryType || !message) {
      return res.status(400).json({ message: 'All required fields must be provided' });
    }

    let inquiry;
    if (process.env.USE_MEMORY_DB === 'true') {
      inquiry = saveFallbackInquiry({
        name,
        company,
        email,
        phone,
        inquiryType,
        productOfInterest: productOfInterest || null,
        message
      });
    } else {
      inquiry = await Inquiry.create({
        name,
        company,
        email,
        phone,
        inquiryType,
        productOfInterest: productOfInterest || null,
        message
      });
    }

    console.log(`New Inquiry Received from ${name} (${company}): [${inquiryType}] - ${message.substring(0, 50)}...`);

    res.status(201).json({
      success: true,
      message: 'Your inquiry has been submitted successfully. A representative will contact you soon.',
      inquiry
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error saving inquiry', error: error.message });
  }
};

// @desc    Get all inquiries (for administration dashboard review)
// @route   GET /api/inquiries
// @access  Private (Public for this prototype phase)
const getInquiries = async (req, res) => {
  try {
    if (process.env.USE_MEMORY_DB === 'true') {
      const inquiries = getFallbackInquiries();
      return res.json(inquiries);
    }

    const inquiries = await Inquiry.find().populate('productOfInterest', 'name sku').sort({ createdAt: -1 });
    res.json(inquiries);
  } catch (error) {
    res.status(500).json({ message: 'Server error retrieving inquiries', error: error.message });
  }
};

module.exports = {
  createInquiry,
  getInquiries
};
