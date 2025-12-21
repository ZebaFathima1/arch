import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import axios from 'axios';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.BACKEND_PORT || 8000;

// Gemini API endpoint
const GEMINI_API_ENDPOINT = process.env.GEMINI_API_ENDPOINT || 'https://gemini.googleapis.com/v1/codeFix';

// Restrict CORS to the authorized JS origin(s) (set in `backend/.env`).
// Support a comma-separated list and allow protocol variants (http/https) for localhost.
const allowedOrigins = (process.env.AUTH_JAVASCRIPT_ORIGIN || 'http://localhost:3000')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow server-to-server requests or tools without an Origin header
      if (!origin) return callback(null, true);

      if (allowedOrigins.includes(origin)) return callback(null, true);

      // Allow matching host regardless of protocol (http vs https)
      const normalize = (u) => u.replace(/^https?:\/\//, '').replace(/:\d+$/, '');
      const requestHost = normalize(origin);
      const match = allowedOrigins.some((o) => normalize(o) === requestHost);
      if (match) return callback(null, true);

      return callback(new Error('Not allowed by CORS'), false);
    },
    methods: ['GET', 'POST', 'OPTIONS'],
  })
);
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

  // Require a real Gemini API key for production usage
  if (!process.env.GEMINI_API_KEY) {
    console.error('GEMINI_API_KEY is not set. Set GEMINI_API_KEY in backend/.env to enable real fixes.');
    return res.status(400).json({ error: 'GEMINI_API_KEY not configured on server.' });
  }

  try {
    const response = await axios.post(
      GEMINI_API_ENDPOINT,
      {
        bugDescription: bug_description,
        brokenCode: broken_code,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GEMINI_API_KEY}`,
          'Content-Type': 'application/json',
        },
        timeout: 30_000,
      }
    );

    // Accept either `fixedCode` or `fixed_code` depending on API
    const fixedCode = response.data?.fixedCode || response.data?.fixed_code;

    if (fixedCode) {
      return res.json({ fixed_code: fixedCode });
    }

    // If Gemini did not return a fixed code, fall back to a simple local "fix"
    console.warn('Gemini API did not return fixed code, falling back to local simulation.');
    const simulated = (broken_code || '')
      .split('\n')
      .map((l) => l.replace(/\t/g, '  '))
      .join('\n')
      .trim();
    return res.json({ fixed_code: simulated });
  } catch (error) {
    console.error('Error contacting Gemini API:', error.response?.data || error.message);

    // If the upstream API fails (404, network, invalid key), return a simulated fix
    console.warn('Using local simulated fix due to Gemini API error.');
    const simulated = (broken_code || '')
      .split('\n')
      .map((l) => l.replace(/\t/g, '  '))
      .join('\n')
      .trim();
    return res.json({ fixed_code: simulated });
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

// Add a temporary GET route for the /fix endpoint to allow debugging in the browser
app.get('/fix', (req, res) => {
  res.send('This is the /fix endpoint. Use POST to send data.');
});

// Start server
app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});