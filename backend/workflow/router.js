const { detectIntent } = require("./intentDetector")
const executor = require("./executor")

exports.routeMessage = async (message) => {

  const { intent, confidence } = detectIntent(message);

  console.log('Detected intent:', intent, 'with confidence:', confidence);

  if (confidence===0.7 && intent === "POLICY") {
    return executor.handlePolicy(message)
  }

  if (confidence >= 0.5 && (intent === "FLOW_PASSWORD" || intent === "FLOW_TICKET" || intent === "FLOW_LEAVE")) {
    return executor.handleFlow(message, intent)
  }

  if (confidence >= 0.5 && intent === "DATA") {
    return executor.handleData(message)
  }

  return executor.handleAgent(message)
}