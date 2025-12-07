"use client";

import { useState, useCallback } from "react";
import Header from "@/components/Header";
import DropZone from "@/components/DropZone";
import ResultsView from "@/components/ResultsView";
import FeatureCards from "@/components/FeatureCards";

interface EnhanceResult {
  sessionId: string;
  originalUrl: string;
  enhancedUrl: string;
  psnr: number;
  ssim: number;
  mode: "fast" | "quality";
  processingTime: number;
}

export default function Home() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<EnhanceResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleUpload = useCallback(async (file: File) => {
    setIsProcessing(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("image", file);

      const response = await fetch("http://localhost:8000/api/enhance/fast", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Enhancement failed");
      }

      setResult({
        sessionId: data.session_id,
        originalUrl: data.original_url,
        enhancedUrl: data.image_url,
        psnr: data.psnr,
        ssim: data.ssim,
        mode: "fast",
        processingTime: data.processing_time,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsProcessing(false);
    }
  }, []);

  const handleQualityEnhance = useCallback(async () => {
    if (!result) return;

    setIsProcessing(true);
    setError(null);

    try {
      const response = await fetch(
        "http://localhost:8000/api/enhance/quality",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ session_id: result.sessionId }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Quality enhancement failed");
      }

      setResult((prev) =>
        prev
          ? {
              ...prev,
              enhancedUrl: data.image_url,
              psnr: data.psnr,
              ssim: data.ssim,
              mode: "quality",
              processingTime: data.processing_time,
            }
          : null
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsProcessing(false);
    }
  }, [result]);

  const handleReset = useCallback(() => {
    setResult(null);
    setError(null);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex flex-col">
      <Header />

      <main className="flex-1 relative z-10 w-full flex items-center justify-center">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10 py-20 sm:py-24 lg:py-28 w-full">
          {!result ? (
            <div className="space-y-24 sm:space-y-28 lg:space-y-32 flex flex-col items-center">
              {/* Hero Section */}
              <section className="text-center pt-8 sm:pt-12 pb-10 w-full max-w-3xl mx-auto">
                <div className="hero-badge inline-flex items-center gap-3 rounded-full bg-indigo-500/15 border border-indigo-500/30 mb-14">
                  <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse"></span>
                  <span className="text-sm font-medium text-indigo-200">
                    AI-Powered Enhancement
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-10 leading-tight">
                  Low-Light Image{" "}
                  <span className="gradient-text">Restoration</span>
                </h1>

                <p className="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto mt-6">
                  Deep learning enhancement with quantitative quality metrics
                </p>
              </section>

              {/* Upload Section */}
              <section className="w-full flex justify-center">
                <DropZone
                  onUpload={handleUpload}
                  isProcessing={isProcessing}
                  error={error}
                />
              </section>

              {/* Features Section */}
              <section
                id="features"
                className="pt-20 pb-16 w-full max-w-5xl mx-auto flex flex-col items-center"
              >
                <div className="text-center mb-20">
                  <h2 className="text-xl sm:text-2xl font-semibold text-white mb-3">
                    Two-Tier Processing
                  </h2>
                  <p className="text-sm text-gray-400">
                    Fast mode for instant results, quality mode for maximum
                    detail
                  </p>
                </div>
                <FeatureCards />
              </section>
            </div>
          ) : (
            <ResultsView
              result={result}
              isProcessing={isProcessing}
              onQualityEnhance={handleQualityEnhance}
              onReset={handleReset}
            />
          )}
        </div>
      </main>

      <footer className="relative z-10 border-t border-white/5 py-3 sm:py-4 w-full">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10 w-full">
          <div className="flex flex-col items-center gap-1.5 text-center text-sm text-gray-400">
            <p>
              Powered by{" "}
              <span className="text-indigo-400 font-medium">Zero-DCE</span> &{" "}
              <span className="text-purple-400 font-medium">SwinIR</span>
            </p>
            <p className="text-xs text-gray-500">
              © 2025 LumiAI. Academic Project.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
