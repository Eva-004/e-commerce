
"use client";

import { Button } from "@/components/ui/button";

interface VariantSelectorProps {
  selected: string;
  onSelect: (variant: string) => void;
}

const variants = ["Standard", "Premium"];

export default function VariantSelector({selected, onSelect}: VariantSelectorProps) {
  return (
    <div>
      <h3 className="mb-3 font-medium">Select Variant</h3>

      <div className="flex gap-3">
        {variants.map((variant) => (
          <Button
            key={variant}
            variant={selected === variant ? "default" : "outline"}
            onClick={() => onSelect(variant)}
          >
            {variant}
          </Button>
        ))}
      </div>
    </div>
  );
}
