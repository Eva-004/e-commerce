
import { z } from "zod";

export const checkoutSchema = z.object({
  email: z.string().trim().min(1, "Email address is required").email("Enter a valid email address"),

  phone: z.string().trim().max(20, "Phone number is too long").optional(),

  fullName: z.string().trim().min(2, "Name must be at least 2 characters").max(60, "Name cannot exceed 60 characters"),

  addressLine1: z.string().trim().min(1, "Address is required").max(120, "Address is too long"),

  addressLine2: z.string().trim().max(120, "Address is too long").optional(),

  city: z.string().trim().min(1, "City is required"),

  postalCode: z.string().trim().regex(/^\d{4,10}$/, "Enter a valid postal code"),

  country: z.string().trim().min(1, "Please select a country"),

  deliveryMethod: z.enum(["standard", "express"], {
    error: "Please select a delivery method",
  }),

  billingSameAsShipping: z.boolean(),

  billingAddress: z.object({
    fullName: z.string().trim(),
    addressLine1: z.string().trim(),
    addressLine2: z.string().trim(),
    city: z.string().trim(),
    postalCode: z.string().trim(),
    country: z.string().trim(),
  }),

  acceptTerms: z.boolean().refine(
    (value) => value === true,
    "You must accept the terms and conditions"
  ),
}).superRefine((data, context) => {
  if (!data.billingSameAsShipping) {
    const billing = data.billingAddress;

    const requiredFields = [
      ["fullName", "Billing name is required"],
      ["addressLine1", "Billing address is required"],
      ["city", "Billing city is required"],
      ["postalCode", "Billing postal code is required"],
      ["country", "Billing country is required"],
    ] as const;

    requiredFields.forEach(([field, message]) => {
      if (!billing[field]) {
        context.addIssue({
          code: "custom",
          path: ["billingAddress", field],
          message,
        });
      }
    });

    if (billing.postalCode && !/^\d{4,10}$/.test(billing.postalCode)) {
      context.addIssue({
        code: "custom",
        path: ["billingAddress", "postalCode"],
        message: "Enter a valid billing postal code",
      });
    }
  }
});

export type CheckoutFormValues = z.infer<typeof checkoutSchema>;
