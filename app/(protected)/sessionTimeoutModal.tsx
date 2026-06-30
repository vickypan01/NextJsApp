"use client";

import React from "react";
import { FaExclamationTriangle, FaSignOutAlt, FaRedo } from "react-icons/fa";

interface SessionTimeoutModalProps {
  open: boolean;
  onContinue: () => void;
  onLogout: () => void;
}

const SessionTimeoutModal = ({
  open,
  onContinue,
  onLogout,
}: SessionTimeoutModalProps) => {
  if (!open) return null;

  return (
    <div
      className="
        fixed
        inset-0
        z-[9999]
        flex
        items-center
        justify-center
        bg-black/60
        backdrop-blur-sm
        animate-fadeIn
      "
    >
      <div
        className="
          w-full
          max-w-md
          rounded-3xl
          bg-white
          shadow-2xl
          overflow-hidden
          animate-scaleIn
        "
      >
        {/* Header */}
        <div className="bg-red-500 text-white p-6 flex items-center gap-4">
          <FaExclamationTriangle size={32} />

          <div>
            <h2 className="text-xl font-bold">Session Timeout</h2>

            <p className="text-sm opacity-90">Your session has expired.</p>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 text-center space-y-4">
          <p className="text-gray-700">Your login session has timed out.</p>

          <p className="text-gray-500 text-sm">
            Would you like to continue working or logout?
          </p>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-4 p-6 bg-gray-50">
          <button
            onClick={onContinue}
            className="
              flex
              items-center
              gap-2
              rounded-xl
              bg-indigo-600
              hover:bg-indigo-700
              px-5
              py-3
              text-white
              font-semibold
              transition
            "
          >
            <FaRedo />
            Continue
          </button>

          <button
            onClick={onLogout}
            className="
              flex
              items-center
              gap-2
              rounded-xl
              bg-red-500
              hover:bg-red-600
              px-5
              py-3
              text-white
              font-semibold
              transition
            "
          >
            <FaSignOutAlt />
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default SessionTimeoutModal;
