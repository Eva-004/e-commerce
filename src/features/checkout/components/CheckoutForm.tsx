
"use client";

import { useState } from "react";

import {
  useForm,
  FormProvider,
  type FieldPath,
} from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";


import ContactShipping from "./ContactShipping";
import BillingAddress from "./BillingAddress";
import DeliveryMethod from "./DeliveryMethod";
import TermsCheckbox from "./TermsCheckbox";
import CheckoutSteps from "./CheckoutSteps";
import OrderReview from "./OrderReview";
import { CheckoutFormValues, checkoutSchema } from "../schemas/checkoutSchema";

const stepFields: FieldPath<CheckoutFormValues>[][] = [
  [
    "email",
    "phone",
    "fullName",
    "addressLine1",
    "addressLine2",
    "city",
    "postalCode",
    "country",
    "billingSameAsShipping",
    "billingAddress.fullName",
    "billingAddress.addressLine1",
    "billingAddress.city",
    "billingAddress.postalCode",
    "billingAddress.country",
  ],
  ["deliveryMethod"],
];

export default function CheckoutForm() {
  const [step, setStep] = useState(1);

  const form = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    mode: "onTouched",
    shouldFocusError: true,
    shouldUnregister: false,

    defaultValues: {
      email: "",
      phone: "",
      fullName: "",
      addressLine1: "",
      addressLine2: "",
      city: "",
      postalCode: "",
      country: "Bangladesh",
      deliveryMethod: "standard",
      billingSameAsShipping: true,
      billingAddress: {
        fullName: "",
        addressLine1: "",
        addressLine2: "",
        city: "",
        postalCode: "",
        country: "",
      },
      acceptTerms: false,
    },
  });

  const onNext = async () => {
    const isValid = await form.trigger(
      stepFields[step - 1],
      { shouldFocus: true }
    );

    if (isValid) {
      setStep((current) => current + 1);
    }
  };

  const onSubmit = (data: CheckoutFormValues) => {
    console.log("Final checkout data:", data);
  };

  return (
    <FormProvider {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        onKeyDown={(event) => {
          if (
            event.key === "Enter" &&
            event.target instanceof HTMLInputElement &&
            step < 3
          ) {
            event.preventDefault();
            void onNext();
          }
        }}
        className="mx-auto max-w-2xl space-y-8 rounded-xl border p-6"
        noValidate
      >
        <div>
          <h1 className="text-2xl font-bold">
            Checkout
          </h1>

          <p className="mt-1 text-sm text-muted-foreground">
            Complete your information to place your order.
          </p>
        </div>

        <CheckoutSteps currentStep={step} />

        {step === 1 && (
          <>
            <ContactShipping />
            <BillingAddress />
          </>
        )}

        {step === 2 && <DeliveryMethod />}

        {step === 3 && (
          <>
            <OrderReview
              onEditContact={() => setStep(1)}
              onEditDelivery={() => setStep(2)}
            />

            <TermsCheckbox />
          </>
        )}

        <div className="flex justify-between gap-3 border-t pt-5">
          <button
            type="button"
            disabled={step === 1}
            onClick={() => setStep((current) => current - 1)}
            className="rounded-md border px-5 py-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Back
          </button>

          {step < 3 ? (
            <button
              type="button"
              onClick={onNext}
              className="rounded-md bg-primary px-5 py-2 text-primary-foreground"
            >
              Next
            </button>
          ) : (
            <button
              type="submit"
              disabled={form.formState.isSubmitting}
              className="rounded-md bg-primary px-5 py-2 text-primary-foreground disabled:opacity-50"
            >
              Pay
            </button>
          )}
        </div>
      </form>
    </FormProvider>
  );
}
