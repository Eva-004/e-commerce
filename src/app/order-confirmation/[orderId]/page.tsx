type OrderConfirmationPageProps = {
  params: Promise<{
    orderId: string;
  }>;
};

export default async function OrderConfirmationPage({
  params,
}: OrderConfirmationPageProps) {
  const { orderId } = await params;

  return (
    <main className="mx-auto max-w-2xl px-4 py-20 text-center">
      <h1 className="text-3xl font-bold">
        Order Submitted!
      </h1>

      <p className="mt-4 text-muted-foreground">
        Your mock order has been submitted successfully.
      </p>

      <p className="mt-6 font-semibold">
        Order Number: #{orderId}
      </p>
    </main>
  );
}