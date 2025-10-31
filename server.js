require('dotenv').config();
const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// JSON request-களைப் படிக்க (Parse)
app.use(express.json());

// API ரூட்களை இணைத்தல்
const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

// Frontend கோப்புகளை (HTML, CSS, JS) காட்டுதல்
app.use(express.static(path.join(__dirname, 'public')));

// '/api' என்று தொடங்காத மற்ற எல்லா request-களுக்கும் index.html-ஐ அனுப்புதல்
app.get(/^(?!\/api).*/, (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
});