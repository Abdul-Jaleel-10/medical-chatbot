import React, { useState } from 'react';

function InputArea({ onSendMessage, disabled }) {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() && !disabled) {
      onSendMessage(input);
      setInput('');
    }
  };

  const suggestions = [
    "What are the symptoms of flu?",
    "How to manage high blood pressure?",
    "Is this rash serious?",
    "Tips for better sleep?",
  ];

  return (
    <div className="border-t border-gray-300 bg-white shadow-lg">
      <div className="max-w-4xl mx-auto w-full p-4 lg:p-6">
        {!input && (
          <div className="mb-4 grid grid-cols-2 lg:grid-cols-4 gap-2">
            {suggestions.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => {
                  setInput(suggestion);
                  setTimeout(
                    () =>
                      onSendMessage(suggestion),
                    100
                  );
                }}
                className="text-xs lg:text-sm p-2 lg:p-3 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 font-medium transition-all hover:shadow-md border border-blue-200"
              >
                {suggestion}
              </button>
            ))}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask me about your health concerns..."
            disabled={disabled}
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:text-gray-500"
          />
          <button
            type="submit"
            disabled={disabled || !input.trim()}
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105"
          >
            {disabled ? (
              <span className="inline-flex items-center gap-2">
                <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                Sending
              </span>
            ) : (
              '→ Send'
            )}
          </button>
        </form>

        <p className="text-xs text-gray-500 mt-3 text-center">
          ⚠️ Emergency? Call 911 or go to the nearest ER immediately.
        </p>
      </div>
    </div>
  );
}

export default InputArea;
