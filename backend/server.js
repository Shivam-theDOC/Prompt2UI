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

// Endpoint for ticket submission
app.post('/api/tickets', (req, res) => {
  const { summary, description, priority, project, impactedUsers } = req.body;
  
  // TODO: Save ticket to database
  console.log('Ticket created:', { summary, description, priority, project, impactedUsers });
  
  res.json({
    success: true,
    ticketId: `TICKET-${Date.now()}`,
    message: 'Ticket created successfully'
  });
});

// Endpoint for leave request submission
app.post('/api/leave-request', (req, res) => {
  const { startDate, endDate, leaveType, reason, notify } = req.body;
  
  // TODO: Save leave request to database
  console.log('Leave request submitted:', { startDate, endDate, leaveType, reason, notify });
  
  res.json({
    success: true,
    requestId: `LEAVE-${Date.now()}`,
    message: 'Leave request submitted successfully'
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`AG-UI Enterprise Assistant active - A2-UI Protocol enabled`);
});