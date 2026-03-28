import { useEffect, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getRegisteredUserCount } from "@/lib/authStorage";
import { getDiagnoses } from "@/lib/db";
import { cn } from "@/lib/utils";
import { LayoutDashboard, Leaf, LogOut, Users, Microscope } from "lucide-react";

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { t, isEthiopicScript } = useLanguage();
  const [stats, setStats] = useState({ users: 0, diagnoses: 0 });

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  useEffect(() => {
    setStats({ users: getRegisteredUserCount(), diagnoses: 0 });
    getDiagnoses().then((rows) => {
      setStats((s) => ({ ...s, diagnoses: rows.length }));
    });
  }, []);

  if (!user || user.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b border-border/50 bg-background/95 backdrop-blur-md">
        <div className="app-shell-inner flex min-h-[3.5rem] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
              <Leaf className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                {t("app.name")}
              </p>
              <h1
                className={cn(
                  "text-lg font-bold text-foreground",
                  isEthiopicScript && "font-ethiopic",
                )}
              >
                {t("admin.title")}
              </h1>
            </div>
          </div>
          <Button
            variant="outline"
            className="gap-2 rounded-xl border-border/60"
            onClick={handleLogout}
          >
            <LogOut className="h-4 w-4" />
            <span className={cn(
              "hidden sm:inline",
              isEthiopicScript && "font-ethiopic",
            )}>
              {t("auth.logout")}
            </span>
          </Button>
        </div>
      </header>

      <main className="app-container space-y-8 py-8 md:py-10">
        <div>
          <h2
            className={cn(
              "text-2xl font-bold tracking-tight text-foreground md:text-3xl",
              isEthiopicScript && "font-ethiopic",
            )}
          >
            {t("admin.welcome").replace("{name}", user.name)}
          </h2>
          <p
            className={cn(
              "mt-2 text-muted-foreground md:text-lg",
              isEthiopicScript && "font-ethiopic",
            )}
          >
            {t("admin.subtitle")}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Card className="rounded-[1.5rem] border-border/60 bg-card card-shadow">
            <CardHeader className="pb-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <Users className="h-5 w-5 text-primary" />
              </div>
              <CardTitle
                className={cn("text-base font-semibold", isEthiopicScript && "font-ethiopic")}
              >
                {t("admin.statUsers")}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-foreground">{stats.users}</p>
            </CardContent>
          </Card>

          <Card className="rounded-[1.5rem] border-border/60 bg-card card-shadow">
            <CardHeader className="pb-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <Microscope className="h-5 w-5 text-primary" />
              </div>
              <CardTitle
                className={cn("text-base font-semibold", isEthiopicScript && "font-ethiopic")}
              >
                {t("admin.statDiagnoses")}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-foreground">{stats.diagnoses}</p>
            </CardContent>
          </Card>

          <Card className="rounded-[1.5rem] border-border/60 bg-card card-shadow sm:col-span-2 lg:col-span-1">
            <CardHeader className="pb-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <LayoutDashboard className="h-5 w-5 text-primary" />
              </div>
              <CardTitle
                className={cn("text-base font-semibold", isEthiopicScript && "font-ethiopic")}
              >
                {t("admin.statAdvisory")}
              </CardTitle>
              <CardDescription className={cn(isEthiopicScript && "font-ethiopic")}>
                {t("admin.openAdvisory")}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="secondary" className="w-full rounded-xl">
                <Link to="/dashboard">{t("nav.dashboard")}</Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        <p
          className={cn(
            "text-center text-xs text-muted-foreground",
            isEthiopicScript && "font-ethiopic",
          )}
        >
          {t("auth.demoFooter")}
        </p>
      </main>
    </div>
  );
}
