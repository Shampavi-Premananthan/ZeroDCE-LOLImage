"use client";

import ImageSlider from "./ImageSlider";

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
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = result.enhancedUrl;
    link.download = `enhanced_${Date.now()}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-14">
      {/* Header */}
      <div className="flex items-center justify-between pb-6 sm:pb-8 mb-2.5 sm:mb-4">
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
      <div className="card overflow-hidden p-6 sm:p-8 lg:p-10 mb-2.5 sm:mb-4">
        <ImageSlider
          originalUrl={result.originalUrl}
          enhancedUrl={result.enhancedUrl}
        />
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-7 sm:gap-9 lg:gap-10 mb-2.5 sm:mb-4">
        <div className="card px-6 py-7 sm:py-8 text-center space-y-2">
          <div className="text-xs text-gray-400 tracking-wide">PSNR</div>
          <div className="text-2xl font-bold text-white">
            {result.psnr.toFixed(2)}
          </div>
          <div className="text-xs text-gray-500">dB</div>
        </div>
        <div className="card px-6 py-7 sm:py-8 text-center space-y-2">
          <div className="text-xs text-gray-400 tracking-wide">SSIM</div>
          <div className="text-2xl font-bold text-white">
            {result.ssim.toFixed(3)}
          </div>
        </div>
        <div className="card px-6 py-7 sm:py-8 text-center space-y-2">
          <div className="text-xs text-gray-400 tracking-wide">Time</div>
          <div className="text-2xl font-bold text-white">
            {result.processingTime.toFixed(2)}
          </div>
          <div className="text-xs text-gray-500">sec</div>
        </div>
      </div>

      {/* Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 pt-4 sm:pt-6 mb-2.5 sm:mb-4">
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
