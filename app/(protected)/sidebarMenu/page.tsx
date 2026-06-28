import React from "react";

const SideBarMenuPage = () => {
  return (
    <aside className="w-64 bg-slate-900 text-white p-4 overflow-y-auto">
      <nav>
        <ul className="space-y-2">
          <li className="p-2 rounded hover:bg-slate-800 cursor-pointer">
            Dashboard
          </li>
          <li className="p-2 rounded hover:bg-slate-800 cursor-pointer">
            Users
          </li>
          <li className="p-2 rounded hover:bg-slate-800 cursor-pointer">
            Settings
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default SideBarMenuPage;
