const flows = {
  password_flow: require("./flows/password_flow"),
  // ticket_flow: require("./flows/ticketFlow"),
  // leave_flow: require("./flows/leaveFlow"),
};

const sessions = {};

exports.startFlow = (flowId, userId) => {
  sessions[userId] = { flowId, step: "START", data: {} };
};

exports.getSession = (userId) => {
  return sessions[userId];
};

exports.clearSession = (userId) => {
  delete sessions[userId];
};

exports.handleFlow = async (userId, input) => {
  const session = sessions[userId];
  if (!session) return null;

  const flow = flows[session.flowId];
  if (!flow) return null;

  const response = await flow.handleStep(session, input);

  sessions[session.userId] = response.session;

  return response;
};
