const { runAgent } = require('../services/agentClient');
const { planUi } = require('../ui_planner/planner');

async function handlePasswordPolicy(message) {
  const text = 'For password policy, use a strong passphrase with 12+ chars and avoid reuse.';
  const blocks = [
    { blockId: 'passwordPolicy', type: 'TEXT', data: { content: text } }
  ];
  return planUi({ resultType: 'text', text, data: {} });
}

async function handleAgent(message) {
  const agentResp = await runAgent(message);
  const result = agentResp?.result || { resultType: 'text', text: 'Agent failed.' };
  return planUi(result);
}

module.exports = { handlePasswordPolicy, handleAgent };
