"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Tabs, { TabItem } from "@/common_components/Tabs/tabs";

import UploadDocument from "./uploadDocument";
import UserDetails from "./userDetails";
import TaxInformation from "./taxInformation";
import DetailedSummary from "./detailsSummary";

import { tabFormSchema, type TabFormData } from "./tabFormSchema";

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

  const {
    control,
    trigger,
    register,
    handleSubmit,
    watch,
    setValue, // IMPORTANT
    formState: { errors },
  } = useForm<TabFormData>({
    resolver: zodResolver(tabFormSchema),

    mode: "onTouched",

    defaultValues: {
      uploadDocuments: {
        panCard: undefined,
        aadhaarCard: undefined,
      },

      personalDetails: {
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        address: "",
        gender: "",
      },

      financialInformation: {
        panNumber: "",
        bankName: "",
        accountNumber: "",
        ifscCode: "",
        annualIncome: "",
      },

      termsAndConditions: false,
    },
  });

  const handleTabChange = async (nextTab: string) => {
    if (activeTab === "overview") {
      const valid = await trigger([
        "uploadDocuments.panCard",
        "uploadDocuments.aadhaarCard",
      ]);

      if (!valid) {
        return;
      }
    }

    if (activeTab === "users") {
      const valid = await trigger([
        "personalDetails.firstName",
        "personalDetails.lastName",
        "personalDetails.email",
        "personalDetails.phone",
        "personalDetails.address",
        "personalDetails.gender",
      ]);

      if (!valid) {
        return;
      }
    }

    if (activeTab === "roles") {
      const valid = await trigger([
        "financialInformation.panNumber",
        "financialInformation.bankName",
        "financialInformation.accountNumber",
        "financialInformation.ifscCode",
        "financialInformation.annualIncome",
      ]);

      if (!valid) {
        return;
      }
    }

    setActiveTab(nextTab);
  };

  const onSubmit = (data: TabFormData) => {
    console.log("FINAL FORM DATA:", data);

    alert("Form submitted successfully!");
  };

  const onInvalid = () => {
    console.log("FORM VALIDATION ERRORS:", errors);

    setActiveTab("permissions");
  };

  const formData = watch();

  const handleFinalSubmit = () => {
    handleSubmit(onSubmit, onInvalid)();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit, onInvalid)} className="p-8">
      <h2 className="text-2xl font-bold mb-4">Tab Form Example</h2>

      <Tabs tabs={tabs} activeTab={activeTab} onChange={handleTabChange} />

      <div className="mt-8 rounded-lg border p-6">
        {activeTab === "overview" && (
          <UploadDocument
            control={control}
            errors={errors}
            onNext={() => handleTabChange("users")}
          />
        )}

        {activeTab === "users" && (
          <UserDetails
            register={register}
            errors={errors}
            onNext={() => handleTabChange("roles")}
          />
        )}

        {activeTab === "roles" && (
          <TaxInformation
            register={register}
            errors={errors}
            onNext={() => handleTabChange("permissions")}
          />
        )}

        {activeTab === "permissions" && (
          <DetailedSummary
            data={formData}
            errors={errors}
            setValue={setValue}
            onSubmit={handleFinalSubmit}
          />
        )}
      </div>
    </form>
  );
};

export default TabProgressForm;
