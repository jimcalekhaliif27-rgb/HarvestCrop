import { pipeline, env } from "@huggingface/transformers";
import { performAnalysis } from "../lib/ai/analysisEngine";
import {
  createMockClassifier,
  MockImageClassifier,
} from "../lib/ai/mockClassifier";

// Configure transformers.js for optimal mobile performance
env.allowLocalModels = false; // Avoid local model fetches that return index.html
env.useBrowserCache = true;
env.allowRemoteModels = true; // Allow remote models and cached responses
env.backends.onnx.wasm.numThreads = 1; // Use single thread for better compatibility

// Types match those in main thread
interface PipelineProgress {
  status: string;
  progress?: number;
}

interface ClassifierOptions {
  quantized?: boolean;
  device?:
    | "wasm"
    | "webgpu"
    | "cpu"
    | "auto"
    | "gpu"
    | "cuda"
    | "dml"
    | "webnn"
    | "webnn-npu"
    | "webnn-gpu"
    | "webnn-cpu";
  dtype?: "fp32" | "fp16" | "q8" | "q4" | "q5" | "int8";
  progress_callback?: (progress: PipelineProgress) => void;
}

interface ImageClassifier {
  (
    imageData: string,
    options?: unknown,
  ): Promise<Array<{ label: string; score: number }>>;
}

let classifier: ImageClassifier | null = null;
let mockClassifier: MockImageClassifier | null = null;
let isLoading = false;
let useMockClassifier = false;

const withTimeout = async <T>(promise: Promise<T>, ms: number): Promise<T> => {
  let timeoutId: number | undefined;
  const timeoutPromise = new Promise<T>((_, reject) => {
    timeoutId = self.setTimeout(() => {
      reject(new Error("Model load timed out"));
    }, ms);
  });

  try {
    return await Promise.race([promise, timeoutPromise]);
  } finally {
    if (timeoutId !== undefined) {
      self.clearTimeout(timeoutId);
    }
  }
};

