
import {
    Controller,
    useFormContext,
} from "react-hook-form";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { CheckoutFormValues } from "../schemas/checkoutSchema";


export default function TermsCheckbox() {
    const {
        control,
        formState: { errors },
    } = useFormContext<CheckoutFormValues>();

    return (
        <div className="space-y-2">
            <Controller
                name="acceptTerms"
                control={control}
                render={({ field }) => (
                    <div className="flex items-center gap-2">
                        <Checkbox
                            id="acceptTerms"
                            checked={field.value}
                            onCheckedChange={(checked) =>
                                field.onChange(checked === true)
                            }
                            onBlur={field.onBlur}
                            ref={field.ref}
                            aria-invalid={!!errors.acceptTerms}
                            aria-describedby={
                                errors.acceptTerms
                                    ? "acceptTerms-error"
                                    : undefined
                            }
                        />

                        <Label htmlFor="acceptTerms">
                            I accept the terms and conditions
                        </Label>
                    </div>
                )}
            />

            {errors.acceptTerms && (
                <p
                    id="acceptTerms-error"
                    role="alert"
                    className="text-sm text-destructive"
                >
                    {errors.acceptTerms.message}
                </p>
            )}
        </div>
    );
}
