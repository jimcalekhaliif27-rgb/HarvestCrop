import { useLocation, Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Check,
  Camera,
  AlertTriangle,
  Leaf,
  Pill,
  Shield,
  FlaskConical,
  Sparkles,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Info,
  FileText,
  Share2,
  ArrowRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { RecommendationData } from "@/lib/db";
import { translations, type TranslationKey } from "@/lib/i18n/translations";
import type { AnalysisResult } from "@/lib/ai";
import ReactMarkdown from "react-markdown";

interface ResultsState {
  disease: string;
  confidence: number;
  severity: string;
  recommendation: RecommendationData;
  imageData: string;
  profile?: Record<string, unknown>;
  rawLabel?: string;
  plantType?: string;
  analysisResult?: AnalysisResult;
  plantFamily?: string;
  diseaseCategory?: string;
  symptoms?: string[];
  analysisStages?: Array<{
    name: string;
    status: "passed" | "failed" | "warning";
    result: string;
    confidence: number;
    details?: string;
  }>;
}

export default function Results() {
  const { t, language, isEthiopicScript } = useLanguage();
  const location = useLocation();
  const state = location.state as ResultsState;

  if (!state) {
    return (
      <AppShell title={t("results.noDataTitle")} showBack>
        <div className="flex min-h-[50vh] flex-col items-center justify-center px-6 py-16 text-center">
          <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-muted/50">
            <AlertCircle className="h-10 w-10 text-muted-foreground" />
          </div>
          <p
            className={cn(
              "mb-8 max-w-sm text-muted-foreground",
              isEthiopicScript && "font-ethiopic",
            )}
          >
            {t("results.noDataBody")}
          </p>
          <Button
            asChild
            className="h-14 rounded-full px-8 text-lg shadow-md shadow-primary/15"
          >
            <Link to="/diagnose">{t("diagnose.title")}</Link>
          </Button>
        </div>
      </AppShell>
    );
  }

  const {
    disease,
    confidence,
    severity,
    recommendation = {
      id: "unknown",
      diseaseId: "unknown",
      title: "No Data",
      description: "No recommendation available.",
      treatment: "No treatment data.",
      prevention: "No prevention data.",
      symptoms: [],
    } as RecommendationData,
    imageData,
    plantType,
    analysisStages,
    symptoms,
    diseaseCategory,
  } = state;
  const isHealthy = disease === "healthy";
  const confidencePercent = Math.round(confidence * 100);

  const severityLabel = severity || "low";

  const getSeverityLabel = (level: string) => {
    const key = `results.severity.${level}` as const;
    return getTranslation(key);
  };

  const getCategoryLabel = (category: string) => {
    const key = `results.category.${category}` as const;
    return getTranslation(key);
  };

  const getStageName = (name: string) => {
    const key = `results.stage.${name}` as const;
    return getTranslation(key);
  };

  // Helper to safely get translation with fallback
  const getTranslation = (key: string): string => {
    if (key in translations) {
      const translation = translations[key as TranslationKey];
      return translation[language] || translation.en;
    }
    return (
      key
        .split(".")
        .pop()
        ?.split("_")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ") || key
    );
  };

  const getDiseaseName = () => {
    const translationKey = `disease.${disease}`;
    return getTranslation(translationKey);
  };

  const getPlantName = () => {
    if (!plantType) return getTranslation("plant.unknown");
    return getTranslation(`plant.${plantType}`);
  };

  return (
    <AppShell title={t("results.title")} showBack>
      <div className="app-container relative overflow-hidden pb-8 font-sans md:pb-10">
        <div
          className={cn(
            "pointer-events-none absolute left-0 right-0 top-0 h-[36vh] rounded-b-[3rem] bg-gradient-to-b transition-all duration-700",
            isHealthy
              ? "from-primary/10 via-primary/5 to-transparent"
              : severity === "high" || severity === "critical"
                ? "from-destructive/10 via-destructive/5 to-transparent"
                : "from-warning/15 via-warning/5 to-transparent",
          )}
        />

        <div className="relative z-10 mt-2 flex justify-end px-5">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-2xl border border-border/60 bg-card shadow-sm"
            type="button"
            aria-label="Share"
          >
            <Share2 className="h-5 w-5 text-muted-foreground" />
          </Button>
        </div>

        <div className="relative z-10 mt-2 flex flex-col items-center px-5 text-center animate-in fade-in zoom-in duration-700">
        {imageData && (
          <div className="relative mb-8 group">
            <div className="absolute inset-0 bg-green-500/20 blur-3xl rounded-full opacity-50 animate-pulse" />
            <div className="h-40 w-40 rounded-[3rem] overflow-hidden shadow-2xl ring-4 ring-white relative z-10 transform -rotate-3 hover:rotate-0 transition-transform duration-500">
              <img
                src={imageData}
                alt="Crop"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 z-20">
              <Badge
                className={cn(
                  "shadow-xl border-2 border-white px-5 py-1.5 text-xs font-bold uppercase tracking-widest bg-white text-slate-800 hover:bg-white",
                )}
              >
                {confidencePercent}% {t("results.accuracy")}
              </Badge>
            </div>
          </div>
        )}

        <h1
          className={cn(
            "text-3xl font-extrabold tracking-tight text-slate-900 mb-2 drop-shadow-sm",
            isHealthy ? "text-emerald-800" : "text-slate-900",
            isEthiopicScript && "font-ethiopic",
          )}
        >
          {getDiseaseName()}
        </h1>
        <div className="flex items-center justify-center gap-2 mb-6">
          <span className="bg-white border border-slate-100 px-4 py-1 rounded-2xl text-[13px] font-bold text-slate-600 shadow-sm uppercase tracking-wider">
            {getPlantName()}
          </span>
          {diseaseCategory && (
            <span
              className={cn(
                "px-4 py-1 rounded-2xl text-[13px] font-bold shadow-sm uppercase tracking-wider border border-white",
                isHealthy
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-orange-100 text-orange-700",
              )}
            >
              {getCategoryLabel(diseaseCategory)}
            </span>
          )}
        </div>
      </div>

        {/* Main Content Sheet */}
        <div className="relative z-10 mx-5 mt-2 space-y-4 animate-in fade-in slide-in-from-bottom-8 duration-1000 pb-6">
        {/* Analysis Status Cards */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-5 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-50 flex flex-col items-center justify-center gap-2 transition-transform active:scale-95">
            <div
              className={cn(
                "h-12 w-12 rounded-[1.25rem] flex items-center justify-center shadow-inner",
                isHealthy
                  ? "bg-emerald-50 text-emerald-600"
                  : "bg-red-50 text-red-600",
              )}
            >
              {isHealthy ? (
                <CheckCircle2 className="h-7 w-7" />
              ) : (
                <AlertTriangle className="h-7 w-7" />
              )}
            </div>
            <span
              className={cn(
                "text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1",
                isEthiopicScript && "font-ethiopic",
              )}
            >
              {t("results.statusLabel")}
            </span>
            <span
              className={cn(
                "font-bold text-slate-800",
                isEthiopicScript && "font-ethiopic",
              )}
            >
              {isHealthy
                ? t("results.statusSafe")
                : t("results.statusActionNeeded")}
            </span>
          </div>

          <div className="bg-white p-5 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-50 flex flex-col items-center justify-center gap-2 transition-transform active:scale-95">
            <div className="h-12 w-12 bg-blue-50 text-blue-600 rounded-[1.25rem] flex items-center justify-center shadow-inner">
              <Shield className="h-7 w-7" />
            </div>
            <span
              className={cn(
                "text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1",
                isEthiopicScript && "font-ethiopic",
              )}
            >
              {t("results.severityLabel")}
            </span>
            <span
              className={cn(
                "font-bold text-slate-800 capitalize",
                isEthiopicScript && "font-ethiopic",
              )}
            >
              {getSeverityLabel(severityLabel)}
            </span>
          </div>
        </div>

        {/* Clinical Findings Details */}
        <Card className="rounded-[2.5rem] shadow-xl shadow-slate-200/40 border-slate-50 overflow-hidden">
          <CardContent className="p-7">
            <h3
              className={cn(
                "text-[17px] font-extrabold mb-5 flex items-center gap-3 text-slate-800",
                isEthiopicScript && "font-ethiopic",
              )}
            >
              <div className="h-8 w-8 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
                <Info className="h-4 w-4" />
              </div>
              {t("results.findingsTitle")}
            </h3>

            {/* Symptoms */}
            {!isHealthy && symptoms && symptoms.length > 0 && (
              <div className="mb-7">
                <p
                  className={cn(
                    "text-[12px] text-slate-400 font-bold uppercase tracking-widest mb-4",
                    isEthiopicScript && "font-ethiopic",
                  )}
                >
                  {t("results.symptomsIdentified")}
                </p>
                <div className="space-y-2.5">
                  {language === "en" ? (
                    symptoms.map((s, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-3 p-3.5 bg-slate-50/80 rounded-2xl border border-slate-100 group"
                      >
                        <div className="h-2 w-2 rounded-full bg-red-400 shadow-[0_0_8px_rgba(248,113,113,0.5)]" />
                        <span className="text-sm font-semibold text-slate-700 leading-tight">
                          {s}
                        </span>
                      </div>
                    ))
                  ) : (
                    <div
                      className={cn(
                        "text-sm font-semibold text-slate-700 leading-tight",
                        isEthiopicScript && "font-ethiopic",
                      )}
                    >
                      {t("results.symptomsUnavailable")}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* AI Steps (Condensed) */}
            <div className="space-y-4">
              <p
                className={cn(
                  "text-[12px] text-slate-400 font-bold uppercase tracking-widest",
                  isEthiopicScript && "font-ethiopic",
                )}
              >
                {t("results.verificationSteps")}
              </p>
              <div className="grid grid-cols-1 gap-2.5">
                {analysisStages?.slice(0, 3).map((stage, i) => (
                  <div
                    key={i}
                    className="flex justify-between items-center bg-slate-50/50 p-4 rounded-2xl border border-slate-100"
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-1.5 w-1.5 rounded-full bg-green-500" />
                      <span
                        className={cn(
                          "font-bold text-[13px] text-slate-600 uppercase tracking-tight",
                          isEthiopicScript && "font-ethiopic",
                        )}
                      >
                        {getStageName(stage.name)}
                      </span>
                    </div>
                    <Badge
                      variant="secondary"
                      className="bg-emerald-100 text-emerald-700 border-none px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-tighter shadow-sm"
                    >
                      {t("results.passed")}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Treatment Recommendation */}
        <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/40 border border-slate-50 overflow-hidden">
          <div className="p-7 pb-4">
            <h3
              className={cn(
                "text-[17px] font-extrabold mb-4 flex items-center gap-3 text-slate-800",
                isEthiopicScript && "font-ethiopic",
              )}
            >
              <div className="h-8 w-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <Sparkles className="h-4 w-4" />
              </div>
              {t("results.recommendationsTitle")}
            </h3>
            <div
              className={cn(
                "prose prose-sm prose-slate max-w-none text-slate-600 leading-relaxed font-medium",
                isEthiopicScript && "font-ethiopic",
              )}
            >
              <ReactMarkdown>{recommendation.description}</ReactMarkdown>
            </div>
          </div>

          <div className="p-3">
            <Accordion type="single" collapsible className="w-full space-y-2.5">
              {/* Treatment */}
              <AccordionItem
                value="treatment"
                className="border-0 bg-blue-50/40 rounded-3xl px-5 transition-all duration-300 data-[state=open]:bg-blue-50/60"
              >
                <AccordionTrigger className="hover:no-underline py-5 group">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-[1.25rem] bg-blue-500 text-white flex items-center justify-center shadow-lg shadow-blue-200 transition-transform group-active:scale-95">
                      <Pill className="h-5 w-5" />
                    </div>
                    <span className="font-bold text-slate-800 tracking-tight">
                      {t("results.treatment")}
                    </span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pb-6 pt-0">
                  <div
                    className={cn(
                      "prose prose-sm max-w-none text-slate-600 font-medium leading-relaxed",
                      isEthiopicScript && "font-ethiopic",
                    )}
                  >
                    <ReactMarkdown>{recommendation.treatment}</ReactMarkdown>
                  </div>
                </AccordionContent>
              </AccordionItem>

              {/* Local Remedy */}
              <AccordionItem
                value="local"
                className="border-0 bg-amber-50/40 rounded-3xl px-5 transition-all duration-300 data-[state=open]:bg-amber-50/60"
              >
                <AccordionTrigger className="hover:no-underline py-5 group">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-[1.25rem] bg-amber-500 text-white flex items-center justify-center shadow-lg shadow-amber-200 transition-transform group-active:scale-95">
                      <FlaskConical className="h-5 w-5" />
                    </div>
                    <span className="font-bold text-slate-800 tracking-tight">
                      {t("results.localRemedy")}
                    </span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pb-6 pt-0">
                  <div
                    className={cn(
                      "prose prose-sm max-w-none text-slate-600 font-medium leading-relaxed",
                      isEthiopicScript && "font-ethiopic",
                    )}
                  >
                    <ReactMarkdown>{recommendation.localRemedy}</ReactMarkdown>
                  </div>
                </AccordionContent>
              </AccordionItem>

              {/* Prevention */}
              <AccordionItem
                value="prevention"
                className="border-0 bg-emerald-50/40 rounded-3xl px-5 transition-all duration-300 data-[state=open]:bg-emerald-50/60"
              >
                <AccordionTrigger className="hover:no-underline py-5 group">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-[1.25rem] bg-emerald-500 text-white flex items-center justify-center shadow-lg shadow-emerald-200 transition-transform group-active:scale-95">
                      <Shield className="h-5 w-5" />
                    </div>
                    <span className="font-bold text-slate-800 tracking-tight">
                      {t("results.prevention")}
                    </span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pb-6 pt-0">
                  <div
                    className={cn(
                      "prose prose-sm max-w-none text-slate-600 font-medium leading-relaxed",
                      isEthiopicScript && "font-ethiopic",
                    )}
                  >
                    <ReactMarkdown>{recommendation.prevention}</ReactMarkdown>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="p-6 bg-slate-50/50 rounded-3xl border border-dashed border-slate-200">
          <p
            className={cn(
              "text-[11px] text-center text-slate-400 font-bold leading-relaxed uppercase tracking-widest",
              isEthiopicScript && "font-ethiopic",
            )}
          >
            {t("results.disclaimer")}
          </p>
        </div>
      </div>

        <div className="px-5 pb-2">
          <Button
            className="h-14 w-full rounded-[1.75rem] border border-primary/20 bg-primary text-lg font-bold tracking-tight text-primary-foreground shadow-md transition-all hover:bg-primary/90 active:scale-[0.99]"
            asChild
          >
            <Link to="/diagnose" className="flex items-center justify-center gap-2">
              {t("results.startNewScan")}
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </AppShell>
  );
}
