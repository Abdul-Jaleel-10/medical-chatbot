import React, { useState, useRef, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import ChatBox from './components/ChatBox';
import MessageList from './components/MessageList';
import InputArea from './components/InputArea';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import './styles/index.css';

function App() {
  const [messages, setMessages] = useState([
    {
      id: uuidv4(),
      type: 'assistant',
      content:
        '👋 Welcome to **MedAI Assistant** - Your Advanced Clinical Reasoning Partner.\n\n### How I Can Help:\n- **Symptom Analysis**: Describe your symptoms and I\'ll help identify possible causes\n- **Health Information**: Learn about conditions, treatments, and preventive care\n- **Medical Guidance**: Get evidence-based health information\n\n⚠️ **Important**: I identify red flags and advise seeking emergency care when needed.\n\nNote: I am an AI, not a doctor. This is for informational purposes only.',
      timestamp: new Date(),
    },
  ]);
  const [loading, setLoading] = useState(false);
  const [sessionId] = useState(uuidv4());
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (message) => {
    if (!message.trim()) return;

    // Add user message to UI
    const userMessage = {
      id: uuidv4(),
      type: 'user',
      content: message,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: message,
          sessionId: sessionId,
        }),
      });

      const data = await response.json();

      if (data.success) {
        const assistantMessage = {
          id: uuidv4(),
          type: 'assistant',
          content: data.message,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, assistantMessage]);
      } else {
        const errorMessage = {
          id: uuidv4(),
          type: 'assistant',
          content:
            '❌ Error: Failed to get response from the AI. Please try again.',
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, errorMessage]);
      }
    } catch (error) {
      console.error('Error:', error);
      const errorMessage = {
        id: uuidv4(),
        type: 'assistant',
        content:
          '⚠️ Connection Error: Unable to reach the server. Please ensure the backend is running on port 5000.',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleClearChat = async () => {
    try {
      await fetch('http://localhost:5000/api/clear-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ sessionId }),
      });

      setMessages([
        {
          id: uuidv4(),
          type: 'assistant',
          content:
            '👋 Chat cleared! Starting fresh. How can I assist you with your health questions today?\n\nNote: I am an AI, not a doctor. This is for informational purposes only.',
          timestamp: new Date(),
        },
      ]);
    } catch (error) {
      console.error('Error clearing chat:', error);
    }
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
        onClearChat={handleClearChat}
        sessionId={sessionId}
      />

      <div className="flex-1 flex flex-col">
        {/* Header */}
        <Header
          sessionId={sessionId}
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        />

        {/* Main Chat Area */}
        <div className="flex-1 overflow-hidden flex flex-col">
          <MessageList
            messages={messages}
            loading={loading}
            messagesEndRef={messagesEndRef}
          />

          {/* Input Area */}
          <InputArea onSendMessage={handleSendMessage} disabled={loading} />
        </div>
      </div>
    </div>
  );
}

export default App;
