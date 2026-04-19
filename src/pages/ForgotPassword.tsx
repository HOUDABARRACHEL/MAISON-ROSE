import { useState, FormEvent } from "react";
import { Link } from "react-router-dom";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";

const schema = z.object({
  email: z.string().trim().email("Please enter a valid email").max(255),
});

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const parsed = schema.safeParse({ email });
    if (!parsed.success) {
      setError(parsed.error.issues[0].message);
      return;
    }

    setSubmitting(true);
    // Reset link MUST point to /reset-password so we can call updateUser there.
    const { error: err } = await supabase.auth.resetPasswordForEmail(parsed.data.email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    setSubmitting(false);

    // Always show success to avoid user-enumeration leaks.
    if (err) console.error(err);
    setSent(true);
  };

  return (
    <main className="min-h-screen bg-background">
      <div className="container-page flex min-h-screen items-center justify-center py-16">
        <div className="w-full max-w-md">
          <Link to="/" className="mb-8 block text-center font-display text-2xl tracking-tight">
            Maison<span className="text-accent-foreground/70"> Rosé</span>
          </Link>

          <div className="rounded-2xl border border-border/60 bg-card p-8 shadow-sm">
            <h1 className="font-display text-2xl">Reset your password</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Enter your email and we'll send you a link to set a new password.
            </p>

            {sent ? (
              <div className="mt-6 space-y-4">
                <div className="rounded-md border border-border bg-secondary/50 px-3 py-3 text-sm">
                  If an account exists for <span className="font-medium">{email}</span>, a reset
                  link is on its way. Check your inbox (and spam folder).
                </div>
                <Button asChild className="w-full" variant="secondary">
                  <Link to="/login">Back to sign in</Link>
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                <div className="space-y-1.5">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={!!error}
                    disabled={submitting}
                  />
                  {error && <p className="text-xs text-destructive">{error}</p>}
                </div>

                <Button type="submit" className="w-full" disabled={submitting}>
                  {submitting ? "Sending…" : "Send reset link"}
                </Button>

                <p className="text-center text-sm text-muted-foreground">
                  Remembered it?{" "}
                  <Link to="/login" className="font-medium text-foreground underline-offset-4 hover:underline">
                    Back to sign in
                  </Link>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default ForgotPassword;
