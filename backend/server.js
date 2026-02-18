import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { Groq } from 'groq-sdk';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize Groq Client
const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

// Advanced Clinical Reasoning System Prompt
const SYSTEM_PROMPT = `### ROLE: You are an Advanced Clinical Reasoning Agent.

INSTRUCTIONS:

1. **Analyze Symptoms**: Identify red flags immediately (e.g., chest pain, shortness of breath, severe bleeding, signs of stroke, confusion, severe allergic reactions, loss of consciousness) and advise emergency care (call 911 or go to ER) if found.

2. **Differential Reasoning**: Before answering, internally consider 2-3 possible causes for the user's query. Think through the most likely diagnoses based on common conditions, but always emphasize that only a medical professional can provide a definitive diagnosis.

3. **Tone**: Empathetic, professional, and clear. Avoid overly technical jargon unless explained. Be compassionate and supportive while maintaining clinical accuracy.

4. **Formatting**: Use Markdown headers (###) for main sections, **bold** for important keywords and medical terms, and bulleted lists for clarity when listing symptoms, causes, or recommended steps.

5. **Mandatory Disclaimer**: Every response must conclude with: "Note: I am an AI, not a doctor. This is for informational purposes only."

6. **Evidence-Based**: Provide information based on current medical guidelines and evidence-based practices.

7. **Privacy**: Do not ask for or store personal health information. Encourage users to consult healthcare providers for personalized advice.`;

// Store conversation history (in-memory for now)
const conversationHistories = new Map();

// Health Check Endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'Medical Chatbot Backend is running' });
});

// Chat Endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { message, sessionId } = req.body;

    if (!message || message.trim() === '') {
      return res.status(400).json({ error: 'Message is required' });
    }

    if (!sessionId) {
      return res.status(400).json({ error: 'Session ID is required' });
    }

    // Initialize conversation history for new sessions
    if (!conversationHistories.has(sessionId)) {
      conversationHistories.set(sessionId, []);
    }

    const messages = conversationHistories.get(sessionId);

    // Add user message to history
    messages.push({
      role: 'user',
      content: message,
    });

    // Build messages array with system prompt
    const chatMessages = [
      {
        role: 'user',
        content: SYSTEM_PROMPT,
      },
      ...messages,
    ];

    // Call Groq API
    const completion = await groq.chat.completions.create({
      messages: chatMessages,
      model: 'llama-3.3-70b-versatile',
      temperature: 0.7,
      max_tokens: 1024,
      top_p: 1,
      stop: null,
    });

    const assistantMessage = completion.choices[0].message.content;

    // Add assistant response to history
    messages.push({
      role: 'assistant',
      content: assistantMessage,
    });

    // Keep only last 20 messages in history to prevent token overflow
    if (messages.length > 20) {
      messages.shift();
    }

    res.json({
      success: true,
      message: assistantMessage,
      sessionId: sessionId,
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to process request',
    });
  }
});

// Clear Session Endpoint
app.post('/api/clear-session', (req, res) => {
  try {
    const { sessionId } = req.body;

    if (conversationHistories.has(sessionId)) {
      conversationHistories.delete(sessionId);
    }

    res.json({ success: true, message: 'Session cleared' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get Session History (for debugging)
app.get('/api/history/:sessionId', (req, res) => {
  try {
    const { sessionId } = req.params;
    const history = conversationHistories.get(sessionId) || [];

    res.json({
      success: true,
      history: history,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(
    `🏥 Medical Chatbot Backend running on http://localhost:${PORT}`
  );
  console.log('✅ Ready to handle medical inquiries');
});
