const express = require('express');
const { body, validationResult } = require('express-validator');
const router = express.Router();

// Register-க்கான Validation விதிகள்
const registerValidationRules = [
    // 1. Email-ஐ சரிபார்த்தல்
    body('email', 'Please enter a valid email address').isEmail().normalizeEmail(),
    
    // 2. Password-ஐ சரிபார்த்தல்
    body('password', 'Password must be at least 8 characters long')
        .isLength({ min: 8 })
        .matches(/^(?=.*[A-Z])(?=.*\d)/) // Regex: 1 uppercase, 1 number
        .withMessage('Password must contain at least one uppercase letter and one number')
];

/**
 * @route   POST /api/auth/register
 * @desc    Register a new user
 */
router.post('/register', registerValidationRules, (req, res) => {
    
    // 1. Validation முடிவுகளைப் பெறுதல்
    const errors = validationResult(req);
    
    // 2. பிழைகள் இருந்தால் (Errors)
    if (!errors.isEmpty()) {
        // பிழைகளை மட்டும் JSON ஆக அனுப்புதல்
        const errorMessages = errors.array().map(err => err.msg);
        return res.status(400).json({ errors: errorMessages });
    }

    // 3. பிழைகள் இல்லையென்றால் (Success)
    const { email, password } = req.body;

    console.log('Backend Validation Passed!');
    console.log('User Email:', email);
    // console.log('User Password:', password); // (பாஸ்வேர்டை பிரிண்ட் செய்ய வேண்டாம்)

    // TODO:
    // 1. பாஸ்வேர்டை Hash செய்யவும் (bcrypt.js ಬಳಸಿ)
    // 2. Database-ல் சேமிக்கவும்

    // Frontend-க்கு வெற்றிச் செய்தியை அனுப்புதல்
    res.status(201).json({ message: 'User registered successfully!' });
});

module.exports = router;