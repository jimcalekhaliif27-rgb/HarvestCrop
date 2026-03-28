import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  DEMO_ADMIN_EMAIL,
  DEMO_ADMIN_PASSWORD,
  DEMO_FARMER_EMAIL,
  DEMO_FARMER_PASSWORD,
} from "@/lib/authStorage";
import { Leaf } from "lucide-react";

export default function Login() {
  const { login, user, loading } = useAuth();
  const { t, isEthiopicScript } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string })?.from || "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!loading && user) {
    return (
      <Navigate
        to={user.role === "admin" ? "/admin" : from}
        replace
      />
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    const result = await login(email, password);
    setSubmitting(false);
    if (!result.ok) {
      setError(t("auth.invalidCredentials"));
      return;
    }
    if (result.role === "admin") {
      navigate("/admin", { replace: true });
    } else {
      navigate(from === "/admin" || from.startsWith("/admin") ? "/" : from, {
        replace: true,
      });
    }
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
          <p
            className={cn(
              "max-w-md text-sm text-muted-foreground",
              isEthiopicScript && "font-ethiopic",
            )}
          >
            {t("app.tagline")}
          </p>
        </div>

        <Card className="w-full max-w-md rounded-[1.5rem] border-border/60 bg-card card-shadow-lg">
          <CardHeader className="space-y-1 pb-4">
            <CardTitle
              className={cn("text-xl", isEthiopicScript && "font-ethiopic")}
            >
              {t("auth.loginTitle")}
            </CardTitle>
            <CardDescription className={cn(isEthiopicScript && "font-ethiopic")}>
              {t("auth.noAccount")}{" "}
              <Link to="/signup" className="font-semibold text-primary underline-offset-4 hover:underline">
                {t("auth.signup")}
              </Link>
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-3 rounded-2xl border border-border/60 bg-muted/40 p-4">
              <p
                className={cn(
                  "text-xs leading-relaxed text-muted-foreground",
                  isEthiopicScript && "font-ethiopic",
                )}
              >
                {t("auth.demoIntro")}
              </p>
              <div className="flex flex-col gap-2 sm:flex-row">
                <Button
                  type="button"
                  variant="secondary"
                  className="flex-1 rounded-xl text-sm font-semibold"
                  onClick={() => {
                    setEmail(DEMO_FARMER_EMAIL);
                    setPassword(DEMO_FARMER_PASSWORD);
                    setError(null);
                  }}
                >
                  {t("auth.demoFillFarmer")}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1 rounded-xl text-sm font-semibold"
                  onClick={() => {
                    setEmail(DEMO_ADMIN_EMAIL);
                    setPassword(DEMO_ADMIN_PASSWORD);
                    setError(null);
                  }}
                >
                  {t("auth.demoFillAdmin")}
                </Button>
              </div>
              <p className="text-[11px] leading-relaxed text-muted-foreground">
                {t("auth.demoFarmerHelp")}
              </p>
              <p className="text-[11px] leading-relaxed text-muted-foreground">
                {t("auth.demoAdminHelp")}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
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
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-12 rounded-xl"
                  required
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
                {submitting ? "…" : t("auth.login")}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
