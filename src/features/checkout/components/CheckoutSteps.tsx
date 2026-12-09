
type CheckoutStepsProps = {
  currentStep: number;
};

const steps = [
  "Contact & Shipping",
  "Delivery",
  "Review & Payment",
];

export default function CheckoutSteps({
  currentStep,
}: CheckoutStepsProps) {
  return (
    <ol className="grid grid-cols-3 gap-3">
      {steps.map((step, index) => {
        const stepNumber = index + 1;
        const active = currentStep === stepNumber;
        const completed = currentStep > stepNumber;

        return (
          <li
            key={step}
            aria-current={active ? "step" : undefined}
            className="space-y-2"
          >
            <div
              className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold ${
                active || completed
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {completed ? "✓" : stepNumber}
            </div>

            <p
              className={`text-xs sm:text-sm ${
                active ? "font-semibold" : "text-muted-foreground"
              }`}
            >
              {step}
            </p>
          </li>
        );
      })}
    </ol>
  );
}