self.addEventListener("message", async (event) => {
  const { type, data } = event.data;

  if (type === "load") {
    const isOffline =
      typeof self.navigator !== "undefined" && self.navigator.onLine === false;
    const cacheOnly = data?.cacheOnly === true;

    // Use cache-only mode after the first successful load.
    env.allowRemoteModels = !cacheOnly;

    if (classifier || mockClassifier) {
      self.postMessage({ type: "ready" });
      return;
    }

    if (isLoading) {
      return; // Prevent multiple loading attempts
    }

    isLoading = true;

    try {
      self.postMessage({
        type: "status",
        status: isOffline
          ? "Offline mode: loading cached model..."
          : "Initializing AI model for offline use...",
      });
      self.postMessage({ type: "progress", progress: 5 });

      // Use a smaller, faster model for quicker responses on low-end devices
      // This model trades a bit of accuracy for much faster load/inference
      let instance;

      try {
        // First try with WASM (most compatible for transformers.js)
        self.postMessage({
          type: "status",
          status: "Loading AI Model (WASM mode)...",
        });
        instance = await withTimeout(
          pipeline(
            "zero-shot-image-classification",
            "Xenova/clip-vit-base-patch32",
            {
              quantized: true, // Use quantized model for better mobile performance
              device: "wasm", // Use WASM for maximum compatibility
              dtype: "q8", // Match default dtype to avoid warnings
              progress_callback: (progress: PipelineProgress) => {
                if (
                  progress.status === "progress" &&
                  progress.progress !== undefined
                ) {
                  const pct = Math.round(progress.progress);
                  self.postMessage({
                    type: "progress",
                    progress: 15 + Math.round(pct * 0.75),
                  });
                  self.postMessage({
                    type: "status",
                    status: `Loading AI Model for Offline Use... ${pct}%`,
                  });
                }
                if (progress.status === "done") {
                  self.postMessage({ type: "progress", progress: 90 });
                }
              },
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
            } as any,
          ),
          25000,
        );
      } catch (cpuError) {
        console.warn(
          "WASM loading failed, trying with minimal config:",
          cpuError,
        );

        // Fallback: Try with even more basic configuration
        self.postMessage({
          type: "status",
          status: "Trying alternative model loading...",
        });
        instance = await withTimeout(
          pipeline(
            "zero-shot-image-classification",
            "Xenova/clip-vit-base-patch32",
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            {
              quantized: false, // Disable quantization if it's causing issues
              device: "wasm",
              dtype: "q8",
              progress_callback: (progress: PipelineProgress) => {
                if (
                  progress.status === "progress" &&
                  progress.progress !== undefined
                ) {
                  const pct = Math.round(progress.progress);
                  self.postMessage({
                    type: "progress",
                    progress: 15 + Math.round(pct * 0.75),
                  });
                  self.postMessage({
                    type: "status",
                    status: `Loading AI Model (Compatibility Mode)... ${pct}%`,
                  });
                }
                if (progress.status === "done") {
                  self.postMessage({ type: "progress", progress: 90 });
                }
              },
            } as any,
          ),
          25000,
        );
      }

      classifier = instance as unknown as ImageClassifier;
      isLoading = false;
      self.postMessage({ type: "progress", progress: 100 });
      self.postMessage({
        type: "status",
        status: "AI model ready - works offline!",
      });
      self.postMessage({ type: "ready" });
    } catch (err) {
      isLoading = false;
      console.error("Model loading error:", err);

      if (!isOffline) {
        // Try one more fallback with a different model
        try {
          self.postMessage({
            type: "status",
            status: "Trying fallback model...",
          });
          self.postMessage({ type: "progress", progress: 20 });

          const fallbackInstance = await withTimeout(
            pipeline(
              "zero-shot-image-classification",
              "Xenova/siglip-base-patch16-224",
              {
                quantized: true,
                device: "wasm",
                dtype: "q8",
                progress_callback: (progress: PipelineProgress) => {
                  if (
                    progress.status === "progress" &&
                    progress.progress !== undefined
                  ) {
                    const pct = Math.round(progress.progress);
                    self.postMessage({
                      type: "progress",
                      progress: 20 + Math.round(pct * 0.7),
                    });
                    self.postMessage({
                      type: "status",
                      status: `Loading Fallback Model... ${pct}%`,
                    });
                  }
                  if (progress.status === "done") {
                    self.postMessage({ type: "progress", progress: 90 });
                  }
                },
              },
            ),
            30000,
          );

          classifier = fallbackInstance as unknown as ImageClassifier;
          isLoading = false;
          self.postMessage({ type: "progress", progress: 100 });
          self.postMessage({
            type: "status",
            status: "Fallback AI model ready!",
          });
          self.postMessage({ type: "ready" });

          return;
        } catch (fallbackErr) {
          isLoading = false;
          console.error(
            "Fallback model failed, using mock classifier:",
            err,
            fallbackErr,
          );
        }
      }

      // Final fallback: Use mock classifier
      self.postMessage({
        type: "status",
        status: "Using offline simulation mode...",
      });
      self.postMessage({ type: "progress", progress: 50 });

      try {
        mockClassifier = createMockClassifier();
        await mockClassifier.initialize();
        useMockClassifier = true;

        self.postMessage({ type: "progress", progress: 100 });
        self.postMessage({
          type: "status",
          status: "Offline simulation mode ready!",
        });
        self.postMessage({ type: "ready" });
      } catch (mockErr) {
        const errorMessage =
          err instanceof Error ? err.message : "Unknown error loading model";
        self.postMessage({
          type: "error",
          error: `Failed to initialize the AI engine: ${errorMessage}. Please refresh and try again.`,
        });
      }
    }
  } else if (type === "classify") {
    const { imageData } = data;

    if (!classifier && !mockClassifier) {
      self.postMessage({
        type: "error",
        error: "AI model not loaded. Please wait for model to load first.",
      });
      return;
    }

    try {
      self.postMessage({ type: "status", status: "Analyzing plant health..." });

      let results;

      if (useMockClassifier && mockClassifier) {
        // Use mock classifier
        results = await mockClassifier.classify(imageData);
      } else {
        // Use real AI model
        // Compact label set for faster inference on low-end devices
        const candidateLabels = [
          // Non-plant detection (must be first for filtering)
          "a photo of a person or human face",
          "a photo of a vehicle, car, or machine",
          "a photo of a building or indoor scene",
          "a photo of an electronic device or phone",
          "a photo of an animal or pet",

          // Healthy plants
          "a photo of a healthy green plant leaf",
          "a photo of a healthy crop plant",

          // Fungal diseases
          "a photo of a plant leaf with northern leaf blight disease",
          "a photo of a plant leaf with common rust disease",
          "a photo of a plant leaf with gray leaf spot disease",
          "a photo of a plant leaf with early blight disease",
          "a photo of a plant leaf with late blight disease",
          "a photo of a plant leaf with powdery mildew disease",
          "a photo of a plant leaf with anthracnose disease",
          "a photo of a plant leaf with downy mildew disease",

          // Bacterial diseases
          "a photo of a plant leaf with bacterial spot disease",
          "a photo of a plant leaf with bacterial blight disease",
          "a photo of a plant leaf with bacterial wilt disease",

          // Viral diseases
          "a photo of a plant leaf with mosaic virus disease",
          "a photo of a plant leaf with yellow leaf curl virus",
          "a photo of a plant leaf with leaf roll virus",

          // Pest damage
          "a photo of a plant leaf damaged by insects or pests",
          "a photo of a plant leaf with aphid damage",
          "a photo of a plant leaf with caterpillar damage",

          // Nutrient deficiencies
          "a photo of a plant leaf with nitrogen deficiency",
          "a photo of a plant leaf with yellowing from nutrient deficiency",
          "a photo of a plant leaf with iron chlorosis",
        ];

        // Perform zero-shot classification
        results = await withTimeout(
          classifier!(imageData, candidateLabels),
          20000,
        );
      }

      self.postMessage({ type: "status", status: "Interpreting results..." });

      // Perform comprehensive analysis
      const analysisResult = performAnalysis(
        results as Array<{ label: string; score: number }>,
      );

      // Construct the final result object
      const diseaseResult = {
        disease: analysisResult.disease,
        confidence: analysisResult.confidence,
        rawLabel: results[0]?.label || "unknown",
        plantType:
          analysisResult.plantType.plantType !== "unknown"
            ? analysisResult.plantType.plantType
            : undefined,
        isPlant: analysisResult.isPlant,
        errorMessage: !analysisResult.isPlant ? "not_a_plant" : undefined,
        analysisResult,
        plantFamily:
          analysisResult.plantType.plantFamily !== "unidentified"
            ? analysisResult.plantType.plantFamily
            : undefined,
        diseaseCategory: analysisResult.diseaseClassification.category,
        symptoms: analysisResult.diseaseClassification.symptoms,
        analysisStages: analysisResult.analysisStages,
        usingMockClassifier: useMockClassifier, // Indicate if using mock
      };

      self.postMessage({ type: "result", data: diseaseResult });
      const statusMessage = useMockClassifier
        ? "Analysis complete (simulation mode) - ready for next image!"
        : "Analysis complete - ready for next image!";
      self.postMessage({ type: "status", status: statusMessage });
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Analysis failed";
      console.error("Classification error:", err);
      self.postMessage({
        type: "error",
        error: `Analysis failed: ${errorMessage}. Please try with a clearer image.`,
      });
    }
  }
});
