const INTENTS = [
  {
    intent: "FLOW_PASSWORD",
    verbs: ["change", "reset", "update"],
    objects: ["password", "credentials"]
  },
  {
    intent: "FLOW_TICKET",
    verbs: ["raise", "create", "open"],
    objects: ["ticket", "issue", "request"]
  },
  {
    intent:"FLOW_LEAVE",
    verbs: ["apply", "request", "take"],
    objects: ["leave", "vacation", "time off"]
  },
  {
    intent: "POLICY",
    keywords: ["policy", "rules", "guidelines"]
  },
  {
    intent: "DATA",
    keywords: ["data", "report", "information", "stats", "analytics"]
  }
]

exports.detectIntent = (message) => {

  for (const config of INTENTS) {

    // Verb + Object match
    if (config.verbs && config.objects) {
      if (matchIntent(message, config)) {
        return { intent: config.intent, confidence: 1 }
      }
    }

    // Keyword match fallback
    if (config.keywords) {
      if (config.keywords.some(k => message.toLowerCase().includes(k))) {
        return { intent: config.intent, confidence: 0.8 }
      }
    }
  }

  return { intent: "AGENT", confidence: 0 }
}

function matchIntent(message, config) {
  const text = message.toLowerCase()

  const hasVerb = config.verbs.some(v => text.includes(v))
  const hasObject = config.objects.some(o => text.includes(o))

  return hasVerb && hasObject
}