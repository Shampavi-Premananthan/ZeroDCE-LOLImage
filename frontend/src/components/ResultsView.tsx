"use client";

import { useState } from "react";

interface ResultsViewProps {
  result: {
    sessionId: string;
    originalUrl: string;
    enhancedUrl: string;
    psnr: number;
    ssim: number;
    mode: "fast" | "quality";
    processingTime: number;
  };
  isProcessing: boolean;
  onQualityEnhance: () => void;
  onReset: () => void;
}

export default function ResultsView({
  result,
  isProcessing,
  onQualityEnhance,
  onReset,
}: ResultsViewProps) {
  const [sliderValue, setSliderValue] = useState(50);

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = result.enhancedUrl;
    link.download = `enhanced_${Date.now()}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-10">
      {/* Header */}
      <div className="flex items-center justify-between pb-2">
        <button onClick={onReset} className="btn btn-outline">
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          New Image
        </button>
        <div className="badge">
          {result.mode === "quality" ? "Quality Mode" : "Fast Mode"}
        </div>
      </div>

      {/* Image Comparison */}
      <div className="card overflow-hidden p-4 sm:p-6">
        <div className="relative w-full aspect-video bg-black/40">
          <img
            src={result.originalUrl}
            alt="Original"
            className="absolute inset-0 w-full h-full object-contain"
          />
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - sliderValue}% 0 0)` }}
          >
            <img
              src={result.enhancedUrl}
              alt="Enhanced"
              className="absolute inset-0 w-full h-full object-contain"
            />
          </div>

          {/* Slider Control */}
          <div
            className="absolute inset-y-0 w-0.5 bg-white/80"
            style={{ left: `${sliderValue}%` }}
          >
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center">
              <svg
                className="w-5 h-5 text-gray-900"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
              >
                <path d="M8 9l4-4 4 4M16 15l-4 4-4-4" />
              </svg>
            </div>
          </div>

          <input
            type="range"
            min="0"
            max="100"
            value={sliderValue}
            onChange={(e) => setSliderValue(Number(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
          />

          {/* Labels */}
          <div className="absolute bottom-4 left-4 px-3 py-1.5 rounded-lg bg-black/70 backdrop-blur-sm">
            <span className="text-xs font-medium text-white">Original</span>
          </div>
          <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-lg bg-black/70 backdrop-blur-sm">
            <span className="text-xs font-medium text-white">Enhanced</span>
          </div>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
        <div className="card p-6 text-center">
          <div className="text-xs text-gray-400 mb-2">PSNR</div>
          <div className="text-2xl font-bold text-white">
            {result.psnr.toFixed(2)}
          </div>
          <div className="text-xs text-gray-500 mt-1">dB</div>
        </div>
        <div className="card p-6 text-center">
          <div className="text-xs text-gray-400 mb-2">SSIM</div>
          <div className="text-2xl font-bold text-white">
            {result.ssim.toFixed(3)}
          </div>
        </div>
        <div className="card p-6 text-center">
          <div className="text-xs text-gray-400 mb-2">Time</div>
          <div className="text-2xl font-bold text-white">
            {result.processingTime.toFixed(2)}
          </div>
          <div className="text-xs text-gray-500 mt-1">sec</div>
        </div>
      </div>

      {/* Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <button onClick={handleDownload} className="btn btn-primary">
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Download Enhanced
        </button>
        {result.mode === "fast" && (
          <button
            onClick={onQualityEnhance}
            disabled={isProcessing}
            className="btn btn-secondary"
          >
            {isProcessing ? (
              <>
                <div className="w-4 h-4 spinner"></div>
                Processing...
              </>
            ) : (
              <>
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
                Quality Enhancement
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
