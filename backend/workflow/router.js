const flowManager = require("./flowManager");
const executor = require("./executor");
const { detectIntent } = require("./intentDetector");

exports.routeMessage = (userId, message) => {

  const existingFlow = flowManager.getSession(userId);

  if (existingFlow ) {
    if (existingFlow.step !== "DONE") {
    return flowManager.handleFlow(userId, message);
  }
   flowManager.clearSession(userId)
}

  const { intent } = detectIntent(message);

  if (intent === "FLOW_PASSWORD") {
    flowManager.startFlow("password_flow", userId);
    return flowManager.handleFlow(userId, null);
  }

  if (intent === "POLICY") {
    return executor.handlePolicy(message);
  }

  if (intent === "DATA") {
    return executor.handleData(message);
  }

  if (intent === "FLOW_TICKET") {
    return executor.handleFlow(message, intent);
    
  }

  if (intent === "FLOW_LEAVE") {
    return executor.handleFlow(message, intent);
    
  }

  return executor.handleAgent(message);
};
