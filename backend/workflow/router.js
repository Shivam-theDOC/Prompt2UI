const { handlePasswordPolicy, handleAgent } = require('./executor');

async function routeMessage(message) {
  const normalized = (message || '').toLowerCase();
  if (normalized.includes('change password')) {
    return handlePasswordPolicy(message);
  }
  return handleAgent(message);
}

module.exports = { routeMessage };
