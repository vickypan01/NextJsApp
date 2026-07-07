import {
  FaHome,
  FaUsers,
  FaPuzzlePiece,
  FaLayerGroup,
  FaCog,
  FaChartBar,
  FaTable,
  FaWpforms,
  FaBell,
  FaChartPie,
} from "react-icons/fa";

import { IconType } from "react-icons";

export interface SidebarMenuItem {
  id: number;
  title: string;
  icon: IconType;
  path?: string;
  children?: SidebarMenuItem[];
}

export const sidebarMenu: SidebarMenuItem[] = [
  {
    id: 1,
    title: "Dashboard",
    icon: FaHome,
    path: "/dashboard",
  },

  {
    id: 2,
    title: "User Management",
    icon: FaUsers,
    path: "/users",
  },

  {
    id: 3,
    title: "Component Library",
    icon: FaPuzzlePiece,
    children: [
      {
        id: 31,
        title: "Buttons",
        icon: FaLayerGroup,
        path: "/components/buttons",
      },
      {
        id: 32,
        title: "Inputs",
        icon: FaLayerGroup,
        path: "/components/inputs",
      },
      {
        id: 33,
        title: "Cards",
        icon: FaLayerGroup,
        path: "/components/cards",
      },
      {
        id: 34,
        title: "Modal",
        icon: FaLayerGroup,
        path: "/components/modal",
      },
      {
        id: 35,
        title: "Table",
        icon: FaTable,
        path: "/components/table",
      },
    ],
  },

  {
    id: 4,
    title: "Forms",
    icon: FaWpforms,
    children: [
      {
        id: 41,
        title: "React Hook Form",
        icon: FaLayerGroup,
        path: "/forms/react-hook-form",
      },
      {
        id: 42,
        title: "Formik",
        icon: FaLayerGroup,
        path: "/forms/formik",
      },
    ],
  },

  {
    id: 5,
    title: "Charts",
    icon: FaChartPie,
    path: "/charts",
  },

  {
    id: 6,
    title: "Notifications",
    icon: FaBell,
    path: "/notifications",
  },

  {
    id: 7,
    title: "Analytics",
    icon: FaChartBar,
    path: "/analytics",
  },

  {
    id: 8,
    title: "Settings",
    icon: FaCog,
    children: [
      {
        id: 81,
        title: "Profile",
        icon: FaLayerGroup,
        path: "/settings/profile",
      },
      {
        id: 82,
        title: "Security",
        icon: FaLayerGroup,
        path: "/settings/security",
      },
      {
        id: 83,
        title: "Theme",
        icon: FaLayerGroup,
        path: "/settings/theme",
      },
    ],
  },
];
