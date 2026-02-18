import React from 'react';
import Message from './Message';

function MessageList({ messages, loading, messagesEndRef }) {
  return (
    <div className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-4">
      <div className="max-w-4xl mx-auto w-full">
        {messages.map((message) => (
          <Message
            key={message.id}
            message={message.content}
            isUser={message.type === 'user'}
          />
        ))}

        {loading && (
          <div className="flex gap-3 mb-4">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center flex-shrink-0 shadow-md">
              <span className="text-white font-bold text-sm">AI</span>
            </div>
            <div className="bg-white rounded-lg rounded-bl-none px-4 py-3 shadow-md border border-gray-200">
              <div className="flex gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
                <div
                  className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"
                  style={{ animationDelay: '0.2s' }}
                ></div>
                <div
                  className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"
                  style={{ animationDelay: '0.4s' }}
                ></div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>
    </div>
  );
}

export default MessageList;
