"use client";

import React from "react";
import { FaClock } from "react-icons/fa";
import useSessionTimeout from "../hooks/useSessionTimeout";
import SessionTimeoutModal from "./sessionTimeoutModal";

const SessionTimer = () => {
  const {
    showModal,
    formattedSessionTime,
    formattedPopupTime,
    continueSession,
    logoutUser,
  } = useSessionTimeout();

  return (
    <>
      {/* Session Timer */}
      <div
        className="
          flex
          items-center
          gap-3
          px-4
          py-2
          rounded-xl
          bg-indigo-700
          border
          border-indigo-400
          shadow-md
        "
      >
        <FaClock className="text-yellow-300 text-lg" />

        <div className="leading-none">
          <span className="text-xs uppercase tracking-wider text-indigo-200 pr-3s">
            Session Timeout
          </span>

          <span className="font-mono text-lg font-semibold tracking-widest text-white">
            {formattedSessionTime}
          </span>
        </div>
      </div>

      {/* Timeout Modal */}
      <SessionTimeoutModal
        open={showModal}
        popupTime={formattedPopupTime}
        onContinue={continueSession}
        onLogout={logoutUser}
      />
    </>
  );
};

export default SessionTimer;
