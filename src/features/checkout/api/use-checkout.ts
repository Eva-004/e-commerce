import { useMutation } from "@tanstack/react-query";
import { submitCheckout } from "./checkout-api";

export function useCheckout() {
  return useMutation({
    mutationFn: submitCheckout,
  });
}