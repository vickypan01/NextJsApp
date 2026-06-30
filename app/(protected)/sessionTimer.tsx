"use client";

import React from "react";
import { FaClock } from "react-icons/fa";
import useSessionTimeout from "../hooks/useSessionTimeout";
import SessionTimeoutModal from "./sessionTimeoutModal";

const SessionTimer = () => {
  const { formattedTime, showModal, continueSession, logoutUser } =
    useSessionTimeout();

  return (
    <>
      <div
        className="
          flex
          items-center
          gap-2
          px-4
          py-2
          rounded-xl
          bg-indigo-700
          shadow-md
          border
          border-indigo-400
        "
      >
        <FaClock className="text-yellow-300" />

        <span className="text-sm font-semibold">Session Timeout</span>

        <span
          className="
            bg-black/20
            px-3
            py-1
            rounded-lg
            font-mono
            tracking-widest
          "
        >
          {formattedTime}
        </span>
      </div>

      <SessionTimeoutModal
        open={showModal}
        onContinue={continueSession}
        onLogout={logoutUser}
      />
    </>
  );
};

export default SessionTimer;
