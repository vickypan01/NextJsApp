import { z } from "zod";

export const tabFormSchema = z.object({
  uploadDocuments: z.object({
    panCard: z.instanceof(File, {
      message: "PAN Card is required",
    }),

    aadhaarCard: z.instanceof(File, {
      message: "Aadhaar Card is required",
    }),
  }),

  personalDetails: z.object({
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),
    email: z.string().email("Enter a valid email"),
    phone: z.string().min(10, "Phone number is required"),
    address: z.string().min(1, "Address is required"),
    gender: z.string().min(1, "Gender is required"),
  }),

  financialInformation: z.object({
    panNumber: z.string().min(1, "PAN Number is required"),

    bankName: z.string().min(1, "Bank Name is required"),

    accountNumber: z.string().min(1, "Account Number is required"),

    ifscCode: z.string().min(1, "IFSC Code is required"),

    annualIncome: z.string().min(1, "Annual Income is required"),
  }),

  termsAndConditions: z.boolean().refine((value) => value === true, {
    message: "You must accept the Terms and Conditions",
  }),
});

export type TabFormData = z.infer<typeof tabFormSchema>;
