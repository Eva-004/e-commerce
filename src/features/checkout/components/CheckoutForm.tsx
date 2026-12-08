"use client";

import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckoutFormValues, checkoutSchema } from "../schemas/checkoutSchema";
import ContactShipping from "./ContactShipping";
import BillingAddress from "./BillingAddress";
import DeliveryMethod from "./DeliveryMethod";
import TermsCheckbox from "./TermsCheckbox";

const CheckoutForm = () => {
    const form = useForm<CheckoutFormValues>({
        resolver: zodResolver(checkoutSchema),
        mode: "onTouched",
        shouldFocusError: true,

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
    const {
        register,
        handleSubmit,
        formState: { errors } } = form;

    const onSubmit = (data: CheckoutFormValues) => {
        console.log(data);
    };
    return (
        <FormProvider {...form}>
            <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="mx-auto max-w-2xl space-y-8 rounded-xl border p-6"
                noValidate
            >
                <h1 className="text-2xl font-bold">
                    Checkout
                </h1>

                <ContactShipping />

                <BillingAddress />

                <DeliveryMethod />

                <TermsCheckbox />

                <button
                    type="submit"
                    className="w-full rounded-md bg-primary px-4 py-3 text-primary-foreground"
                >
                    Continue
                </button>
            </form>
        </FormProvider>
    );
};

export default CheckoutForm;