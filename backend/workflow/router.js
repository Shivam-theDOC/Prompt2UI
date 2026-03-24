const { detectIntent } = require("./intentDetector")
const executor = require("./executor")

exports.routeMessage = async (message) => {

  const { intent, confidence } = detectIntent(message);

console.log('Detected intent:', intent, 'with confidence:', confidence);

  if (intent === "POLICY") {
    return executor.handlePolicy(message)
  }

  if (intent === "FLOW_PASSWORD" || intent === "FLOW_TICKET" || intent === "FLOW_LEAVE") {
    return executor.handleFlow(message, intent)
  }

  

  if (intent === "DATA") {
    return executor.handleData(message)
  }

  return executor.handleAgent(message)
}