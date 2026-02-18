import React from 'react';

function Header({ sessionId, onToggleSidebar }) {
  return (
    <div className="bg-white shadow-md border-b border-gray-200">
      <div className="px-4 lg:px-6 py-4 flex items-center justify-between max-w-full">
        <div className="flex items-center gap-4">
          <button
            onClick={onToggleSidebar}
            className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-lg">⚕️</span>
            </div>
            <div>
              <h1 className="text-xl lg:text-2xl font-bold text-gray-800">
                MedAI Assistant
              </h1>
              <p className="text-xs lg:text-sm text-gray-500">
                Advanced Clinical Reasoning Agent
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            Active
          </span>
        </div>
      </div>
    </div>
  );
}

export default Header;
