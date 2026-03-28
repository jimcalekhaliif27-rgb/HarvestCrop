import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { type TranslationKey } from "@/lib/i18n/translations";
import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  ScanLine,
  ArrowRight,
  Library,
  History,
  ExternalLink,
  Cloud,
  ChevronRight,
} from "lucide-react";
import { cn, tEnum } from "@/lib/utils";
import { useAIModel } from "@/hooks/useAIModel";
import {
  getDiagnoses,
  getFarmerProfile,
  type DiagnosisRecord,
  type FarmerProfile,
} from "@/lib/db";
import { formatDistanceToNow } from "date-fns";

export default function Home() {
  const { t, isEthiopicScript } = useLanguage();
  const { isModelReady, isLoading, loadProgress } = useAIModel();
  const [recent, setRecent] = useState<DiagnosisRecord[]>([]);
  const [profile, setProfile] = useState<FarmerProfile | null>(null);

  const hour = new Date().getHours();

  let greetingKey: TranslationKey = "home.greeting.morning";
  if (hour >= 12 && hour < 17) greetingKey = "home.greeting.afternoon";
  else if (hour >= 17) greetingKey = "home.greeting.evening";

  const getGreeting = () => {
    const defaultGreetings: Record<string, string> = {
      "home.greeting.morning": "Good Morning",
      "home.greeting.afternoon": "Good Afternoon",
      "home.greeting.evening": "Good Evening",
    };
    return t(greetingKey) || defaultGreetings[greetingKey];
  };

  useEffect(() => {
    getDiagnoses().then((rows) => setRecent(rows.slice(0, 8)));
    getFarmerProfile().then((p) => setProfile(p ?? null));
  }, []);

  const modelCached =
    typeof localStorage !== "undefined" &&
    localStorage.getItem("aiModelCached") === "true";
  const showOfflinePill = isModelReady || modelCached;
  const vitalityPct = isLoading
    ? Math.min(100, Math.max(0, loadProgress))
    : isModelReady
      ? 100
      : 0;

  const secondaryCards = (
    <>
      <Link
        to="/profile"
        className="group rounded-[1.5rem] border border-border/60 bg-secondary/50 p-4 transition-colors hover:bg-secondary/70 active:scale-[0.99] lg:p-5"
      >
        <div className="mb-3 flex items-start justify-between">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-card shadow-sm ring-1 ring-border/50 lg:h-11 lg:w-11">
            <Library className="h-5 w-5 text-primary" />
          </div>
          <ExternalLink className="h-4 w-4 text-muted-foreground opacity-60 group-hover:opacity-100" />
        </div>
        <h3
          className={cn(
            "mb-1 font-bold text-foreground",
            isEthiopicScript && "font-ethiopic",
          )}
        >
          {t("home.cropLibrary")}
        </h3>
        <p
          className={cn(
            "text-xs leading-relaxed text-muted-foreground md:text-sm",
            isEthiopicScript && "font-ethiopic",
          )}
        >
          {t("home.cropLibraryDesc")}
        </p>
      </Link>
      <Link
        to="/history"
        className="group rounded-[1.5rem] border border-border/60 bg-secondary/50 p-4 transition-colors hover:bg-secondary/70 active:scale-[0.99] lg:p-5"
      >
        <div className="mb-3 flex items-start justify-between">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-card shadow-sm ring-1 ring-border/50 lg:h-11 lg:w-11">
            <History className="h-5 w-5 text-primary" />
          </div>
          <ExternalLink className="h-4 w-4 text-muted-foreground opacity-60 group-hover:opacity-100" />
        </div>
        <h3
          className={cn(
            "mb-1 font-bold text-foreground",
            isEthiopicScript && "font-ethiopic",
          )}
        >
          {t("home.viewHistory")}
        </h3>
        <p
          className={cn(
            "text-xs leading-relaxed text-muted-foreground md:text-sm",
            isEthiopicScript && "font-ethiopic",
          )}
        >
          {t("home.checkPast")}
        </p>
      </Link>
    </>
  );

  const vitalityCard = (
    <Card className="overflow-hidden rounded-[1.5rem] border border-border/60 bg-card card-shadow">
      <CardContent className="space-y-4 p-5 lg:p-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Badge className="rounded-lg bg-primary/10 px-2 py-0.5 text-xs font-bold text-primary hover:bg-primary/15">
              {t("home.status.pro")}
            </Badge>
            <span
              className={cn(
                "text-xs font-semibold text-muted-foreground",
                isEthiopicScript && "font-ethiopic",
              )}
            >
              {t("home.status.aiActive")}
            </span>
          </div>
          <Badge variant="outline" className="rounded-full border-primary/30 text-primary">
            {t("home.status.active")}
          </Badge>
        </div>
        <Progress value={vitalityPct} className="h-2 rounded-full bg-muted" />
        <p
          className={cn(
            "text-xs text-muted-foreground md:text-sm",
            isEthiopicScript && "font-ethiopic",
          )}
        >
          {t("home.worksOffline")}
        </p>
      </CardContent>
    </Card>
  );

  const heroBlock = (
    <section>
      <Link to="/diagnose" className="block active:scale-[0.99]">
        <div
          className={cn(
            "hero-forest-texture relative overflow-hidden rounded-[1.75rem] p-7 text-primary-foreground card-shadow-lg md:p-8 lg:min-h-[280px] lg:p-10",
            "ring-1 ring-white/10",
          )}
        >
          <div className="relative z-10 flex h-full flex-col gap-5 lg:justify-between">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm lg:h-14 lg:w-14">
              <ScanLine className="h-6 w-6 lg:h-7 lg:w-7" strokeWidth={2} />
            </div>
            <div className="space-y-2 lg:max-w-xl">
              <h2
                className={cn(
                  "text-xl font-bold leading-snug text-white sm:text-2xl lg:text-3xl",
                  isEthiopicScript && "font-ethiopic",
                )}
              >
                {t("home.hero.scanHeadline")}
              </h2>
              <p
                className={cn(
                  "text-sm leading-relaxed text-white/85 md:text-base",
                  isEthiopicScript && "font-ethiopic",
                )}
              >
                {t("home.hero.subtitle")}
              </p>
            </div>
            <div className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-white text-sm font-semibold text-primary shadow-md sm:w-fit sm:px-10 lg:h-14 lg:text-base">
              {t("home.startNewScan")}
              <ArrowRight className="h-4 w-4" />
            </div>
          </div>
        </div>
      </Link>
    </section>
  );

  return (
    <AppShell showLogo>
      <div className="app-container space-y-6 pb-10 pt-2 sm:space-y-8 lg:py-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between lg:gap-6">
          <div>
            <p
              className={cn(
                "mb-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground md:text-xs",
                isEthiopicScript && "font-ethiopic",
              )}
            >
              {t("home.welcomeBack")}
            </p>
            <h1
              className={cn(
                "text-2xl font-bold tracking-tight text-foreground md:text-3xl lg:text-4xl",
                isEthiopicScript && "font-ethiopic",
              )}
            >
              {getGreeting()}, {t("home.user.farmer")}
            </h1>
          </div>
          {showOfflinePill && (
            <Badge
              variant="secondary"
              className="w-fit shrink-0 gap-1.5 rounded-full border-0 bg-primary/10 px-3 py-1.5 text-primary md:px-4 md:py-2"
            >
              <Cloud className="h-3.5 w-3.5 md:h-4 md:w-4" />
              <span className={cn("text-xs font-semibold md:text-sm", isEthiopicScript && "font-ethiopic")}>
                {t("app.offlineReady")}
              </span>
            </Badge>
          )}
        </div>

        <div className="xl:grid xl:grid-cols-12 xl:items-start xl:gap-10">
          <div className="xl:col-span-7 xl:min-w-0">{heroBlock}</div>
          <aside className="mt-6 hidden space-y-4 xl:col-span-5 xl:mt-0 xl:block">
            {vitalityCard}
            <div className="grid grid-cols-1 gap-3 min-[1800px]:grid-cols-2">{secondaryCards}</div>
          </aside>
        </div>

        <div className="mt-6 space-y-4 xl:hidden">
          {vitalityCard}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">{secondaryCards}</div>
        </div>

        <section>
          <h2
            className={cn(
              "section-accent-title mb-4 text-lg font-bold text-foreground md:text-xl",
              isEthiopicScript && "font-ethiopic",
            )}
          >
            {t("home.fieldSyncs")}
          </h2>
          {recent.length === 0 ? (
            <Card className="rounded-[1.5rem] border border-dashed border-border/80 bg-muted/30">
              <CardContent className="py-10 text-center md:py-14">
                <p
                  className={cn(
                    "text-sm text-muted-foreground md:text-base",
                    isEthiopicScript && "font-ethiopic",
                  )}
                >
                  {t("history.empty")}
                </p>
                <Button asChild className="mt-4 rounded-full md:mt-6" variant="default">
                  <Link to="/diagnose">{t("home.startNewScan")}</Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <ul className="grid grid-cols-1 gap-3 lg:grid-cols-2 2xl:grid-cols-3">
              {recent.map((row) => {
                const loc =
                  profile?.zone || profile?.village || profile?.region || "";
                const sub = [loc, formatDistanceToNow(new Date(row.createdAt), { addSuffix: true })]
                  .filter(Boolean)
                  .join(" • ");
                return (
                  <li key={row.id}>
                    <Link
                      to="/history"
                      className="flex items-center gap-3 rounded-[1.35rem] border border-border/60 bg-card p-3 pr-4 card-shadow transition-colors hover:bg-muted/40 active:scale-[0.99] md:p-4"
                    >
                      {row.imageData ? (
                        <img
                          src={row.imageData}
                          alt=""
                          className="h-14 w-14 shrink-0 rounded-2xl object-cover md:h-16 md:w-16"
                        />
                      ) : (
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-muted md:h-16 md:w-16">
                          <ScanLine className="h-6 w-6 text-muted-foreground" />
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <p
                          className={cn(
                            "truncate font-semibold text-foreground md:text-base",
                            isEthiopicScript && "font-ethiopic",
                          )}
                        >
                          {tEnum(t, "disease.", row.disease)}
                        </p>
                        <p
                          className={cn(
                            "truncate text-xs text-muted-foreground md:text-sm",
                            isEthiopicScript && "font-ethiopic",
                          )}
                        >
                          {sub}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-1">
                        <Badge
                          variant="secondary"
                          className="rounded-md text-[10px] font-bold uppercase tracking-wide"
                        >
                          {t("home.cachedBadge")}
                        </Badge>
                        <ChevronRight className="h-5 w-5 text-muted-foreground/50" />
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </AppShell>
  );
}
