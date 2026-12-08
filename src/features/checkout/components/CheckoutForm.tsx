"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckoutFormValues, checkoutSchema } from "../schemas/checkoutSchema";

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
        <form onSubmit={handleSubmit(onSubmit)}>
            <div>
                <label htmlFor="email">Email Address</label>

                <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="Enter your email"
                    aria-invalid={!!errors.email}
                    aria-describedby="email-error"
                    {...register("email")}
                />

                {errors.email && (
                    <p id="email-error" role="alert">
                        {errors.email.message}
                    </p>
                )}
            </div>

            <button type="submit">Validate Email</button>
        </form>
    );
};

export default CheckoutForm;