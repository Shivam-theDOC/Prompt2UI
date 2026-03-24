const axios = require('axios');

async function runAgent(message) {
  const resp = await axios.post('http://localhost:8000/agent/run', { message }, { timeout: 60000 });
  console.log('Agent response status:', resp.status);
  console.log('Agent response data:', resp.data);

  return resp.data;
}

module.exports = { runAgent };
