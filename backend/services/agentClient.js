const axios = require('axios');

async function runAgent(message) {
  const resp = await axios.post('http://localhost:8000/agent/run', { message }, { timeout: 20000 });
  return resp.data;
}

module.exports = { runAgent };
