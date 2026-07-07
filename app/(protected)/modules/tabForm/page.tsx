"use client";

import React, { useState } from "react";
import Tabs, { TabItem } from "@/common_components/Tabs/tabs";

const tabs: TabItem[] = [
  {
    id: "overview",
    label: "Upload Documents",
  },
  {
    id: "users",
    label: "Personal Details",
  },
  {
    id: "roles",
    label: "Financial Information",
  },
  {
    id: "permissions",
    label: "Review & Submit",
  },
];

const TabProgressForm = () => {
  const [activeTab, setActiveTab] = useState("overview");
  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">Tab Form Example</h2>
      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

      <div className="mt-8 rounded-lg border p-6">
        {activeTab === "overview" && <h2>Upload Documents</h2>}

        {activeTab === "users" && <h2>Personal Details</h2>}

        {activeTab === "roles" && <h2>Financial Information</h2>}

        {activeTab === "permissions" && <h2>Permissions Content</h2>}
      </div>
    </div>
  );
};

export default TabProgressForm;
