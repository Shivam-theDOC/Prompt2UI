const express = require('express');
const cors = require('cors');
const { routeMessage } = require('./workflow/router');
const { build } = require('./protocol/a2uiBuilder');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.post('/chat', async (req, res) => {
  try {
    const { message } = req.body;
    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'message is required' });
    }
    const planner = await routeMessage(message);
    const response = build(planner.ui || []);
    console.log('Response:', JSON.stringify(response, null, 2));
    return res.json(response);
  } catch (error) {
    console.error('Error in /chat:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});