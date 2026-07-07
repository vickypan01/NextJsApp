"use client";

import { useState } from "react";

export default function useSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [expandedMenus, setExpandedMenus] = useState<Record<string, boolean>>(
    {},
  );

  const toggleSidebar = () => {
    setCollapsed((prev) => !prev);
  };

  const toggleMenu = (menuId: string) => {
    setExpandedMenus((prev) => ({
      ...prev,
      [menuId]: !prev[menuId],
    }));
  };

  const openMenu = (menuId: string) => {
    setExpandedMenus((prev) => ({
      ...prev,
      [menuId]: true,
    }));
  };

  const closeMenu = (menuId: string) => {
    setExpandedMenus((prev) => ({
      ...prev,
      [menuId]: false,
    }));
  };

  const isMenuOpen = (menuId: string) => {
    return expandedMenus[menuId] ?? false;
  };

  return {
    collapsed,
    expandedMenus,

    toggleSidebar,
    toggleMenu,
    openMenu,
    closeMenu,
    isMenuOpen,
  };
}
