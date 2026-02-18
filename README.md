# Medical Chatbot - Full Stack Application

A modern, full-stack medical chatbot web application built with **React**, **Node.js/Express**, and **Groq AI**.

## 🏥 Features

- **Advanced Clinical Reasoning**: Uses Chain of Thought (CoT) for accurate medical analysis
- **Red Flag Detection**: Identifies emergency symptoms and advises immediate professional care
- **Evidence-Based Information**: Derives responses from medical guidelines
- **Modern UI/UX**: Beautiful, responsive design with medical theme
- **Real-time Chat**: Instant messaging with streaming responses
- **Session Management**: Per-user conversation history tracking
- **Markdown Support**: Formatted responses with headers, bold text, and lists
- **Mobile Responsive**: Works seamlessly on desktop and mobile devices

## 🚀 Quick Start

### Prerequisites
- Node.js (v14+)
- npm or yarn
- Groq API Key (get it from https://console.groq.com)

### Setup Backend

```bash
cd backend
cp .env.example .env
# Edit .env and add your GROQ_API_KEY

npm install
npm start
# Backend will run on http://localhost:5000
```

### Setup Frontend

```bash
cd frontend
npm install
npm run dev
# Frontend will run on http://localhost:3000
```

## 📁 Project Structure

```
medical-chatbot/
├── backend/
│   ├── server.js         # Express server with Groq integration
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Message.jsx
│   │   │   ├── MessageList.jsx
│   │   │   ├── InputArea.jsx
│   │   │   └── ChatBox.jsx
│   │   ├── utils/
│   │   │   └── api.js
│   │   ├── styles/
│   │   │   └── index.css
│   │   ├── App.jsx       # Main React component
│   │   └── main.jsx      # Entry point
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── package.json
└── app.py               # Original Python CLI chatbot
```

## 🎨 Tech Stack

### Frontend
- **React 18+**: Modern component library
- **Vite**: Lightning-fast build tool
- **Tailwind CSS**: Utility-first styling
- **Axios**: HTTP client
- **UUID**: Session management

### Backend
- **Node.js**: JavaScript runtime
- **Express.js**: Web framework
- **Groq SDK**: AI integration
- **CORS**: Cross-origin support
- **dotenv**: Environment management

### AI
- **Groq API**: Fast LLM inference
- **Model**: Mixtral 8x7B (optimized for medical reasoning)

## 🏥 Advanced Clinical Reasoning System Prompt

The chatbot uses an enhanced system prompt that:

1. **Analyzes Symptoms**: Identifies red flags (chest pain, shortness of breath, etc.)
2. **Differential Reasoning**: Considers 2-3 possible causes before answering
3. **Professional Tone**: Empathetic, clear, and evidence-based
4. **Proper Formatting**: Markdown headers, bold terms, bulleted lists
5. **Mandatory Disclaimer**: Every response includes disclaimer

## 🔒 Security & Privacy

- ⚠️ **No PHI Storage**: Does not store personal health information
- 🔐 **API Key Protection**: Groq API key kept secure in backend
- 🛡️ **CORS Enabled**: Prevents unauthorized API access
- 📝 **Session-based**: In-memory conversation tracking

## 🚦 Red Flag Detection

The system immediately identifies and alerts users about:
- Chest pain or pressure
- Severe shortness of breath
- Severe bleeding
- Signs of stroke
- Confusion or severe headaches
- Loss of consciousness
- Severe allergic reactions

Advises: **Call 911 or visit the nearest ER immediately**

## 📝 API Endpoints

### POST /api/chat
Send a message to the medical chatbot
```json
{
  "message": "I have a headache",
  "sessionId": "uuid-here"
}
```

### POST /api/clear-session
Clear conversation history
```json
{
  "sessionId": "uuid-here"
}
```

### GET /api/history/:sessionId
Get conversation history for a session

### GET /api/health
Check backend health status

## ⚖️ Medical Disclaimer

**Note: I am an AI, not a doctor. This is for informational purposes only.**

This chatbot provides general health information based on medical guidelines. It is not a substitute for professional medical advice, diagnosis, or treatment. Always consult with a qualified healthcare professional for:

- Medical diagnoses
- Prescriptions and medications
- Severe symptoms
- Emergency situations

## 🎯 Environment Variables

### Backend (.env)
```
GROQ_API_KEY=your_key_here
PORT=5000
NODE_ENV=development
```

## 📱 Mobile Support

The application is fully responsive with:
- Mobile-friendly sidebar
- Touch-optimized inputs
- Responsive grid layouts
- Adaptive font sizes

## 🔧 Development

### Run both frontend and backend simultaneously

```bash
# Terminal 1: Backend
cd backend && npm start

# Terminal 2: Frontend
cd frontend && npm run dev
```

Then visit: `http://localhost:3000`

## 📦 Build for Production

### Frontend
```bash
cd frontend
npm run build
# Creates optimized build in dist/
```

### Backend
Simply use `npm start` with appropriate environment variables.

## 🤝 Contributing

Suggestions for improvements welcome!

## 📄 License

MIT License

---

**Created with ❤️ for better health information access**
