"use client";

import React, { useState } from "react";
import { FaExclamationTriangle, FaRedo, FaSignOutAlt } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";

import { RootState } from "../lib/store";
import { logout, setCredentials } from "../lib/authSlice";
import { useRefreshTokenMutation } from "../service_slices/authService";

interface SessionTimeoutModalProps {
  open: boolean;
  popupTime: string;
  onContinue: () => void;
  onLogout: () => void;
}

const SessionTimeoutModal = ({
  open,
  popupTime,
  onContinue,
  onLogout,
}: SessionTimeoutModalProps) => {
  const router = useRouter();

  const dispatch = useDispatch();

  const auth = useSelector((state: RootState) => state.auth);

  const [loading, setLoading] = useState(false);

  const [refreshTokenApi] = useRefreshTokenMutation();

  if (!open) return null;

  const handleContinue = async () => {
    try {
      if (!auth.refreshToken) {
        throw new Error("Refresh token not found.");
      }

      setLoading(true);

      const response = await refreshTokenApi({
        refreshToken: auth.refreshToken,
      }).unwrap();

      dispatch(
        setCredentials({
          accessToken: response.accessToken,
          refreshToken: response.refreshToken,
          user: auth.user,
        }),
      );

      localStorage.setItem("accessToken", response.accessToken);
      localStorage.setItem("refreshToken", response.refreshToken);

      onContinue();
    } catch (error) {
      console.error("Refresh Token Failed:", error);

      dispatch(logout());

      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");

      router.replace("/login");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    dispatch(logout());

    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");

    onLogout();

    router.replace("/login");
  };

  return (
    <div
      className="
        fixed
        inset-0
        z-[9999]
        flex
        items-center
        justify-center
        bg-black/50
        backdrop-blur-sm
      "
    >
      <div
        className="
          w-[460px]
          overflow-hidden
          rounded-2xl
          bg-white
          shadow-2xl
          animate-[fadeIn_0.25s_ease-in-out]
        "
      >
        {/* Header */}
        <div className="flex items-center gap-4 bg-red-500 px-6 py-5 text-white">
          <FaExclamationTriangle size={30} />

          <div>
            <h2 className="text-xl font-bold">Session Expiring</h2>

            <p className="text-sm opacity-90">
              Your session is about to expire.
            </p>
          </div>
        </div>

        {/* Body */}
        <div className="space-y-5 px-6 py-7 text-center">
          <p className="text-gray-700 text-lg">
            You have been inactive for some time.
          </p>

          <p className="text-gray-500">
            Click <strong>Continue Session</strong> to remain logged in.
          </p>

          {/* Timer */}
          <div className="rounded-xl bg-red-50 py-4">
            <p className="text-sm text-gray-600">Automatic logout in</p>

            <div className="mt-2 text-3xl font-bold text-red-600 tracking-widest font-mono">
              {popupTime}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-4 bg-gray-100 px-6 py-5">
          <button
            onClick={handleContinue}
            disabled={loading}
            className="
              flex
              items-center
              gap-2
              rounded-lg
              bg-indigo-600
              px-5
              py-3
              font-medium
              text-white
              transition
              hover:bg-indigo-700
              disabled:bg-indigo-300
              disabled:cursor-not-allowed
            "
          >
            <FaRedo />

            {loading ? "Refreshing..." : "Continue Session"}
          </button>

          <button
            onClick={handleLogout}
            className="
              flex
              items-center
              gap-2
              rounded-lg
              bg-red-600
              px-5
              py-3
              font-medium
              text-white
              transition
              hover:bg-red-700
            "
          >
            <FaSignOutAlt />
            Logout ({popupTime})
          </button>
        </div>
      </div>
    </div>
  );
};

export default SessionTimeoutModal;
