import { useState, useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAIModel } from "@/hooks/useAIModel";
import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Loader2,
  AlertCircle,
  Sparkles,
  XCircle,
  Camera,
} from "lucide-react";
import { getFarmerProfile, saveDiagnosis } from "@/lib/db";
import { getRecommendation, getSeverity } from "@/lib/i18n/recommendations";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export default function Diagnose() {
  const { t, language, isEthiopicScript } = useLanguage();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const {
    isModelReady,
    loadProgress,
    error: modelError,
    classifyImage,
    isLoading: modelLoading,
    retryLoad,
  } = useAIModel();

  const [image, setImage] = useState<string | null>(null);
  const [analysisImage, setAnalysisImage] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [, setAnalysisProgress] = useState(0);

  const prepareImageForModel = useCallback(async (dataUrl: string) => {
    const img = new Image();
    img.src = dataUrl;

    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error("Failed to load image"));
    });

    const maxDim = 512;
    const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
    const targetWidth = Math.max(1, Math.round(img.width * scale));
    const targetHeight = Math.max(1, Math.round(img.height * scale));

    const canvas = document.createElement("canvas");
    canvas.width = targetWidth;
    canvas.height = targetHeight;

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      throw new Error("Canvas not supported");
    }

    ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
    return canvas.toDataURL("image/jpeg", 0.85);
  }, []);

  const handleFile = useCallback(
    (file: File) => {
      if (!file.type.startsWith("image/")) {
        toast.error(
          t("diagnose.invalidFile") ||
            "Please upload an image file (.jpg, .png)",
        );
        return;
      }

      if (file.size > 10 * 1024 * 1024) {
        toast.error("File size must be less than 10MB");
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = e.target?.result as string;
        setImage(dataUrl);
        setAnalysisImage(null);

        prepareImageForModel(dataUrl)
          .then((prepared) => setAnalysisImage(prepared))
          .catch(() => setAnalysisImage(dataUrl));
      };
      reader.onerror = () => {
        toast.error("Failed to read image file");
      };
      reader.readAsDataURL(file);
    },
    [t, prepareImageForModel],
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile],
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const analyzeImage = async () => {
    if (!image) return;

    setIsAnalyzing(true);
    setAnalysisProgress(10);

    try {
      const profile = await getFarmerProfile();
      setAnalysisProgress(20);

      const imageForModel = analysisImage || image;
      const result = await classifyImage(imageForModel);
      setAnalysisProgress(70);

      // Check if the image is not a plant
      if (!result.isPlant) {
        setIsAnalyzing(false);
        setAnalysisProgress(0);
        toast.error(
          t("diagnose.notPlantError") || "Please upload a plant image",
        );
        return;
      }

      const severity = getSeverity(result.confidence, result.disease);
      setAnalysisProgress(80);

      const recommendation = getRecommendation(
        result.disease,
        {
          rainfall: profile?.rainfall,
          temperature: profile?.temperature,
          stage: profile?.growthStage,
        },
        language,
      );
      setAnalysisProgress(90);

      await saveDiagnosis({
        imageData: image,
        disease: result.disease,
        confidence: result.confidence,
        severity,
        recommendation,
        recommendationLanguage: language,
        cropType: profile?.cropType || "unknown",
        growthStage: profile?.growthStage || "unknown",
        rainfall: profile?.rainfall || "normal",
        temperature: profile?.temperature || "normal",
      });

      setAnalysisProgress(100);

      // Navigate to results
      setTimeout(() => {
        navigate("/results", {
          state: {
            ...result,
            imageData: image,
            recommendation,
            severity,
          },
        });
      }, 150);
    } catch (error) {
      console.error("Analysis failed:", error);
      setIsAnalyzing(false);
      setAnalysisProgress(0);
      toast.error("Analysis Failed", {
        description: "Could not analyze the image. Please try again.",
      });
    }
  };

  const clearImage = () => {
    setImage(null);
    setAnalysisImage(null);
    setIsAnalyzing(false);
    setAnalysisProgress(0);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Model Error State
  if (modelError) {
    return (
      <AppShell title={t("diagnose.title")} showBack>
        <div className="flex flex-col items-center justify-center p-8 h-[60vh] text-center">
          <div className="h-20 w-20 bg-red-100 rounded-full flex items-center justify-center mb-6">
            <AlertCircle className="h-10 w-10 text-destructive" />
          </div>
          <h2 className="text-xl font-bold mb-2">AI Model Error</h2>
          <p className="text-muted-foreground mb-6">{modelError}</p>
          <Button onClick={retryLoad} size="lg" className="rounded-xl">
            Retry Loading Model
          </Button>
        </div>
      </AppShell>
    );
  }

  // Loading State (Initial Model Load)
  if (modelLoading && !isModelReady) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-8 space-y-8">
        <div className="relative">
          <div className="h-24 w-24 rounded-full border-4 border-muted border-t-primary animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-sm font-bold text-primary">
              {Math.round(loadProgress)}%
            </span>
          </div>
        </div>
        <div className="text-center space-y-2">
          <h2 className="text-xl font-semibold">Initializing AI...</h2>
          <p className="text-muted-foreground text-sm max-w-xs mx-auto">
            Loading advanced disease detection model. This runs completely
            offline on your device.
          </p>
        </div>
      </div>
    );
  }

  return (
    <AppShell title={t("diagnose.title")} showBack>
      <div className="relative flex min-h-full flex-col bg-background">
        <div className="app-container flex min-h-full flex-1 flex-col justify-between pb-8 pt-2 md:pb-10 md:pt-4">
          <div className="mb-6 text-center">
            <h1
              className={cn(
                "mb-2 text-2xl font-bold text-foreground",
                isEthiopicScript && "font-ethiopic",
              )}
            >
              {t("diagnose.title")}
            </h1>
            <p className="text-lg text-muted-foreground">
              {t("diagnose.subtitle") ||
                "Take a photo of your crop to detect diseases instantly."}
            </p>
          </div>

          <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-2">
            <Card
              className={cn(
                "group relative overflow-hidden rounded-[2rem] border border-border/60 bg-card card-shadow-lg transition-all duration-500 ring-2 ring-border/40",
                isDragging ? "scale-[1.02] ring-primary/25" : "",
                image
                  ? "h-[450px]"
                  : "h-[320px] active:scale-[0.99]",
              )}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onClick={() =>
                !image && !isAnalyzing && fileInputRef.current?.click()
              }
            >
              <CardContent className="h-full p-0 relative flex flex-col items-center justify-center text-center">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) =>
                    e.target.files?.[0] && handleFile(e.target.files[0])
                  }
                />

                {image ? (
                  <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-muted">
                    <img
                      src={image}
                      alt="Uploaded crop"
                      className="w-full h-full object-cover"
                    />

                    {/* Scanning Animation or Controls */}
                    {isAnalyzing ? (
                      <div className="absolute inset-0 z-20 pointer-events-none">
                        <div className="absolute left-0 top-0 h-[2px] w-full animate-[scan_2s_linear_infinite] bg-primary shadow-[0_0_20px_hsl(var(--primary))]" />
                        <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center backdrop-blur-[1px]">
                          <div className="bg-white/10 backdrop-blur-xl border border-white/30 rounded-[2.5rem] p-8 shadow-2xl animate-in zoom-in duration-500 flex flex-col items-center">
                            <div className="relative mb-4">
                              <Loader2 className="h-12 w-12 text-white animate-spin opacity-50" />
                              <Sparkles className="absolute inset-0 m-auto h-6 w-6 animate-pulse text-primary" />
                            </div>
                            <p className="text-white font-bold text-xl tracking-wide drop-shadow-md">
                              Analyzing...
                            </p>
                            <p className="text-white/70 text-sm mt-1 font-medium tracking-tight">
                              AI is identifying disease
                            </p>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="absolute bottom-8 left-0 right-0 z-30 flex gap-4 px-8 animate-in slide-in-from-bottom-6 duration-500">
                        <Button
                          variant="destructive"
                          size="icon"
                          className="h-14 w-14 rounded-2xl shadow-xl border-2 border-white/20 active:scale-90 transition-all bg-red-500/90 hover:bg-red-600 backdrop-blur-sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            clearImage();
                          }}
                        >
                          <XCircle className="h-6 w-6" />
                        </Button>
                        <Button
                          className="h-14 flex-1 rounded-2xl border-2 border-white/25 bg-primary text-lg font-bold tracking-tight shadow-lg transition-all hover:bg-primary/90 active:scale-95"
                          onClick={(e) => {
                            e.stopPropagation();
                            analyzeImage();
                          }}
                        >
                          Analyze Now
                        </Button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-6 p-8">
                    <div className="relative mx-auto h-24 w-24">
                      <div className="absolute inset-0 animate-ping rounded-[2rem] bg-primary/20 opacity-40 duration-1000" />
                      <div className="relative flex h-24 w-24 items-center justify-center rounded-[2rem] border border-primary/15 bg-primary/10 text-primary shadow-inner transition-all duration-500 group-hover:scale-105 group-active:scale-95">
                        <Camera className="h-10 w-10 drop-shadow-sm" />
                      </div>
                    </div>
                    <div>
                      <h3 className="mb-2 text-2xl font-bold tracking-tight text-foreground">
                        {t("diagnose.tapToStart") || "Take a Photo"}
                      </h3>
                      <p className="text-sm font-medium text-muted-foreground">
                        or drag and drop an image
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Instruction / Tip */}
            {!image && (
              <div className="mt-10 flex items-center justify-center gap-4 rounded-3xl border border-border/60 bg-card/80 py-4 text-sm font-semibold text-muted-foreground shadow-sm backdrop-blur-sm animate-in fade-in slide-in-from-bottom-4 duration-1000">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10 text-primary shadow-sm">
                  <Sparkles className="h-5 w-5" />
                </div>
                <p className="tracking-tight">
                  {t("diagnose.tip") || "Focus on the affected leaves"}
                </p>
              </div>
            )}
          </div>

          {/* Spacer */}
          <div className="h-16" />
        </div>
      </div>
    </AppShell>
  );
}
