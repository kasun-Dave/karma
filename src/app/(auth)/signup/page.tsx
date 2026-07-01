"use client";

import Link from "next/link";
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

const schema = z.object({
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  consent: z.boolean().refine((v) => v, "You must accept the privacy terms"),
  analytics: z.boolean().optional(),
});

type FormData = z.infer<typeof schema>;

export default function SignUpPage() {
  const { t } = useLocale();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = () => {
    window.location.href = "/onboarding";
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <Card className="w-full max-w-md bg-card/90 backdrop-blur-md border-border/70 shadow-lg">
        <CardHeader className="text-center">
          <BrandLogo href="/" size="lg" className="block w-fit mx-auto mb-2" />
          <CardTitle>Create your account</CardTitle>
          <CardDescription>You are in control of what you share.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="you@example.com" {...register("email")} />
              {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" {...register("password")} />
              {errors.password && <p className="text-xs text-destructive">{errors.password.message}</p>}
            </div>

            <div className="space-y-3 rounded-xl bg-muted/50 p-4 text-sm">
              <label className="flex items-start gap-3 cursor-pointer">
                <input type="checkbox" className="mt-1 accent-primary" {...register("consent")} />
                <span className="text-muted-foreground">
                  I understand my data is private by default, I can export or delete it anytime,
                  and AI reflections are not diagnosis or therapy.
                </span>
              </label>
              {errors.consent && <p className="text-xs text-destructive">{errors.consent.message}</p>}

              <label className="flex items-start gap-3 cursor-pointer">
                <input type="checkbox" className="mt-1 accent-primary" {...register("analytics")} />
                <span className="text-muted-foreground">
                  Optional: Allow anonymized data to help improve WAY.
                </span>
              </label>
            </div>

            <Button type="submit" className="w-full">Continue</Button>
          </form>

          <div className="mt-6 space-y-3">
            <div className="relative">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-border" /></div>
              <div className="relative flex justify-center text-xs"><span className="bg-card px-2 text-muted-foreground">or continue with</span></div>
            </div>
            <AppleSignInButton label={t.apple.signIn} next="/onboarding" className="mb-3" />
            <div className="grid grid-cols-1 gap-3">
              <Button variant="outline" disabled className="opacity-50">Google (coming soon)</Button>
            </div>
          </div>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Already have an account?{" "}
            <Link href="/login" className="text-primary hover:underline">Sign in</Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
