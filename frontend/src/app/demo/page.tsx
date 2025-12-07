"use client";

import { useState } from "react";
import Header from "@/components/Header";
import ImageSlider from "@/components/ImageSlider";

export default function Demo() {
  const [showDemo, setShowDemo] = useState(true);

  // Simulate a result object with dummy images
  const demoResult = {
    sessionId: "demo-session",
    originalUrl: "/dummy_original.png",
    enhancedUrl: "/dummy_enhanced.png",
    psnr: 28.45,
    ssim: 0.892,
    mode: "fast" as const,
    processingTime: 2.34,
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex flex-col">
      <Header />

      <main className="flex-1 relative z-10 w-full flex items-center justify-center">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10 py-20 sm:py-24 lg:py-28 w-full">
          {showDemo && (
            <div className="w-full max-w-5xl mx-auto space-y-10">
              {/* Header */}
              <div className="flex items-center justify-between pb-2">
                <a href="/" className="btn btn-outline">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  Back to Home
                </a>
                <div className="badge">Demo Mode</div>
              </div>

              {/* Title */}
              <div className="text-center space-y-4">
                <h1 className="text-3xl sm:text-4xl font-bold text-white">
                  Image Comparison <span className="gradient-text">Slider</span>
                </h1>
                <p className="text-sm text-gray-400">
                  Drag the slider left and right to compare before and after
                </p>
              </div>

              {/* Image Comparison */}
              <div className="card overflow-hidden p-4 sm:p-6">
                <ImageSlider
                  originalUrl={demoResult.originalUrl}
                  enhancedUrl={demoResult.enhancedUrl}
                />
              </div>

              {/* Instructions */}
              <div className="card p-6 space-y-4">
                <h3 className="text-lg font-semibold text-white">
                  How to Use the Slider
                </h3>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li className="flex items-start gap-2">
                    <span className="text-indigo-400 mt-1">•</span>
                    <span>
                      <strong>Click and Drag:</strong> Click anywhere on the image
                      and drag left or right
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-indigo-400 mt-1">•</span>
                    <span>
                      <strong>Touch Support:</strong> Works on mobile devices with
                      touch gestures
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-indigo-400 mt-1">•</span>
                    <span>
                      <strong>Visual Feedback:</strong> The handle scales and shows
                      position percentage while dragging
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-indigo-400 mt-1">•</span>
                    <span>
                      <strong>Smooth Transitions:</strong> All animations are
                      optimized for a premium feel
                    </span>
                  </li>
                </ul>
              </div>

              {/* Metrics Demo */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
                <div className="card p-6 text-center">
                  <div className="text-xs text-gray-400 mb-2">PSNR</div>
                  <div className="text-2xl font-bold text-white">
                    {demoResult.psnr.toFixed(2)}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">dB</div>
                </div>
                <div className="card p-6 text-center">
                  <div className="text-xs text-gray-400 mb-2">SSIM</div>
                  <div className="text-2xl font-bold text-white">
                    {demoResult.ssim.toFixed(3)}
                  </div>
                </div>
                <div className="card p-6 text-center">
                  <div className="text-xs text-gray-400 mb-2">Time</div>
                  <div className="text-2xl font-bold text-white">
                    {demoResult.processingTime.toFixed(2)}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">sec</div>
                </div>
              </div>

              {/* Features */}
              <div className="card p-6 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 border-indigo-500/20">
                <h3 className="text-lg font-semibold text-white mb-4">
                  Component Features
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-300">
                  <div className="flex items-center gap-2">
                    <span className="text-green-400">✓</span>
                    <span>Smooth drag interactions</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-green-400">✓</span>
                    <span>Mouse and touch support</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-green-400">✓</span>
                    <span>Responsive design</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-green-400">✓</span>
                    <span>Visual feedback on drag</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-green-400">✓</span>
                    <span>Reusable component</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-green-400">✓</span>
                    <span>Premium animations</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <footer className="relative z-10 border-t border-white/5 py-3 sm:py-4 w-full">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10 w-full">
          <div className="flex flex-col items-center gap-1.5 text-center text-sm text-gray-400">
            <p>
              Image Slider Demo -{" "}
              <span className="text-indigo-400 font-medium">
                AI-Powered Enhancement
              </span>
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
