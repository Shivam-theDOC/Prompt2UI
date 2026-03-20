const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.post('/chat', (req, res) => {
  const { message } = req.body;
  let response;

  if (message.toLowerCase().includes('compare')) {
    response = {
      ui: [
        {
          blockId: 'intro',
          type: 'TEXT',
          data: { content: 'Here is a comparison of the products.' }
        },
        {
          blockId: 'comparison',
          type: 'TABLE',
          data: {
            columns: [
              { key: 'feature', label: 'Feature' },
              { key: 'productA', label: 'Product A' },
              { key: 'productB', label: 'Product B' }
            ],
            rows: [
              { feature: 'Battery', productA: '10h', productB: '12h' },
              { feature: 'Price', productA: '$100', productB: '$120' },
              { feature: 'Weight', productA: '1.5kg', productB: '1.2kg' }
            ]
          }
        }
      ]
    };
  } else if (message.toLowerCase().includes('documentation')) {
    response = {
      ui: [
        {
          blockId: 'docs',
          type: 'CARD_LIST',
          data: {
            items: [
              { title: 'Getting Started', description: 'Basic setup and installation steps.' },
              { title: 'API Reference', description: 'Detailed API documentation.' },
              { title: 'Troubleshooting', description: 'Common issues and solutions.' }
            ]
          }
        }
      ]
    };
  } else if (message.toLowerCase().includes('incident')) {
    response = {
      ui: [
        {
          blockId: 'incidentForm',
          type: 'FORM',
          data: {
            title: 'Incident Report',
            fields: [
              { name: 'deviceId', label: 'Device ID', type: 'text' },
              { name: 'issueType', label: 'Issue Type', type: 'select', options: ['Network', 'Hardware', 'Software'] },
              { name: 'description', label: 'Description', type: 'textarea' }
            ]
          }
        }
      ]
    };
  } else {
    response = {
      ui: [
        {
          blockId: 'default',
          type: 'TEXT',
          data: { content: 'I\'m sorry, I didn\'t understand that. Try asking about "compare", "documentation", or "incident".' }
        }
      ]
    };
  }

  res.json(response);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});