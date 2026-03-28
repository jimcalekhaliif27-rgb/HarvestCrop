import React, {
  createContext,
  useContext,
  useState,
  useRef,
  useCallback,
  useEffect,
} from "react";
import { type AnalysisResult } from "@/lib/ai";

export interface DiseaseResult {
  disease: string;
  confidence: number;
  rawLabel: string;
  plantType?: string;
  isPlant: boolean;
  errorMessage?: string;
  // Enhanced analysis data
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

interface AIModelContextType {
  isModelReady: boolean;
  isLoading: boolean;
  loadProgress: number;
  status: string;
  error: string | null;
  loadModel: () => Promise<void>;
  retryLoad: () => void;
  classifyImage: (imageData: string) => Promise<DiseaseResult>;
}

const AIModelContext = createContext<AIModelContextType | undefined>(undefined);

export function useAIModelContext() {
  const context = useContext(AIModelContext);
  if (context === undefined) {
    throw new Error("useAIModelContext must be used within an AIModelProvider");
  }
  return context;
}

export function AIModelProvider({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(false);
  const [isModelReady, setIsModelReady] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);
  const [status, setStatus] = useState("");
  const [error, setError] = useState<string | null>(null);
  const loadAttempted = useRef(false);

  const workerRef = useRef<Worker | null>(null);

  const loadModel = useCallback(async () => {
    if (isModelReady) return;
    if (isLoading) return;

    setIsLoading(true);
    setError(null);
    setStatus("Initializing AI model...");
    setLoadProgress(0);

    // Initialize Worker
    if (!workerRef.current) {
      workerRef.current = new Worker(
        new URL("../workers/ai.worker.ts", import.meta.url),
        {
          type: "module",
        },
      );

      workerRef.current.onmessage = (event) => {
        const {
          type,
          data,
          status: msgStatus,
          progress,
          error: msgError,
        } = event.data;

        switch (type) {
          case "status":
            if (msgStatus) setStatus(msgStatus);
            break;
          case "progress":
            if (progress !== undefined) setLoadProgress(progress);
            break;
          case "error":
            setError(msgError);
            setIsLoading(false);
            setStatus("Error occurred");
            break;
          case "ready":
            setIsModelReady(true);
            setIsLoading(false);
            setLoadProgress(100);
            setStatus("AI model ready");
            localStorage.setItem("aiModelCached", "true");
            break;
        }
      };
    }

    const cacheOnly = localStorage.getItem("aiModelCached") === "true";
    workerRef.current.postMessage({ type: "load", cacheOnly });
  }, [isLoading, isModelReady]);

  const retryLoad = useCallback(() => {
    if (workerRef.current) {
      workerRef.current.terminate();
      workerRef.current = null;
    }
    loadAttempted.current = false;
    setIsModelReady(false);
    setIsLoading(false);
    loadModel();
  }, [loadModel]);

  const classifyImage = useCallback(
    async (imageData: string): Promise<DiseaseResult> => {
      if (!workerRef.current || !isModelReady) {
        throw new Error("Model not loaded");
      }

      return new Promise((resolve, reject) => {
        const worker = workerRef.current!; // Non-null assertion safe due to check above

        const messageHandler = (event: MessageEvent) => {
          const { type, data, error: msgError, status: msgStatus } = event.data;

          if (type === "status" && msgStatus) {
            setStatus(msgStatus);
          } else if (type === "result") {
            worker.removeEventListener("message", messageHandler);
            resolve(data as DiseaseResult);
          } else if (type === "error") {
            worker.removeEventListener("message", messageHandler);
            setStatus("Analysis failed");
            reject(new Error(msgError));
          }
        };

        // Temporarily override to capture specific classification result
        // Actually, it's better to add a specific listener
        worker.addEventListener("message", messageHandler);

        worker.postMessage({ type: "classify", data: { imageData } });
      });
    },
    [isModelReady],
  );

  // Preload model on mount
  useEffect(() => {
    if (!loadAttempted.current) {
      loadAttempted.current = true;
      loadModel().catch(console.error);
    }
  }, [loadModel]);

  const value = {
    isModelReady,
    isLoading,
    loadProgress,
    status,
    error,
    loadModel,
    retryLoad,
    classifyImage,
  };

  return (
    <AIModelContext.Provider value={value}>{children}</AIModelContext.Provider>
  );
}
