
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
    FieldError,
    get,
    useFormContext,
    type FieldPath,
} from "react-hook-form";
import { CheckoutFormValues } from "../schemas/checkoutSchema";


type FormFieldProps = {
    name: FieldPath<CheckoutFormValues>;
    label: string;
    type?: string;
    placeholder?: string;
    autoComplete?: string;
    inputMode?: "text" | "numeric" | "email" | "tel";
};

export default function FormField({
    name,
    label,
    type = "text",
    placeholder,
    autoComplete,
    inputMode,
}: FormFieldProps) {
    const {
        register,
        formState: { errors },
    } = useFormContext<CheckoutFormValues>();

    const error = get(errors, name) as FieldError | undefined;

    const errorMessage = error?.message;

    const id = name.replaceAll(".", "-");

    return (
        <div className="space-y-2">
            <Label htmlFor={id}>{label}</Label>

            <Input
                id={id}
                type={type}
                placeholder={placeholder}
                autoComplete={autoComplete}
                inputMode={inputMode}
                aria-invalid={!!errorMessage}
                aria-describedby={errorMessage ? `${id}-error` : undefined}
                {...register(name)}
            />

            {errorMessage && (
                <p
                    id={`${id}-error`}
                    role="alert"
                    className="text-sm text-destructive"
                >
                    {errorMessage}
                </p>
            )}
        </div>
    );
}
