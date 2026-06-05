import { Suspense } from "react";
import { LoginForm } from "@/components/AuthForms";

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="container-page py-20 text-center text-content-muted">...</div>}>
      <LoginForm />
    </Suspense>
  );
}
