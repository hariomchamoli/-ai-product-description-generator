import { Button, Input, Loader, Toast } from "@/components/ui";

export default function ComponentsDemoPage() {
  return (
    <div className="p-8 space-y-6">
      <h1 className="text-3xl font-bold">Component Demo</h1>

      <Button>Click Me</Button>

      <Input label="Product Name" placeholder="Enter product name" />

      <Loader />

      <Toast message="Component Library Working" />
    </div>
  );
}
