const express = require('express');
const fetch = require('node-fetch');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

// Serve static files from the public directory
app.use(express.static('public'));

// Weather API endpoint
app.get('/weather', async (req, res) => {
    try {
        const { city } = req.query;

        if (!city) {
            return res.status(400).json({ message: 'City parameter is required' });
        }

        const API_KEY = process.env.OPENWEATHER_API_KEY;
        if (!API_KEY) {
            return res.status(500).json({ message: 'API key not configured' });
        }

        console.log('Using API Key:', API_KEY); // Temporary debug log
        const response = await fetch(
            'https://api.openweathermap.org/data/2.5/weather?q=' + encodeURIComponent(city) + '&units=metric&appid=' + API_KEY
        );
        
        const data = await response.json();

        if (data.cod !== 200) {
            return res.status(404).json({ message: data.message });
        }

        res.json(data);
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});