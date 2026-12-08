
import {
  Controller,
  useFormContext,
} from "react-hook-form";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Label } from "@/components/ui/label";
import { CheckoutFormValues } from "../schemas/checkoutSchema";


export default function DeliveryMethod() {
  const {
    control,
    formState: { errors },
  } = useFormContext<CheckoutFormValues>();

  return (
    <section className="space-y-3">
      <h2 className="text-xl font-semibold">
        Delivery Method
      </h2>

      <Label htmlFor="deliveryMethod">
        Choose Delivery Method
      </Label>

      <Controller
        name="deliveryMethod"
        control={control}
        render={({ field }) => (
          <Select
            value={field.value}
            onValueChange={field.onChange}
          >
            <SelectTrigger
              id="deliveryMethod"
              ref={field.ref}
              onBlur={field.onBlur}
              aria-invalid={!!errors.deliveryMethod}
              aria-describedby={
                errors.deliveryMethod
                  ? "deliveryMethod-error"
                  : undefined
              }
            >
              <SelectValue placeholder="Select delivery method" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="standard">
                Standard Delivery
              </SelectItem>

              <SelectItem value="express">
                Express Delivery
              </SelectItem>
            </SelectContent>
          </Select>
        )}
      />

      {errors.deliveryMethod && (
        <p
          id="deliveryMethod-error"
          role="alert"
          className="text-sm text-destructive"
        >
          {errors.deliveryMethod.message}
        </p>
      )}
    </section>
  );
}
