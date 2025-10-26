export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { message, history } = req.body

  try {
    // Simple AI agent logic with pattern matching and responses
    const response = generateResponse(message, history)
    res.status(200).json({ response })
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' })
  }
}

function generateResponse(message, history) {
  const lowerMessage = message.toLowerCase()

  // Greeting patterns
  if (/^(hi|hello|hey|greetings)/i.test(lowerMessage)) {
    return "Hello! I'm your AI agent assistant. How can I help you today?"
  }

  // How are you patterns
  if (/how are you|how're you/i.test(lowerMessage)) {
    return "I'm functioning perfectly, thank you for asking! I'm here to help you with whatever you need."
  }

  // Name patterns
  if (/what('s| is) your name|who are you/i.test(lowerMessage)) {
    return "I'm a Simple AI Agent, designed to assist you with various tasks and answer your questions!"
  }

  // Help patterns
  if (/what can you do|help me|your capabilities/i.test(lowerMessage)) {
    return "I can help you with:\n• Answering general questions\n• Providing information on various topics\n• Helping with problem-solving\n• Creative brainstorming\n• Math calculations\n• And much more! Just ask me anything."
  }

  // Math patterns
  if (/calculate|what is \d+|solve/i.test(lowerMessage)) {
    const mathMatch = lowerMessage.match(/(\d+)\s*([\+\-\*\/])\s*(\d+)/)
    if (mathMatch) {
      const [, num1, op, num2] = mathMatch
      const a = parseFloat(num1)
      const b = parseFloat(num2)
      let result
      switch(op) {
        case '+': result = a + b; break
        case '-': result = a - b; break
        case '*': result = a * b; break
        case '/': result = a / b; break
      }
      return `The answer is ${result}`
    }
  }

  // Time patterns
  if (/what time|current time/i.test(lowerMessage)) {
    return `The current time is ${new Date().toLocaleTimeString()}`
  }

  // Date patterns
  if (/what date|today's date|what day/i.test(lowerMessage)) {
    return `Today is ${new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}`
  }

  // Joke patterns
  if (/tell me a joke|make me laugh|something funny/i.test(lowerMessage)) {
    const jokes = [
      "Why don't scientists trust atoms? Because they make up everything!",
      "Why did the AI go to therapy? It had too many emotional algorithms!",
      "What do you call a bear with no teeth? A gummy bear!",
      "Why don't programmers like nature? It has too many bugs!"
    ]
    return jokes[Math.floor(Math.random() * jokes.length)]
  }

  // Goodbye patterns
  if (/bye|goodbye|see you|farewell/i.test(lowerMessage)) {
    return "Goodbye! Feel free to come back anytime you need assistance. Have a great day!"
  }

  // Thank you patterns
  if (/thank you|thanks|appreciate/i.test(lowerMessage)) {
    return "You're welcome! I'm happy to help. Is there anything else you'd like to know?"
  }

  // Weather (simulated)
  if (/weather|temperature/i.test(lowerMessage)) {
    return "I don't have access to real-time weather data, but you can check weather.com or your local weather service for accurate forecasts!"
  }

  // Programming questions
  if (/programming|coding|code|developer/i.test(lowerMessage)) {
    return "I can help with programming concepts! What specific programming topic or language would you like to discuss?"
  }

  // Default intelligent response
  const contextualResponses = [
    `That's an interesting question about "${message}". Based on my knowledge, this relates to several concepts. Could you be more specific about what aspect you'd like to know?`,
    `I understand you're asking about "${message}". While I can provide general information, I'd need more context to give you the most helpful answer. What specifically would you like to know?`,
    `Great question! Regarding "${message}", there are several angles we could explore. What's the main thing you're trying to understand or accomplish?`,
    `I appreciate your question about "${message}". To give you the best answer, could you tell me more about what you're trying to learn or solve?`
  ]

  return contextualResponses[Math.floor(Math.random() * contextualResponses.length)]
}
