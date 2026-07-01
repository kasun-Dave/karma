import { Suspense } from "react";
import LoginPageClient from "./login-client";

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center p-6 text-muted-foreground">Loading…</div>}>
      <LoginPageClient />
    </Suspense>
  );
}
