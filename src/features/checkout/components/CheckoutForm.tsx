
"use client";

import { useRef, useState } from "react";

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
import { useRouter } from "next/navigation";
import { useCart } from "@/hooks/use-cart";
import { useCheckout } from "../api/use-checkout";
import { useQueryClient } from "@tanstack/react-query";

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
    const router = useRouter();
    const queryClient = useQueryClient();
    const { data: cart } = useCart();
    const checkoutMutation = useCheckout();
    const [step, setStep] = useState(1);
    const isSubmittingRef = useRef(false);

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

    const onSubmit = async (data: CheckoutFormValues) => {
        if (
            isSubmittingRef.current ||
            !cart ||
            !cart.products.length
        ) {
            return;
        }

        isSubmittingRef.current = true;

        try {
            const result = await checkoutMutation.mutateAsync({
                userId: cart.userId,
                products: cart.products.map((product) => ({
                    id: product.id,
                    quantity: product.quantity,
                })),
            });

            queryClient.setQueryData(["cart", 1], null);

            form.reset();

            router.replace(`/order-confirmation/${result.id}`);
        } catch (error) {
            console.error("Checkout failed:", error);
        } finally {
            isSubmittingRef.current = false;
        }
    };
    const handleFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        void form.handleSubmit(onSubmit)(event);
    };
    return (
        <FormProvider {...form}>
            <form
                onSubmit={handleFormSubmit}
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
                {checkoutMutation.isError && (
                    <p role="alert" className="text-sm text-red-500">
                        Checkout failed. Please try again.
                    </p>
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
                            disabled={
                                form.formState.isSubmitting ||
                                checkoutMutation.isPending
                            }
                            className="rounded-md bg-primary px-5 py-2 text-primary-foreground disabled:opacity-50"
                        >
                            {checkoutMutation.isPending
                                ? "Placing order..."
                                : "Pay"}
                        </button>
                    )}
                </div>
            </form>
        </FormProvider>
    );
}
