"use client";

import React, { useState } from "react";
import Tabs, { TabItem } from "@/common_components/Tabs/tabs";
import UploadDocument from "./uploadDocument";
import UserDetails from "./userDetails";
import TaxInformation from "./taxInformation";
import DetailedSummary from "./detailsSummary";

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
        {activeTab === "overview" && (
          <div>
            <UploadDocument />
          </div>
        )}

        {activeTab === "users" && (
          <div>
            <UserDetails />
          </div>
        )}

        {activeTab === "roles" && (
          <div>
            <TaxInformation />
          </div>
        )}

        {activeTab === "permissions" && (
          <div>
            <DetailedSummary />
          </div>
        )}
      </div>
    </div>
  );
};

export default TabProgressForm;
