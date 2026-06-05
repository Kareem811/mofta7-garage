import { Suspense } from "react";
import { RegisterForm } from "@/components/AuthForms";

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="container-page py-20 text-center text-content-muted">...</div>}>
      <RegisterForm />
    </Suspense>
  );
}
