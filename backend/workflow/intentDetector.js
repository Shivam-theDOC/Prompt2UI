const INTENT_RULES = [
  {
    intent: "POLICY",
    keywords: ["password policy", "leave policy", "vpn setup"],
  },
  {
    intent: "FLOW",
    keywords: ["change password", "reset password", "raise ticket", "apply leave"],
  },
  {
    intent: "DATA",
    keywords: ["show tickets", "my requests", "get details"],
  }
]


function scoreIntent(message, keywords) {
  let score = 0
  const lower = message.toLowerCase()

  keywords.forEach(keyword => {
    if (lower.includes(keyword)) score += 1
  })

  return score
}

exports.detectIntent = (message) => {

  let bestIntent = "AGENT"
  let maxScore = 0

  for (const rule of INTENT_RULES) {
    const score = scoreIntent(message, rule.keywords)

    if (score > maxScore) {
      maxScore = score
      bestIntent = rule.intent
    }
  }

  return {
    intent: bestIntent,
    confidence: maxScore
  }
}