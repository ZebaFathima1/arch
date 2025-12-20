import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import axios from 'axios';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.BACKEND_PORT || 8000;

// Update the Gemini API endpoint to the correct one
const GEMINI_API_ENDPOINT = process.env.GEMINI_API_ENDPOINT || 'https://gemini.googleapis.com/v1/codeFix';

// Middleware
app.use(cors());
app.use(express.json());

// Log the full request URL and headers for debugging
app.use((req, res, next) => {
  console.log('Request URL:', req.originalUrl);
  console.log('Request Headers:', req.headers);
  next();
});

// Replace OpenAI integration with Gemini API
app.post('/fix', async (req, res) => {
  const { bug_description, broken_code } = req.body;
  console.log('Received request:', { bug_description, broken_code });

  if (!bug_description || !broken_code) {
    console.error('Validation error: Missing bug description or broken code');
    return res.status(400).json({ error: 'Bug description and broken code are required.' });
  }

  try {
    const response = await axios.post(GEMINI_API_ENDPOINT, {
      bugDescription: bug_description,
      brokenCode: broken_code,
    }, {
      headers: {
        Authorization: `Bearer ${process.env.GEMINI_API_KEY}`,
        'Content-Type': 'application/json',
      },
    });

    const fixedCode = response.data.fixedCode;
    res.json({ fixed_code: fixedCode });
  } catch (error) {
    console.error('Error with Gemini API:', error.response?.data || error.message);
    res.status(500).json({ error: error.response?.data || 'Failed to fix code using Gemini API.' });
  }
});

// Add a playground route for testing
app.post('/playground', async (req, res) => {
  const { bug_description, broken_code } = req.body;
  console.log('Playground request received:', { bug_description, broken_code });

  if (!bug_description || !broken_code) {
    console.error('Validation error in playground: Missing bug description or broken code');
    return res.status(400).json({ error: 'Bug description and broken code are required.' });
  }

  try {
    const response = await axios.post(GEMINI_API_ENDPOINT, {
      bugDescription: bug_description,
      brokenCode: broken_code,
    }, {
      headers: {
        Authorization: `Bearer ${process.env.GEMINI_API_KEY}`,
        'Content-Type': 'application/json',
      },
    });

    if (response.status === 200 && response.data.fixedCode) {
      res.json({ fixed_code: response.data.fixedCode });
    } else {
      console.error('Unexpected response from Gemini API:', response.data);
      res.status(500).json({ error: 'Unexpected response from Gemini API.' });
    }
  } catch (error) {
    console.error('Error with Gemini API in playground:', error.response?.data || error.message);
    res.status(500).json({ error: error.response?.data || 'Failed to fix code using Gemini API in playground.' });
  }
});

// Add a debugging route to verify server is running
app.get('/', (req, res) => {
  res.send('Server is running');
});

// Start server
app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});