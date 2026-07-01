"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BrandLogo } from "@/components/layout/brand-logo";
import { AppleSignInButton } from "@/components/auth/apple-sign-in-button";
import { useLocale } from "@/components/providers/locale-provider";
import { DEMO_LOGIN, signInAsDemo } from "@/services/auth-service";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(1, "Password is required"),
});

type FormData = z.infer<typeof schema>;

export default function LoginPageClient() {
  const { t } = useLocale();
  const searchParams = useSearchParams();
  const { register, handleSubmit } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      email: searchParams.get("email") ?? DEMO_LOGIN.email,
      password: searchParams.get("password") ?? DEMO_LOGIN.password,
    },
  });

  useEffect(() => {
    if (searchParams.get("demo") === "1") {
      signInAsDemo("/home");
    }
  }, [searchParams]);

  const onSubmit = () => {
    signInAsDemo("/home");
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <Card className="w-full max-w-md bg-card/90 backdrop-blur-md border-border/70 shadow-lg">
        <CardHeader className="text-center">
          <BrandLogo href="/" size="lg" className="block w-fit mx-auto mb-2" />
          <CardTitle>Welcome back</CardTitle>
          <CardDescription>Let&apos;s make the next few minutes lighter.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button
            type="button"
            variant="outline"
            className="w-full mb-4 border-primary/40 bg-primary/5 hover:bg-primary/10"
            onClick={() => signInAsDemo("/home")}
          >
            Continue as demo guest
          </Button>
          <p className="text-xs text-center text-muted-foreground mb-4">
            No account needed — explore the full site instantly.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" {...register("email")} />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <Label htmlFor="password">Password</Label>
                <Link href="/forgot-password" className="text-xs text-primary hover:underline">Forgot?</Link>
              </div>
              <Input id="password" type="password" {...register("password")} />
            </div>
            <Button type="submit" className="w-full">Sign in</Button>
          </form>

          <div className="mt-6 space-y-3">
            <div className="relative">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-border" /></div>
              <div className="relative flex justify-center text-xs"><span className="bg-card px-2 text-muted-foreground">or continue with</span></div>
            </div>
            <AppleSignInButton label={t.apple.signIn} next="/home" />
            <Button variant="outline" disabled className="w-full opacity-50">Google (coming soon)</Button>
          </div>

          <p className="text-center text-sm text-muted-foreground mt-6">
            New to WAY?{" "}
            <Link href="/signup" className="text-primary hover:underline">Create account</Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
