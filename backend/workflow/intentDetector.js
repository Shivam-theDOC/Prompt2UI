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
  
  let best={ intent:"AGENT", confidence: 0 }
  
  
  for (const config of INTENTS) {
    
    let score=0;
    
    if (config.verbs && config.objects) {

      score=matchIntent(message, config)
    }

    if (config.keywords) {
      if (config.keywords.some(k => message.toLowerCase().includes(k))) score = 0.7;
    }

    console.log("Intent:", config.intent, "score:", score)
    
    if (score > 0)
      best = { intent: config.intent, confidence: score };
  }
    
  return best;

}

function matchIntent(message, config) {
  const text = message.toLowerCase()

  let score = 0;

  if (config.verbs.some(v => text.includes(v)))  score += 0.5;
  if (config.objects.some(o => text.includes(o)))  score += 0.5;

  return score;
}