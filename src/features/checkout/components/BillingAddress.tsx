
import { useWatch, useFormContext, Controller } from "react-hook-form";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

import FormField from "./FormField";
import { CheckoutFormValues } from "../schemas/checkoutSchema";

export default function BillingAddress() {
    const { control } = useFormContext<CheckoutFormValues>();

    const sameAsShipping = useWatch({
        control,
        name: "billingSameAsShipping",
    });

    return (
        <section className="space-y-4 border-t pt-5">
            <Controller
                name="billingSameAsShipping"
                control={control}
                render={({ field }) => (
                    <div className="flex items-center gap-2">
                        <Checkbox
                            id="billingSameAsShipping"
                            checked={field.value}
                            onCheckedChange={(checked) =>
                                field.onChange(checked === true)
                            }
                            onBlur={field.onBlur}
                            ref={field.ref}
                        />

                        <Label htmlFor="billingSameAsShipping">
                            Billing address same as shipping
                        </Label>
                    </div>
                )}
            />

            {!sameAsShipping && (
                <div className="space-y-4">
                    <h2 className="text-xl font-semibold">
                        Billing Address
                    </h2>

                    <FormField
                        name="billingAddress.fullName"
                        label="Full Name"
                        autoComplete="name"
                    />

                    <FormField
                        name="billingAddress.addressLine1"
                        label="Address Line 1"
                        autoComplete="address-line1"
                    />

                    <FormField
                        name="billingAddress.addressLine2"
                        label="Address Line 2 (Optional)"
                        autoComplete="address-line2"
                    />

                    <FormField
                        name="billingAddress.city"
                        label="City"
                        autoComplete="address-level2"
                    />

                    <FormField
                        name="billingAddress.postalCode"
                        label="Postal Code"
                        autoComplete="postal-code"
                        inputMode="numeric"
                    />

                    <FormField
                        name="billingAddress.country"
                        label="Country"
                        autoComplete="country-name"
                    />
                </div>
            )}
        </section>
    );
}
