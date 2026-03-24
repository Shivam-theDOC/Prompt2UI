const { runAgent } = require('../services/agentClient');
const { planUi } = require('../ui_planner/planner');

exports.handlePolicy = async (message) => {
 const text = 'For password policy, use a strong passphrase with 12+ chars and avoid reuse.';
  return planUi({ resultType: 'text', text, data: {} });
}


exports.handleFlow = async (message) => {

  return planUi({
    resultType: 'form',
    text: "Raise a ticket",
    data: {
      fields: [
        { name: "issue", label: "Issue", type: "text" }
      ]
    }
  })
}

exports.handleData = async (message) => {

  return planUi({ resultType: 'text', text: "Fetching your data...", data: {} });
}


exports.handleAgent = async (message) => {
  const agentResp = await runAgent(message);

  const result = agentResp?.result || { resultType: 'text', text: 'Agent failed.' };
  return planUi(result);
}