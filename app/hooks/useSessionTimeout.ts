"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { logout } from "../lib/authSlice";
import { SESSION_TIMEOUT } from "../common_constants/appContant";

export default function useSessionTimeout() {
  const router = useRouter();
  const dispatch = useDispatch();

  const initialTime = Math.floor(SESSION_TIMEOUT / 1000);

  const [remainingTime, setRemainingTime] = useState(initialTime);
  const [showModal, setShowModal] = useState(false);

  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  /**
   * Starts the countdown timer
   */
  const startTimer = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    intervalRef.current = setInterval(() => {
      setRemainingTime((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current!);
          setShowModal(true);
          return 0;
        }

        return prev - 1;
      });
    }, 1000);
  };

  const continueSession = () => {
    setShowModal(false);

    setRemainingTime(initialTime);

    startTimer();
  };

  /**
   * Logout user
   */
  const logoutUser = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    dispatch(logout());

    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");

    router.replace("/login");
  };

  /**
   * Format timer
   * HH:MM:SS
   */
  const formattedTime = new Date(remainingTime * 1000)
    .toISOString()
    .substring(11, 19);

  useEffect(() => {
    startTimer();

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return {
    formattedTime,
    showModal,
    continueSession,
    logoutUser,
  };
}
