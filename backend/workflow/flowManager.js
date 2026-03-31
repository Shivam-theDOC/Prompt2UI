const flows = {
  password_flow: require("./flows/passwordFlow"),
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

exports.handleFlow = (session, input) => {

  const session = sessions[session.userId];
  if (!session) return null;

  const flow = flows[session.flowId];
  if (!flow) return null;

  const response = flow.handleStep(session, input);
  sessions[session.userId] = response.session;

  return response.session;
};
