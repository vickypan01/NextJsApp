"use client";

import React from "react";
import {
  FaUserCircle,
  FaCog,
  FaBell,
  FaBolt,
  FaChevronDown,
} from "react-icons/fa";
import { useGetUserDetailsQuery } from "../../service_slices/authService";

const CommonHeaderPage = () => {
  const { data: userDetails } = useGetUserDetailsQuery(undefined);

  return (
    <header className="h-16 bg-indigo-600 text-white flex items-center justify-between px-6 shadow-md">
      {/* Logo */}
      <div className="flex items-center gap-3">
        <h1 className="text-2xl font-bold tracking-wide">AI World</h1>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-6">
        {/* Quick Links */}
        <div className="relative group">
          <button className="flex items-center gap-2 hover:text-yellow-300">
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

        {/* Notifications */}
        <div className="relative group">
          <button className="flex items-center gap-2 hover:text-yellow-300">
            <FaBell />
            <span className="absolute -top-2 -right-2 bg-red-500 text-xs rounded-full px-1">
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
              <li className="p-3 border-b">New AI Report Generated</li>
              <li className="p-3">Server Health Normal</li>
            </ul>
          </div>
        </div>

        {/* Settings */}
        <div className="relative group">
          <button className="flex items-center gap-2 hover:text-yellow-300">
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
          <button className="flex items-center gap-2 hover:text-yellow-300">
            <FaUserCircle size={28} />
            <span>{userDetails?.name || "Vikas"}</span>
            <FaChevronDown size={12} />
          </button>

          <div
            className="
              absolute
              right-0
              mt-3
              w-52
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
              <li className="p-3 border-b font-semibold">
                {userDetails?.name || "Vikas Pandey"}
              </li>

              <li className="p-3 hover:bg-gray-100 cursor-pointer">
                My Profile
              </li>

              <li className="p-3 hover:bg-gray-100 cursor-pointer">
                Account Settings
              </li>

              <li className="p-3 hover:bg-red-50 text-red-600 cursor-pointer">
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
