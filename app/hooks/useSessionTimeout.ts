"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  SESSION_TIMEOUT,
  SESSION_WARNING_TIME,
} from "../common_constants/appContant";

const ONE_SECOND = 1000;

export default function useSessionTimeout() {
  const router = useRouter();

  const sessionInterval = useRef<NodeJS.Timeout | null>(null);
  const popupInterval = useRef<NodeJS.Timeout | null>(null);

  const [sessionTime, setSessionTime] = useState(SESSION_TIMEOUT);
  const [popupTime, setPopupTime] = useState(SESSION_WARNING_TIME);

  const [showModal, setShowModal] = useState(false);

  //--------------------------------------------
  // Format Timer
  //--------------------------------------------

  const formatTime = (time: number) => {
    const totalSeconds = Math.max(0, Math.floor(time / 1000));

    const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");

    const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(
      2,
      "0",
    );

    const seconds = String(totalSeconds % 60).padStart(2, "0");

    return `${hours}:${minutes}:${seconds}`;
  };

  //--------------------------------------------
  // Logout
  //--------------------------------------------

  const logoutUser = useCallback(() => {
    if (sessionInterval.current) clearInterval(sessionInterval.current);

    if (popupInterval.current) clearInterval(popupInterval.current);

    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");

    router.replace("/login");
  }, [router]);

  //--------------------------------------------
  // Popup Countdown
  //--------------------------------------------

  const startPopupTimer = useCallback(() => {
    if (popupInterval.current) {
      clearInterval(popupInterval.current);
    }

    popupInterval.current = setInterval(() => {
      setPopupTime((previous) => {
        if (previous <= ONE_SECOND) {
          clearInterval(popupInterval.current!);

          logoutUser();

          return 0;
        }

        return previous - ONE_SECOND;
      });
    }, ONE_SECOND);
  }, [logoutUser]);

  //--------------------------------------------
  // Session Countdown
  //--------------------------------------------

  const startSessionTimer = useCallback(() => {
    if (sessionInterval.current) {
      clearInterval(sessionInterval.current);
    }

    setShowModal(false);

    setPopupTime(SESSION_WARNING_TIME);

    setSessionTime(SESSION_TIMEOUT);

    sessionInterval.current = setInterval(() => {
      setSessionTime((previous) => {
        if (previous <= SESSION_WARNING_TIME) {
          clearInterval(sessionInterval.current!);

          setShowModal(true);

          startPopupTimer();

          return previous;
        }

        return previous - ONE_SECOND;
      });
    }, ONE_SECOND);
  }, [startPopupTimer]);

  //--------------------------------------------
  // Continue Session
  //--------------------------------------------

  const continueSession = useCallback(() => {
    if (popupInterval.current) {
      clearInterval(popupInterval.current);
    }

    startSessionTimer();
  }, [startSessionTimer]);

  //--------------------------------------------
  // Initial Load
  //--------------------------------------------

  useEffect(() => {
    const timer = setTimeout(() => {
      startSessionTimer();
    }, 0);

    return () => {
      clearTimeout(timer);

      if (sessionInterval.current) {
        clearInterval(sessionInterval.current);
      }

      if (popupInterval.current) {
        clearInterval(popupInterval.current);
      }
    };
  }, [startSessionTimer]);

  return {
    showModal,

    sessionTime,

    popupTime,

    formattedSessionTime: formatTime(sessionTime),

    formattedPopupTime: formatTime(popupTime),

    continueSession,

    logoutUser,
  };
}
