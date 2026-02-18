import React from 'react';
import ReactMarkdown from 'react-markdown';

function Message({ message, isUser }) {
  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className={`flex gap-3 mb-4 animate-fadeIn ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && (
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center flex-shrink-0 shadow-md">
          <span className="text-white font-bold text-sm">AI</span>
        </div>
      )}

      <div className={`max-w-xs lg:max-w-md xl:max-w-lg ${isUser ? 'order-1' : 'order-2'}`}>
        <div
          className={`rounded-lg px-4 py-3 shadow-md ${
            isUser
              ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-br-none'
              : 'bg-white text-gray-800 rounded-bl-none border border-gray-200'
          }`}
        >
          {isUser ? (
            <p className="text-sm">{message}</p>
          ) : (
            <div className="markdown-content text-sm">
              <ReactMarkdown
                components={{
                  h3: ({ node, ...props }) => (
                    <h3 className="font-bold text-blue-700 mt-2 mb-1" {...props} />
                  ),
                  strong: ({ node, ...props }) => (
                    <strong className="font-bold text-blue-600" {...props} />
                  ),
                  ul: ({ node, ...props }) => (
                    <ul className="list-disc list-inside ml-2 my-1" {...props} />
                  ),
                  ol: ({ node, ...props }) => (
                    <ol className="list-decimal list-inside ml-2 my-1" {...props} />
                  ),
                  li: ({ node, ...props }) => (
                    <li className="ml-2 my-0.5" {...props} />
                  ),
                  p: ({ node, ...props }) => (
                    <p className="my-1" {...props} />
                  ),
                }}
              >
                {message}
              </ReactMarkdown>
            </div>
          )}
        </div>
        <p
          className={`text-xs mt-1 ${
            isUser ? 'text-blue-600 font-semibold' : 'text-gray-500'
          }`}
        >
          {formatTime(new Date())}
        </p>
      </div>

      {isUser && (
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center flex-shrink-0 shadow-md">
          <span className="text-white font-bold text-sm">You</span>
        </div>
      )}
    </div>
  );
}

export default Message;
