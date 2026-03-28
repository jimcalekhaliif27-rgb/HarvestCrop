import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Leaf } from "lucide-react";

export default function Signup() {
  const { signup, user, loading } = useAuth();
  const navigate = useNavigate();
  const { t, isEthiopicScript } = useLanguage();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!loading && user) {
    return <Navigate to={user.role === "admin" ? "/admin" : "/"} replace />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    const result = await signup(email, password, name);
    setSubmitting(false);
    if (!result.ok) {
      if (result.error === "email_taken") {
        setError(t("auth.emailTaken"));
      } else {
        setError(t("auth.invalidForm"));
      }
      return;
    }
    navigate("/login", { replace: true });
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <div className="flex flex-1 flex-col items-center justify-center px-4 py-12 sm:px-6 lg:py-16">
        <div className="mb-8 flex flex-col items-center gap-2 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-md">
            <Leaf className="h-8 w-8" />
          </div>
          <h1
            className={cn(
              "text-2xl font-bold tracking-tight text-primary sm:text-3xl",
              isEthiopicScript && "font-ethiopic",
            )}
          >
            {t("app.name")}
          </h1>
        </div>

        <Card className="w-full max-w-md rounded-[1.5rem] border-border/60 bg-card card-shadow-lg">
          <CardHeader className="space-y-1 pb-4">
            <CardTitle
              className={cn("text-xl", isEthiopicScript && "font-ethiopic")}
            >
              {t("auth.signupTitle")}
            </CardTitle>
            <CardDescription className={cn(isEthiopicScript && "font-ethiopic")}>
              {t("auth.hasAccount")}{" "}
              <Link to="/login" className="font-semibold text-primary underline-offset-4 hover:underline">
                {t("auth.login")}
              </Link>
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">{t("auth.name")}</Label>
                <Input
                  id="name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-12 rounded-xl"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">{t("auth.email")}</Label>
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12 rounded-xl"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">{t("auth.password")}</Label>
                <Input
                  id="password"
                  type="password"
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-12 rounded-xl"
                  required
                  minLength={4}
                />
              </div>
              {error && (
                <p className="text-sm text-destructive" role="alert">
                  {error}
                </p>
              )}
              <Button
                type="submit"
                className="h-12 w-full rounded-xl text-base font-semibold"
                disabled={submitting}
              >
                {submitting ? "…" : t("auth.signup")}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
