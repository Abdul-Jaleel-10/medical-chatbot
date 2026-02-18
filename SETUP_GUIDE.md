# Medical Chatbot - Setup & Deployment Guide

## 🚀 Getting Started

### Step 1: Get Groq API Key

1. Visit https://console.groq.com
2. Sign up or log in
3. Create a new API key
4. Copy the key

### Step 2: Backend Setup

```bash
# Navigate to backend
cd backend

# Copy environment file
cp .env.example .env

# Edit .env with your Groq API Key
# On Windows (PowerShell):
notepad .env
# Or use VS Code:
code .env
```

**Add your API key:**
```
GROQ_API_KEY=your_actual_api_key_here
PORT=5000
NODE_ENV=development
```

**Install dependencies and start:**
```bash
npm install
npm start
```

You should see:
```
🏥 Medical Chatbot Backend running on http://localhost:5000
✅ Ready to handle medical inquiries
```

### Step 3: Frontend Setup (in a new terminal)

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

You should see:
```
VITE v4.x.x  ready in *** ms

➜  Local:   http://localhost:3000/
```

### Step 4: Open in Browser

Visit: **http://localhost:3000**

You should see the medical chatbot interface with:
- Sidebar with options
- Chat message area
- Input field with suggestions
- Status indicator (should show "Active")

## 🧪 Testing the Chatbot

Try these queries:

1. **"What are symptoms of the flu?"**
   - Should provide evidence-based symptom information

2. **"I have chest pain and shortness of breath"**
   - Should trigger RED FLAG detection
   - Should advise emergency care

3. **"How can I manage high blood pressure?"**
   - Should provide preventive care tips

4. **"Is this rash serious?"**
   - Should use differential reasoning
   - Should ask for more details

## 🛑 Troubleshooting

### "Cannot connect to backend" error

1. Check if backend is running: http://localhost:5000/api/health
2. Make sure PORT=5000 in backend/.env
3. Ensure no other app is using port 5000

**Windows - Find process on port 5000:**
```powershell
Get-NetTCPConnection -LocalPort 5000
# Kill the process if needed:
Get-Process | Where-Object {$_.Port -eq 5000} | Stop-Process -Force
```

### "Invalid API Key" error

1. Check your Groq API Key is correct
2. Make sure .env file exists in backend folder
3. Restart backend after updating .env

### Frontend won't start

1. Make sure Node.js is installed: `node --version`
2. Delete node_modules: `rm -r frontend/node_modules`
3. Reinstall: `npm install`
4. Try different port: `npm run dev -- --port 3001`

## 📊 System Architecture

```
┌─────────────────────────────────────┐
│   Frontend (React + Vite)           │
│   http://localhost:3000             │
│                                     │
│  Components:                        │
│  - Header (Status, Title)           │
│  - Sidebar (Menu, Tips)             │
│  - MessageList (Chat History)       │
│  - InputArea (Query Input)          │
└──────────────┬──────────────────────┘
               │ Axios HTTP Requests
               ↓
┌─────────────────────────────────────┐
│   Backend (Node.js + Express)       │
│   http://localhost:5000             │
│                                     │
│  Endpoints:                         │
│  - POST /api/chat                   │
│  - POST /api/clear-session          │
│  - GET /api/history/:sessionId      │
│  - GET /api/health                  │
└──────────────┬──────────────────────┘
               │ groq-sdk API calls
               ↓
┌─────────────────────────────────────┐
│   Groq API (Cloud)                  │
│   LLM: Mixtral 8x7B                 │
│                                     │
│  Features:                          │
│  - Clinical Reasoning               │
│  - Red Flag Detection               │
│  - Evidence-Based Responses         │
└─────────────────────────────────────┘
```

## 🔧 Development Commands

### Backend

```bash
cd backend

# Install dependencies
npm install

# Start server (default: port 5000)
npm start

# Start with auto-reload (requires nodemon)
npm run dev
```

### Frontend

```bash
cd frontend

# Install dependencies
npm install

# Start dev server (default: port 3000)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🚀 Production Deployment

### Frontend (Vercel, Netlify, GitHub Pages)

```bash
cd frontend
npm run build
# Uploads 'dist' folder to hosting service
```

### Backend (Heroku, Railway, Render)

1. Update backend PORT to use `process.env.PORT || 5000`
2. Ensure .env variables are set in deployment platform
3. Deploy with: `git push heroku main`

## 📱 Mobile Testing

```bash
# Get your computer's IP
# Windows (PowerShell):
ipconfig | findstr "IPv4"

# Then visit:
http://YOUR_IP:3000
```

## 🔐 Security Checklist

- [ ] Never commit .env file
- [ ] Use strong Groq API key
- [ ] Enable CORS only for your domain in production
- [ ] Sanitize user inputs
- [ ] Use HTTPS in production
- [ ] Rate limit API endpoints
- [ ] Monitor API usage

## ✅ Verification Checklist

After setup, verify:

- [ ] Backend running on port 5000
- [ ] Frontend running on port 3000
- [ ] Can open http://localhost:3000 in browser
- [ ] Chatbot responds to queries
- [ ] Red flag detection works ("chest pain" → emergency warning)
- [ ] Messages appear in correct order
- [ ] New chat clears history
- [ ] Sidebar toggles on mobile

## 📚 Resources

- **Groq Documentation**: https://console.groq.com/docs
- **React Docs**: https://react.dev
- **Vite Guide**: https://vitejs.dev/guide/
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Express.js**: https://expressjs.com/

## 🆘 Support

If you encounter issues:

1. Check error messages in browser console (F12)
2. Check backend terminal for server errors
3. Verify API key and port numbers
4. Try clearing browser cache and restarting both servers
5. Check network tab in browser DevTools for failed requests

---

**Happy coding! 🏥💻**
