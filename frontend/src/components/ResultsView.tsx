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
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 flex flex-col gap-12 sm:gap-16 items-center">
      {/* Header */}
      <div className="w-full flex items-center justify-between border-b border-white/5 pb-6">
        <button onClick={onReset} className="btn btn-outline group">
          <svg
            className="w-4 h-4 transition-transform group-hover:-translate-x-1"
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
      <div className="w-full card overflow-hidden p-0 sm:p-0 border-0 bg-transparent shadow-2xl shadow-indigo-500/20 rounded-2xl">
        <ImageSlider
          originalUrl={result.originalUrl}
          enhancedUrl={result.enhancedUrl}
        />
      </div>

      {/* Actions */}
      <div className="flex flex-wrap justify-center gap-6 mx-auto">
        <button onClick={handleDownload} className="btn btn-primary min-w-[240px] h-14 text-base shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 hover:-translate-y-0.5 transition-all">
          <svg
            className="w-5 h-5"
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
            className="btn btn-secondary min-w-[240px] h-14 text-base bg-white/5 hover:bg-white/10 border-white/10 hover:-translate-y-0.5 transition-all"
          >
            {isProcessing ? (
              <>
                <div className="w-5 h-5 spinner border-2"></div>
                Enhancing details...
              </>
            ) : (
              <>
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
                Enhance Quality (SwinIR)
              </>
            )}
          </button>
        )}
      </div>

      {/* Metrics */}
      <div className="flex flex-wrap justify-center gap-6 sm:gap-8 lg:gap-12">
        <div className="card w-full sm:w-auto min-w-[200px] px-8 py-8 text-center space-y-3 hover:bg-white/[0.04] transition-colors border-white/10 bg-white/[0.02]">
          <div className="text-xs font-bold text-gray-500 tracking-[0.2em] uppercase">PSNR</div>
          <div className="text-4xl font-bold text-white tracking-tight">
            {result.psnr.toFixed(2)}
          </div>
          <div className="text-xs text-indigo-400 font-medium">dB</div>
        </div>
        <div className="card w-full sm:w-auto min-w-[200px] px-8 py-8 text-center space-y-3 hover:bg-white/[0.04] transition-colors border-white/10 bg-white/[0.02]">
          <div className="text-xs font-bold text-gray-500 tracking-[0.2em] uppercase">SSIM</div>
          <div className="text-4xl font-bold text-white tracking-tight">
            {result.ssim.toFixed(3)}
          </div>
          <div className="text-xs text-indigo-400 font-medium">Index</div>
        </div>
        <div className="card w-full sm:w-auto min-w-[200px] px-8 py-8 text-center space-y-3 hover:bg-white/[0.04] transition-colors border-white/10 bg-white/[0.02]">
          <div className="text-xs font-bold text-gray-500 tracking-[0.2em] uppercase">Processing</div>
          <div className="text-4xl font-bold text-white tracking-tight">
            {result.processingTime.toFixed(2)}
          </div>
          <div className="text-xs text-indigo-400 font-medium">Seconds</div>
        </div>
      </div>
    </div>
  );
}
