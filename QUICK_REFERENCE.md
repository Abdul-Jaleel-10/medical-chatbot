# Quick Reference - MedAI ChatBot Commands

## 🚀 One-Click Start (Windows)

```bash
# Just run the batch file:
start.bat
```

## 📋 Manual Start (All Platforms)

### Terminal 1 - Backend
```bash
cd backend
npm install        # First time only
npm start          # Runs on http://localhost:5000
```

### Terminal 2 - Frontend
```bash
cd frontend
npm install        # First time only
npm run dev        # Runs on http://localhost:3000
```

## 🔧 Common Commands

### Backend
```bash
cd backend

# Install/Update dependencies
npm install

# Start server
npm start

# Start with auto-reload
npm run dev

# Check if running
curl http://localhost:5000/api/health
```

### Frontend
```bash
cd frontend

# Install/Update dependencies
npm install

# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📝 Environment Setup

### Backend .env file
```bash
cd backend
cp .env.example .env
# Edit .env and add your Groq API key
notepad .env        # Windows
# or
nano .env          # Mac/Linux
```

Required variables:
```
GROQ_API_KEY=your_groq_api_key_here
PORT=5000
NODE_ENV=development
```

## 🧪 Testing

### Test Backend
```bash
# Check if backend is running
curl http://localhost:5000/api/health

# Expected response:
# {"status":"Medical Chatbot Backend is running"}
```

### Test API Endpoint (PowerShell)
```powershell
$body = @{
    message = "I have a headache"
    sessionId = "test-session-123"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/chat" `
    -Method POST `
    -ContentType "application/json" `
    -Body $body
```

## 🐛 Troubleshooting

### Port Already in Use

**Windows (PowerShell):**
```powershell
# Find process using port
Get-NetTCPConnection -LocalPort 5000 | Select-Object OwningProcess

# Get process details
Get-Process -Id <PID>

# Kill process
Get-Process <ProcessName> | Stop-Process -Force
```

**Mac/Linux:**
```bash
lsof -i :5000
kill -9 <PID>
```

### Clear npm Cache
```bash
npm cache clean --force
rm -r node_modules package-lock.json  # Or on Windows: rmdir /s node_modules
npm install
```

### Reset Database/History
```bash
# Restart backend (clears in-memory sessions)
# Backend terminal: Ctrl+C to stop
npm start
```

## 📦 Dependency Management

### Check for Updates
```bash
npm outdated
npm update
```

### Install Specific Package
```bash
npm install package-name
```

### Remove Package
```bash
npm uninstall package-name
```

## 🔍 Debugging

### Enable Debug Logging (Backend)
```bash
# Windows (PowerShell)
$env:DEBUG="*"
npm start

# Mac/Linux
DEBUG=* npm start
```

### Browser DevTools
1. Open http://localhost:3000
2. Press F12 to open DevTools
3. Check Console for errors
4. Check Network tab for API calls

### Backend Logs
Server logs appear in terminal where `npm start` is running

## 📱 Mobile Devices

### Access from Another Device
```bash
# Get your computer's IP
ipconfig                    # Windows
ifconfig | grep inet        # Mac/Linux

# On mobile device, visit:
http://YOUR_COMPUTER_IP:3000
```

## 🚀 Production Build

### Frontend
```bash
cd frontend
npm run build
# Creates 'dist' folder for deployment
```

### Deploy Frontend to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy Backend to Heroku
```bash
# Create Heroku app
heroku create your-app-name

# Set environment variables
heroku config:set GROQ_API_KEY=your_key

# Deploy
git push heroku main
```

## 📊 Monitor Groq API Usage

1. Visit https://console.groq.com
2. Check dashboard for API usage
3. Monitor rate limits
4. View cost estimates

## 🔄 Restart Everything

### Windows
```batch
taskkill /F /IM node.exe
start.bat
```

### Mac/Linux
```bash
pkill -f "npm start"
pkill -f "npm run dev"

# Then restart:
# Terminal 1: cd backend && npm start
# Terminal 2: cd frontend && npm run dev
```

## 📞 Verify All Components

### Checklist
- [ ] Backend running? `curl http://localhost:5000/api/health`
- [ ] Frontend running? Visit http://localhost:3000
- [ ] Can load chatbot? Check browser (should show interface)
- [ ] Can send message? Type and click Send
- [ ] Gets response? Should see AI response

## 🆘 Emergency Reset

If everything breaks:

```bash
# 1. Stop all servers (Ctrl+C in terminals)

# 2. Clear everything
rm -r backend/node_modules
rm -r frontend/node_modules
rm backend/package-lock.json
rm frontend/package-lock.json

# 3. Verify backend .env exists
# backend/.env must have GROQ_API_KEY=your_key

# 4. Reinstall
cd backend && npm install && npm start
# (in new terminal)
cd frontend && npm install && npm run dev

# 5. Open browser to http://localhost:3000
```

## 📚 Documentation Links

- **Backend**: See [README.md](README.md)
- **Setup**: See [SETUP_GUIDE.md](SETUP_GUIDE.md)
- **Features**: See [FEATURES.md](FEATURES.md)

---

**Quick Help:** Something not working? Check SETUP_GUIDE.md for detailed troubleshooting.
