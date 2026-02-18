import React from 'react';

function Sidebar({ isOpen, onToggle, onClearChat, sessionId }) {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 lg:hidden z-40"
          onClick={onToggle}
        ></div>
      )}

      {/* Sidebar */}
      <div
        className={`fixed left-0 top-0 h-screen w-64 bg-gradient-to-b from-blue-900 to-indigo-900 text-white flex flex-col shadow-2xl z-50 transition-transform lg:relative lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Close Button */}
        <button
          onClick={onToggle}
          className="lg:hidden absolute top-4 right-4 p-2 hover:bg-white hover:bg-opacity-10 rounded-lg"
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
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {/* Logo Section */}
        <div className="p-6 border-b border-white border-opacity-20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white bg-opacity-20 flex items-center justify-center">
              <span className="text-lg">⚕️</span>
            </div>
            <div>
              <h2 className="font-bold text-lg">MedAI</h2>
              <p className="text-xs text-blue-200">Health Assistant</p>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <div className="flex-1 p-6 space-y-4">
          <button
            onClick={onClearChat}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white hover:bg-opacity-10 transition-colors font-semibold text-sm"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
            New Chat
          </button>

          <div className="border-t border-white border-opacity-20 pt-4">
            <p className="text-xs text-blue-200 mb-3 font-semibold">
              QUICK TIPS
            </p>
            <div className="space-y-2">
              <div className="bg-white bg-opacity-10 rounded-lg p-3">
                <p className="text-xs font-semibold text-blue-100 mb-1">
                  🚨 Emergency
                </p>
                <p className="text-xs text-blue-200">
                  Always call 911 for life-threatening emergencies
                </p>
              </div>

              <div className="bg-white bg-opacity-10 rounded-lg p-3">
                <p className="text-xs font-semibold text-blue-100 mb-1">
                  💊 Professional Care
                </p>
                <p className="text-xs text-blue-200">
                  Consult a doctor for diagnosis and treatment
                </p>
              </div>

              <div className="bg-white bg-opacity-10 rounded-lg p-3">
                <p className="text-xs font-semibold text-blue-100 mb-1">
                  ✅ Evidence-Based
                </p>
                <p className="text-xs text-blue-200">
                  All information based on medical guidelines
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-white border-opacity-20">
          <p className="text-xs text-blue-200">
            Session ID: {sessionId.substring(0, 8)}...
          </p>
          <p className="text-xs text-blue-300 font-semibold mt-3">
            Note: I am an AI, not a doctor.
          </p>
          <p className="text-xs text-blue-200 mt-1">
            This is for informational purposes only.
          </p>
        </div>
      </div>
    </>
  );
}

export default Sidebar;
