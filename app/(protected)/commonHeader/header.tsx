"use client";

import React from "react";
import {
  FaUserCircle,
  FaCog,
  FaBell,
  FaBolt,
  FaChevronDown,
} from "react-icons/fa";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { logout } from "../../lib/authSlice";
import { useGetUserDetailsQuery } from "../../service_slices/authService";
import SessionTimer from "../../(protected)/sessionTimer";

const CommonHeaderPage = () => {
  const { data: userDetails, isLoading, error } = useGetUserDetailsQuery();
  const router = useRouter();
  const dispatch = useDispatch();

  const handleLogout = () => {
    // Clear Redux
    dispatch(logout());

    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");

    document.cookie =
      "accessToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    document.cookie =
      "refreshToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";

    router.replace("/login");
  };

  return (
    <header className="h-16 bg-indigo-600 text-white flex items-center justify-between px-6 shadow-md">
      <div className="flex items-center gap-3">
        <h1 className="text-2xl font-bold tracking-wide">AI World</h1>
      </div>

      <div className="flex items-center gap-6">
        <SessionTimer />

        <div className="relative group">
          <button className="flex items-center gap-2 hover:text-yellow-300 transition-colors">
            <FaBolt />
            <FaChevronDown size={12} />
          </button>

          <div
            className="
              absolute
              right-0
              mt-3
              w-48
              bg-white
              text-gray-800
              rounded-xl
              shadow-xl
              opacity-0
              invisible
              group-hover:opacity-100
              group-hover:visible
              transition-all
              duration-300
              z-50
            "
          >
            <ul>
              <li className="p-3 hover:bg-gray-100 cursor-pointer">
                Dashboard
              </li>

              <li className="p-3 hover:bg-gray-100 cursor-pointer">
                Analytics
              </li>

              <li className="p-3 hover:bg-gray-100 cursor-pointer">Reports</li>
            </ul>
          </div>
        </div>

        {/* Notification */}
        <div className="relative group">
          <button className="relative flex items-center hover:text-yellow-300 transition-colors">
            <FaBell />

            <span className="absolute -top-2 -right-2 bg-red-500 text-xs rounded-full w-5 h-5 flex items-center justify-center">
              3
            </span>
          </button>

          <div
            className="
              absolute
              right-0
              mt-3
              w-64
              bg-white
              text-gray-800
              rounded-xl
              shadow-xl
              opacity-0
              invisible
              group-hover:opacity-100
              group-hover:visible
              transition-all
              duration-300
              z-50
            "
          >
            <ul>
              <li className="p-3 border-b">New User Registered</li>

              <li className="p-3 border-b">AI Report Generated</li>

              <li className="p-3">Server Running Normally</li>
            </ul>
          </div>
        </div>

        {/* Settings */}
        <div className="relative group">
          <button className="flex items-center gap-2 hover:text-yellow-300 transition-colors">
            <FaCog />
            <FaChevronDown size={12} />
          </button>

          <div
            className="
              absolute
              right-0
              mt-3
              w-48
              bg-white
              text-gray-800
              rounded-xl
              shadow-xl
              opacity-0
              invisible
              group-hover:opacity-100
              group-hover:visible
              transition-all
              duration-300
              z-50
            "
          >
            <ul>
              <li className="p-3 hover:bg-gray-100 cursor-pointer">
                General Settings
              </li>

              <li className="p-3 hover:bg-gray-100 cursor-pointer">Security</li>

              <li className="p-3 hover:bg-gray-100 cursor-pointer">
                Preferences
              </li>
            </ul>
          </div>
        </div>

        {/* User */}
        <div className="relative group">
          <button className="flex items-center gap-3 hover:text-yellow-300 transition-colors">
            {userDetails?.image ? (
              <img
                src={userDetails.image}
                alt="User"
                className="w-9 h-9 rounded-full border-2 border-white"
              />
            ) : (
              <FaUserCircle size={30} />
            )}

            <span className="font-medium">
              {isLoading
                ? "Loading..."
                : error
                  ? "Guest"
                  : `${userDetails?.firstName} ${userDetails?.lastName}`}
            </span>

            <FaChevronDown size={12} />
          </button>

          <div
            className="
              absolute
              right-0
              mt-3
              w-56
              bg-white
              text-gray-800
              rounded-xl
              shadow-xl
              opacity-0
              invisible
              group-hover:opacity-100
              group-hover:visible
              transition-all
              duration-300
              z-50
            "
          >
            <ul>
              <li className="p-3 border-b">
                <div className="font-semibold">
                  {userDetails
                    ? `${userDetails.firstName} ${userDetails.lastName}`
                    : "Guest"}
                </div>

                <div className="text-sm text-gray-500">
                  {userDetails?.email}
                </div>
              </li>

              <li className="p-3 hover:bg-gray-100 cursor-pointer">
                My Profile
              </li>

              <li className="p-3 hover:bg-gray-100 cursor-pointer">
                Account Settings
              </li>

              <li
                onClick={handleLogout}
                className="p-3 hover:bg-red-50 text-red-600 cursor-pointer"
              >
                Logout
              </li>
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
};

export default CommonHeaderPage;
