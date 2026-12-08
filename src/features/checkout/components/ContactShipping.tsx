
import FormField from "./FormField";

export default function ContactShipping() {
  return (
    <section className="space-y-5">
      <div>
        <h2 className="text-xl font-semibold">
          Contact Information
        </h2>
        <p className="text-sm text-muted-foreground">
          Enter your contact details.
        </p>
      </div>

      <FormField
        name="email"
        label="Email Address"
        type="email"
        placeholder="eva@example.com"
        autoComplete="email"
      />

      <FormField
        name="phone"
        label="Phone Number"
        type="tel"
        placeholder="01712345678"
        autoComplete="tel"
        inputMode="tel"
      />

      <div className="border-t pt-5">
        <h2 className="text-xl font-semibold">
          Shipping Address
        </h2>
      </div>

      <FormField
        name="fullName"
        label="Full Name"
        placeholder="Enter your full name"
        autoComplete="name"
      />

      <FormField
        name="addressLine1"
        label="Address Line 1"
        placeholder="House, street, area"
        autoComplete="address-line1"
      />

      <FormField
        name="addressLine2"
        label="Address Line 2 (Optional)"
        placeholder="Apartment, floor, etc."
        autoComplete="address-line2"
      />

      <FormField
        name="city"
        label="City"
        placeholder="Enter your city"
        autoComplete="address-level2"
      />

      <FormField
        name="postalCode"
        label="Postal Code"
        placeholder="3100"
        autoComplete="postal-code"
        inputMode="numeric"
      />

      <FormField
        name="country"
        label="Country"
        placeholder="Enter your country"
        autoComplete="country-name"
      />
    </section>
  );
}
