const { detectIntent } = require("./intentDetector")
const executor = require("./executor")

exports.routeMessage = async (message) => {

  const { intent } = detectIntent(message);

console.log('Detected intent:', intent);

  if (intent === "POLICY") {
    return executor.handlePolicy(message)
  }

  if (intent === "FLOW") {
    return executor.handleFlow(message)
  }

  if (intent === "DATA") {
    return executor.handleData(message)
  }

  return executor.handleAgent(message)
}