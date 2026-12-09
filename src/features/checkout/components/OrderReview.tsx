
import { useWatch, useFormContext } from "react-hook-form";
import { CheckoutFormValues } from "../schemas/checkoutSchema";


type OrderReviewProps = {
  onEditContact: () => void;
  onEditDelivery: () => void;
};

export default function OrderReview({
  onEditContact,
  onEditDelivery,
}: OrderReviewProps) {
  const { control } = useFormContext<CheckoutFormValues>();

  const values = useWatch({ control });

  const billing = values.billingSameAsShipping
    ? null
    : values.billingAddress;

  return (
    <section className="space-y-6">
      <div>
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-lg">
            Contact & Shipping
          </h2>

          <button
            type="button"
            onClick={onEditContact}
            className="text-sm text-primary underline"
          >
            Edit
          </button>
        </div>

        <div className="mt-3 space-y-1 text-sm text-muted-foreground">
          <p>{values.email}</p>
          <p>{values.phone || "No phone number"}</p>
          <p>{values.fullName}</p>
          <p>{values.addressLine1}</p>
          {values.addressLine2 && <p>{values.addressLine2}</p>}
          <p>
            {values.city}, {values.postalCode}
          </p>
          <p>{values.country}</p>
        </div>
      </div>

      <div className="border-t pt-5">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-lg">
            Delivery Method
          </h2>

          <button
            type="button"
            onClick={onEditDelivery}
            className="text-sm text-primary underline"
          >
            Edit
          </button>
        </div>

        <p className="mt-2 text-sm text-muted-foreground">
          {values.deliveryMethod === "standard"
            ? "Standard Delivery"
            : "Express Delivery"}
        </p>
      </div>

      <div className="border-t pt-5">
        <h2 className="font-semibold text-lg">
          Billing Address
        </h2>

        <div className="mt-2 text-sm text-muted-foreground">
          {billing ? (
            <>
              <p>{billing.fullName}</p>
              <p>{billing.addressLine1}</p>
              {billing.addressLine2 && <p>{billing.addressLine2}</p>}
              <p>{billing.city}, {billing.postalCode}</p>
              <p>{billing.country}</p>
            </>
          ) : (
            <p>Same as shipping address</p>
          )}
        </div>
      </div>

      <div className="border-t pt-5">
        <h2 className="font-semibold text-lg">
          Payment
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Mock payment — no real payment will be processed.
        </p>
      </div>
    </section>
  );
}
