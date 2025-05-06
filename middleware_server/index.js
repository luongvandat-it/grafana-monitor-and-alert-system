require('dotenv').config();
const express = require('express');
const axios = require('axios');
const app = express();

const LARK_WEBHOOK_URL = process.env.LARK_WEBHOOK_URL;

const STATE_ICON = {
  firing: '🚨',
  resolved: '✅'
};

app.use(express.json());

app.post('/grafana', async (req, res) => {
  const data = req.body;
  const state = (data.status || 'unknown').toLowerCase();
  const alerts = data.alerts || [];
  const icon = STATE_ICON[state] || '❔';

  const messages = alerts.map(alert => {
    const labels = alert.labels || {};
    const annotations = alert.annotations || {};
    const alertname = labels.alertname || 'NoName';
    const description = annotations.description || '';

    return (
      `${icon} ${alertname} ${state === 'resolved' ? 'RESOLVED' : ''} ${icon}\n` +
      `${description}\n`
    );
  });

  const finalMessage = messages.join('\n\n');

  try {
    const larkPayload = {
      msg_type: 'text',
      content: {
        text: finalMessage
      }
    };

    const response = await axios.post(LARK_WEBHOOK_URL, larkPayload);
    res.json({ status: 'sent', lark_response: response.data });
  } catch (err) {
    console.error('Error sending to Lark:', err.message);
    res.status(500).json({ error: 'Failed to send to Lark' });
  }
});

const PORT = 5001;
app.listen(PORT, () => {
  console.log(`Listening on port ${PORT}`);
});
