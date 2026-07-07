"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FaBars,
  FaChevronDown,
  FaChevronRight,
  FaHome,
  FaUsers,
  FaCog,
  FaRobot,
  FaFileAlt,
  FaChartBar,
} from "react-icons/fa";

import useSidebar from "../../hooks/useSidebar";

const SideBarMenuPage = () => {
  const pathname = usePathname();

  const { collapsed, toggleSidebar, toggleMenu, isMenuOpen } = useSidebar();

  const isActive = (path: string) => pathname === path;

  return (
    <aside
      className={`bg-slate-900 text-white h-full transition-all duration-300 ${
        collapsed ? "w-20" : "w-72"
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-slate-700">
        {!collapsed && <h2 className="font-bold text-xl">AI Menus</h2>}

        <button
          onClick={toggleSidebar}
          className="p-2 rounded-lg hover:bg-slate-700 transition-colors"
        >
          <FaBars />
        </button>
      </div>

      {/* Menu */}
      <nav className="mt-4 space-y-2">
        {/* Dashboard */}
        <Link href="/dashboard">
          <div
            className={`mx-2 rounded-lg transition-colors ${
              isActive("/dashboard") ? "bg-indigo-600" : "hover:bg-slate-800"
            }`}
          >
            <div
              className={`${
                collapsed
                  ? "flex justify-center items-center py-3"
                  : "grid grid-cols-[32px_1fr] items-center px-4 py-3"
              }`}
            >
              <FaHome className="justify-self-center text-lg" />

              {!collapsed && (
                <span className="text-left font-medium">Dashboard</span>
              )}
            </div>
          </div>
        </Link>

        {/* Users */}
        <div className="mx-2 rounded-lg">
          <button
            onClick={() => toggleMenu("users")}
            className="w-full hover:bg-slate-800 rounded-lg transition-colors"
          >
            <div
              className={`${
                collapsed
                  ? "flex justify-center items-center py-3"
                  : "grid grid-cols-[32px_1fr_20px] items-center px-4 py-3"
              }`}
            >
              <FaUsers className="justify-self-center text-lg" />

              {!collapsed && (
                <span className="text-left font-medium">Users</span>
              )}

              {!collapsed &&
                (isMenuOpen("users") ? <FaChevronDown /> : <FaChevronRight />)}
            </div>
          </button>

          {!collapsed && isMenuOpen("users") && (
            <div className="ml-8 mt-1 space-y-1">
              <Link href="/users/list">
                <div
                  className={`rounded-lg px-4 py-2 transition ${
                    isActive("/users/list")
                      ? "bg-indigo-600"
                      : "hover:bg-slate-800"
                  }`}
                >
                  User List
                </div>
              </Link>

              <Link href="/users/create">
                <div
                  className={`rounded-lg px-4 py-2 transition ${
                    isActive("/users/create")
                      ? "bg-indigo-600"
                      : "hover:bg-slate-800"
                  }`}
                >
                  Create User
                </div>
              </Link>
            </div>
          )}
        </div>

        {/* AI Tools */}
        <div className="mx-2 rounded-lg">
          <button
            onClick={() => toggleMenu("ai")}
            className="w-full hover:bg-slate-800 rounded-lg transition-colors"
          >
            <div
              className={`${
                collapsed
                  ? "flex justify-center items-center py-3"
                  : "grid grid-cols-[32px_1fr_20px] items-center px-4 py-3"
              }`}
            >
              <FaRobot className="justify-self-center text-lg" />

              {!collapsed && (
                <span className="text-left font-medium">AI Tools</span>
              )}

              {!collapsed &&
                (isMenuOpen("ai") ? <FaChevronDown /> : <FaChevronRight />)}
            </div>
          </button>

          {!collapsed && isMenuOpen("ai") && (
            <div className="ml-8 mt-1 space-y-1">
              <Link href="modules/tabForm">
                <div
                  className={`rounded-lg px-4 py-2 transition ${
                    isActive("modules/tabForm")
                      ? "bg-indigo-600"
                      : "hover:bg-slate-800"
                  }`}
                >
                  Tab Form
                </div>
              </Link>

              <Link href="/image-generator">
                <div
                  className={`rounded-lg px-4 py-2 transition ${
                    isActive("/image-generator")
                      ? "bg-indigo-600"
                      : "hover:bg-slate-800"
                  }`}
                >
                  Stepper Form
                </div>
              </Link>
            </div>
          )}
        </div>

        {/* Reports */}
        <Link href="/reports">
          <div
            className={`mx-2 rounded-lg transition-colors ${
              isActive("/reports") ? "bg-indigo-600" : "hover:bg-slate-800"
            }`}
          >
            <div
              className={`${
                collapsed
                  ? "flex justify-center items-center py-3"
                  : "grid grid-cols-[32px_1fr] items-center px-4 py-3"
              }`}
            >
              <FaFileAlt className="justify-self-center text-lg" />

              {!collapsed && (
                <span className="text-left font-medium">Reports</span>
              )}
            </div>
          </div>
        </Link>

        {/* Analytics */}
        <Link href="/analytics">
          <div
            className={`mx-2 rounded-lg transition-colors ${
              isActive("/analytics") ? "bg-indigo-600" : "hover:bg-slate-800"
            }`}
          >
            <div
              className={`${
                collapsed
                  ? "flex justify-center items-center py-3"
                  : "grid grid-cols-[32px_1fr] items-center px-4 py-3"
              }`}
            >
              <FaChartBar className="justify-self-center text-lg" />

              {!collapsed && (
                <span className="text-left font-medium">Analytics</span>
              )}
            </div>
          </div>
        </Link>

        {/* Settings */}
        <Link href="/settings">
          <div
            className={`mx-2 rounded-lg transition-colors ${
              isActive("/settings") ? "bg-indigo-600" : "hover:bg-slate-800"
            }`}
          >
            <div
              className={`${
                collapsed
                  ? "flex justify-center items-center py-3"
                  : "grid grid-cols-[32px_1fr] items-center px-4 py-3"
              }`}
            >
              <FaCog className="justify-self-center text-lg" />

              {!collapsed && (
                <span className="text-left font-medium">Settings</span>
              )}
            </div>
          </div>
        </Link>
      </nav>
    </aside>
  );
};

export default SideBarMenuPage;
