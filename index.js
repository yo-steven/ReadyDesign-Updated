const express = require('express');
const axios = require('axios');
const path = require('path');
const bodyParser = require('body-parser');
const rateLimit = require('express-rate-limit');
const validator = require('validator');
const sanitizeHtml = require('sanitize-html');
const nodemailer = require('nodemailer');

const app = express();

require('dotenv').config()

app.use(express.static(path.join(__dirname, 'crossFile')));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.json());

// Serve static files from the directory
app.use('/', express.static(path.join(__dirname, 'homePage')));





// Contact form handling
app.post('/api/contact', async (req, res) => {
    try {
        const { fullName, email, company } = req.body;
        
        // Validate inputs
        if (!fullName || !email) {
            return res.status(400).json({ success: false, message: 'Name and email are required' });
        }
        
        if (!validator.isEmail(email)) {
            return res.status(400).json({ success: false, message: 'Invalid email format' });
        }
        
        // Create a transporter
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASSWORD
            }
        });
        
        // Email content
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_RECIPIENT || process.env.EMAIL_USER, // Send to recipient or self
            subject: 'New Contact Form Submission - Ready Design Principles',
            html: `
                <h2>New Contact Form Submission</h2>
                <p><strong>Name:</strong> ${sanitizeHtml(fullName)}</p>
                <p><strong>Email:</strong> ${sanitizeHtml(email)}</p>
                <p><strong>Company:</strong> ${sanitizeHtml(company || 'Not provided')}</p>
                <p>This person has subscribed to the Ready Design Principles newsletter.</p>
            `
        };
        
        // Send email
        await transporter.sendMail(mailOptions);
        
        res.status(200).json({ success: true, message: 'Subscription successful!' });
    } catch (error) {
        console.error('Error sending email:', error);
        res.status(500).json({ success: false, message: 'Failed to process your request' });
    }
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});