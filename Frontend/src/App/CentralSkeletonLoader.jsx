import React from 'react';

/**
 * CentralSkeletonLoader
 * Centralized, high-performance Skeleton Loader component across all views.
 * Supports multiple layouts:
 * - 'tracking' / 'technician-tracking': Map canvas, telemetry HUD, status tracker, assigned card
 * - 'payment': Order summary, price breakdown, payment options, secure gateway card
 * - 'payment-success' / 'invoice': Verified badge, receipt details, plumber card, warranty card
 * - 'profile': User banner, stats counters, tab navigation, list placeholders
 * - 'dashboard': Technician welcome banner, active/emergency job hero, tab filters, job queue
 * - 'notification' / 'list': Notification cards list with price, service type, and action pills
 * - 'verify': Work verification form, checklist rows, signature/OTP boxes, action buttons
 * - 'card': General reusable skeleton cards
 */
export default function CentralSkeletonLoader({ type = 'card', count = 1, isTechnician = false }) {
  // ── TRACKING SKELETON (Customer & Technician Tracking Pages) ──
  if (type === 'tracking' || type === 'technician-tracking') {
    const accentColor = isTechnician || type === 'technician-tracking' ? 'orange' : 'cyan';

    return (
      <div className="min-h-screen bg-[#070E1A] text-white font-['Plus_Jakarta_Sans',sans-serif] pb-16 sm:pb-20 relative overflow-x-hidden w-full">
        {/* Ambient Glows */}
        <div className="fixed top-20 right-1/4 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />
        <div className="fixed bottom-20 left-10 w-[350px] h-[350px] bg-orange-500/5 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-4 sm:pt-6 space-y-4 sm:space-y-6 animate-pulse">
          {/* Top Bar Skeleton */}
          <div className="bg-[#0A1628]/85 border border-white/10 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-2">
              <div className="h-6 w-48 sm:w-64 bg-slate-800 rounded-lg" />
              <div className="h-3.5 w-36 sm:w-48 bg-slate-800/60 rounded" />
            </div>
            <div className="flex items-center gap-2">
              <div className="h-9 w-28 bg-slate-800/80 rounded-xl" />
              <div className="h-9 w-32 bg-slate-800/80 rounded-xl" />
            </div>
          </div>

          {/* Map Placeholder Skeleton */}
          <div className="relative w-full h-[280px] xs:h-[320px] sm:h-[400px] md:h-[480px] rounded-2xl sm:rounded-3xl bg-[#091322] border border-white/15 overflow-hidden flex flex-col items-center justify-center">
            {/* Top HUD Skeleton */}
            <div className="absolute top-3 inset-x-4 flex justify-center">
              <div className="h-8 w-72 max-w-[90%] bg-slate-800/90 rounded-full border border-white/10" />
            </div>

            {/* Radar Center Pulse */}
            <div className="relative flex items-center justify-center">
              <div className={`w-20 h-20 sm:w-28 sm:h-28 rounded-full border ${accentColor === 'orange' ? 'border-orange-500/20 bg-orange-500/5' : 'border-cyan-500/20 bg-cyan-500/5'} animate-ping`} />
              <div className={`absolute w-12 h-12 rounded-full border-2 ${accentColor === 'orange' ? 'border-orange-500 border-t-transparent' : 'border-cyan-400 border-t-transparent'} animate-spin`} />
            </div>

            <p className="mt-4 text-xs font-mono text-white/40 tracking-wider uppercase">
              Connecting Live GPS & Telemetry...
            </p>
          </div>

          {/* Details Grid Skeleton */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
            {/* Left 2 Cols: Status Timeline & Service Summary */}
            <div className="lg:col-span-2 space-y-4">
              <div className="bg-[#0A1628]/85 border border-white/10 rounded-2xl sm:rounded-3xl p-5 sm:p-6 space-y-5">
                <div className="h-5 w-44 bg-slate-800 rounded" />
                <div className="space-y-4 pt-1">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-7 h-7 rounded-full bg-slate-800 shrink-0" />
                      <div className="flex-1 space-y-2">
                        <div className="h-4 w-1/3 bg-slate-800 rounded" />
                        <div className="h-3 w-2/3 bg-slate-800/60 rounded" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#0A1628]/85 border border-white/10 rounded-2xl sm:rounded-3xl p-5 sm:p-6 space-y-3">
                <div className="h-4 w-32 bg-slate-800 rounded" />
                <div className="h-16 bg-slate-800/40 rounded-xl" />
              </div>
            </div>

            {/* Right 1 Col: Assigned Card Skeleton */}
            <div className="space-y-4">
              <div className="bg-[#0A1628]/85 border border-white/10 rounded-2xl sm:rounded-3xl p-5 sm:p-6 space-y-4">
                <div className="h-4 w-28 bg-slate-800 rounded" />
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-2xl bg-slate-800 shrink-0" />
                  <div className="space-y-2 flex-1">
                    <div className="h-4 w-3/4 bg-slate-800 rounded" />
                    <div className="h-3 w-1/2 bg-slate-800/60 rounded" />
                  </div>
                </div>
                <div className="h-11 bg-slate-800/60 rounded-xl" />
                <div className="h-10 bg-slate-800/40 rounded-xl" />
              </div>

              <div className="bg-[#070E1A]/85 border border-white/10 rounded-2xl p-4 text-center space-y-2">
                <div className="h-4 w-40 bg-slate-800 rounded mx-auto" />
                <div className="h-3 w-56 bg-slate-800/50 rounded mx-auto" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── PAYMENT PAGE SKELETON ──
  if (type === 'payment') {
    return (
      <div className="min-h-screen bg-[#070E1A] text-white font-['Plus_Jakarta_Sans',sans-serif] pb-12 sm:pb-20 relative overflow-x-hidden w-full">
        <div className="max-w-4xl mx-auto px-3 sm:px-5 md:px-6 pt-6 sm:pt-8 space-y-6 animate-pulse">
          {/* Header */}
          <div className="space-y-2">
            <div className="h-5 w-28 bg-slate-800/60 rounded-full" />
            <div className="h-8 w-64 bg-slate-800 rounded-xl" />
            <div className="h-3.5 w-48 bg-slate-800/50 rounded" />
          </div>

          {/* Service & Order Details Card */}
          <div className="bg-[#0A1628]/85 border border-white/10 rounded-2xl sm:rounded-3xl p-5 sm:p-7 space-y-5">
            <div className="flex justify-between items-center pb-4 border-b border-white/10">
              <div className="space-y-2">
                <div className="h-5 w-40 bg-slate-800 rounded" />
                <div className="h-3 w-52 bg-slate-800/60 rounded" />
              </div>
              <div className="h-7 w-24 bg-slate-800/80 rounded-xl" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="h-16 bg-slate-800/40 rounded-xl" />
              <div className="h-16 bg-slate-800/40 rounded-xl" />
            </div>

            <div className="h-20 bg-slate-800/30 rounded-xl" />
          </div>

          {/* Pricing & Checkout Options Card */}
          <div className="bg-[#0A1628]/85 border border-white/10 rounded-2xl sm:rounded-3xl p-5 sm:p-7 space-y-4">
            <div className="h-5 w-36 bg-slate-800 rounded" />
            <div className="space-y-2.5">
              <div className="flex justify-between">
                <div className="h-3.5 w-32 bg-slate-800/60 rounded" />
                <div className="h-3.5 w-16 bg-slate-800/60 rounded" />
              </div>
              <div className="flex justify-between">
                <div className="h-3.5 w-40 bg-slate-800/60 rounded" />
                <div className="h-3.5 w-16 bg-slate-800/60 rounded" />
              </div>
              <div className="pt-2 border-t border-white/10 flex justify-between">
                <div className="h-5 w-28 bg-slate-800 rounded" />
                <div className="h-6 w-24 bg-emerald-500/20 rounded-lg" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="h-14 bg-slate-800/50 rounded-xl" />
              <div className="h-14 bg-slate-800/50 rounded-xl" />
            </div>

            <div className="h-12 bg-slate-700/60 rounded-xl mt-4" />
          </div>
        </div>
      </div>
    );
  }

  // ── PAYMENT SUCCESS / INVOICE SKELETON ──
  if (type === 'payment-success' || type === 'invoice') {
    return (
      <div className="min-h-screen bg-[#070E1A] text-white font-['Plus_Jakarta_Sans',sans-serif] py-6 sm:py-12 md:py-16 px-3 sm:px-6 relative overflow-x-hidden w-full">
        <div className="relative z-10 max-w-3xl mx-auto space-y-4 sm:space-y-6 animate-pulse">
          {/* Success Badge Header */}
          <div className="text-center space-y-3 px-2">
            <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto rounded-full bg-emerald-500/20 border border-emerald-500/30" />
            <div className="h-4 w-44 bg-slate-800 rounded-full mx-auto" />
            <div className="h-7 w-60 bg-slate-700 rounded-lg mx-auto" />
            <div className="h-3 w-72 bg-slate-800/60 rounded mx-auto" />
          </div>

          {/* Invoice Card Skeleton */}
          <div className="bg-[#0A1628]/90 border border-white/10 rounded-2xl sm:rounded-3xl p-5 sm:p-8 space-y-6">
            <div className="flex justify-between items-center pb-4 border-b border-white/10">
              <div className="space-y-2">
                <div className="h-3 w-28 bg-slate-800 rounded" />
                <div className="h-4 w-44 bg-slate-700 rounded" />
                <div className="h-3 w-36 bg-slate-800/60 rounded" />
              </div>
              <div className="space-y-2 text-right">
                <div className="h-3 w-16 bg-slate-800 rounded ml-auto" />
                <div className="h-8 w-24 bg-emerald-500/20 rounded-lg ml-auto" />
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="h-4 w-36 bg-slate-800 rounded" />
              <div className="h-20 bg-slate-800/50 rounded-xl" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="h-24 bg-slate-800/40 rounded-xl" />
              <div className="h-24 bg-slate-800/40 rounded-xl" />
            </div>

            <div className="h-16 bg-slate-800/30 rounded-xl" />

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <div className="h-11 bg-slate-800/70 rounded-xl flex-1" />
              <div className="h-11 bg-slate-800/40 rounded-xl flex-1" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── CUSTOMER PROFILE SKELETON ──
  if (type === 'profile') {
    return (
      <div className="min-h-screen bg-[#070E1A] text-white font-['Plus_Jakarta_Sans',sans-serif] pb-16 sm:pb-24 relative overflow-x-hidden w-full">
        <div className="max-w-6xl mx-auto px-3.5 sm:px-6 pt-6 sm:pt-8 space-y-6 animate-pulse">
          {/* Profile Hero Header */}
          <div className="bg-[#0A1628]/85 border border-white/10 rounded-2xl sm:rounded-3xl p-5 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-slate-800 border border-white/10 shrink-0" />
              <div className="space-y-2">
                <div className="h-6 w-48 bg-slate-700 rounded-lg" />
                <div className="h-3.5 w-36 bg-slate-800/70 rounded" />
                <div className="h-3 w-44 bg-slate-800/50 rounded" />
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <div className="h-10 w-28 bg-slate-800/80 rounded-xl" />
              <div className="h-10 w-24 bg-slate-800/60 rounded-xl" />
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-[#0A1628]/80 border border-white/10 rounded-xl sm:rounded-2xl p-4 space-y-2">
                <div className="h-3 w-20 bg-slate-800 rounded" />
                <div className="h-6 w-16 bg-slate-700 rounded" />
              </div>
            ))}
          </div>

          {/* Nav Tabs */}
          <div className="flex items-center gap-2 border-b border-white/10 pb-3">
            <div className="h-9 w-32 bg-slate-800 rounded-xl" />
            <div className="h-9 w-32 bg-slate-800/50 rounded-xl" />
            <div className="h-9 w-32 bg-slate-800/50 rounded-xl" />
          </div>

          {/* Booking Cards Stack */}
          <div className="space-y-4">
            {[1, 2].map((i) => (
              <div key={i} className="bg-[#0A1628]/85 border border-white/10 rounded-2xl p-5 sm:p-6 space-y-3">
                <div className="flex justify-between items-center">
                  <div className="h-5 w-44 bg-slate-800 rounded" />
                  <div className="h-6 w-20 bg-slate-800/70 rounded-full" />
                </div>
                <div className="h-3.5 w-72 bg-slate-800/60 rounded" />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  <div className="h-12 bg-slate-800/40 rounded-xl" />
                  <div className="h-12 bg-slate-800/40 rounded-xl" />
                  <div className="h-12 bg-slate-800/40 rounded-xl" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ── TECHNICIAN DASHBOARD SKELETON ──
  if (type === 'dashboard') {
    return (
      <div className="min-h-screen bg-[#070E1A] text-white font-['Plus_Jakarta_Sans',sans-serif] pb-16 sm:pb-24 relative overflow-x-hidden w-full">
        {/* Top Header Bar */}
        <header className="bg-[#0A1628]/85 border-b border-white/10 py-3 sm:py-4 px-4 sm:px-6 animate-pulse">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-800" />
              <div className="space-y-1.5">
                <div className="h-4 w-36 bg-slate-700 rounded" />
                <div className="h-3 w-28 bg-slate-800/60 rounded" />
              </div>
            </div>
            <div className="h-8 w-24 bg-slate-800 rounded-full" />
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-3.5 sm:px-6 pt-5 sm:pt-7 space-y-5 animate-pulse">
          {/* Hero Job Banner Skeleton */}
          <div className="bg-[#0A1628]/90 border border-orange-500/20 rounded-2xl sm:rounded-3xl p-5 sm:p-7 space-y-4">
            <div className="flex items-center justify-between">
              <div className="h-6 w-48 bg-slate-800 rounded-lg" />
              <div className="h-6 w-28 bg-orange-500/20 rounded-full" />
            </div>
            <div className="h-4 w-3/4 bg-slate-800/60 rounded" />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="h-16 bg-slate-800/40 rounded-xl" />
              <div className="h-16 bg-slate-800/40 rounded-xl" />
              <div className="h-16 bg-slate-800/40 rounded-xl" />
            </div>
            <div className="h-12 bg-slate-700/60 rounded-xl mt-2" />
          </div>

          {/* Section Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-9 w-28 bg-slate-800/60 rounded-xl shrink-0" />
            ))}
          </div>

          {/* Job Queue List */}
          <div className="space-y-3.5">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-[#0A1628]/85 border border-white/10 rounded-2xl p-4 sm:p-5 space-y-3">
                <div className="flex justify-between items-center">
                  <div className="h-4 w-40 bg-slate-800 rounded" />
                  <div className="h-5 w-20 bg-slate-800/70 rounded-full" />
                </div>
                <div className="h-3.5 w-60 bg-slate-800/50 rounded" />
                <div className="h-10 bg-slate-800/40 rounded-xl" />
              </div>
            ))}
          </div>
        </main>
      </div>
    );
  }

  // ── TECHNICIAN NOTIFICATION / LIST SKELETON ──
  if (type === 'notification' || type === 'list') {
    return (
      <div className="min-h-screen bg-[#070E1A] text-white font-['Plus_Jakarta_Sans',sans-serif] pb-16 sm:pb-24 relative overflow-x-hidden w-full">
        {/* Top Bar */}
        <header className="bg-[#0A1628]/85 border-b border-white/10 py-3 sm:py-4 px-4 sm:px-6 animate-pulse">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-8 w-24 bg-slate-800 rounded-xl" />
              <div className="h-5 w-40 bg-slate-700 rounded" />
            </div>
            <div className="h-8 w-20 bg-slate-800/60 rounded-xl" />
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-3.5 sm:px-6 pt-5 sm:pt-7 space-y-4 animate-pulse">
          {Array.from({ length: count || 3 }).map((_, idx) => (
            <div
              key={idx}
              className="bg-[#0A1628]/85 border border-white/10 rounded-2xl sm:rounded-3xl p-4 sm:p-6 space-y-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/20 shrink-0" />
                  <div className="space-y-1.5">
                    <div className="h-4 w-48 sm:w-64 bg-slate-800 rounded" />
                    <div className="h-3 w-36 bg-slate-800/60 rounded" />
                  </div>
                </div>
                <div className="h-6 w-24 bg-slate-800/80 rounded-full" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="h-16 bg-slate-800/40 rounded-xl" />
                <div className="h-16 bg-slate-800/40 rounded-xl" />
              </div>

              <div className="h-14 bg-slate-800/30 rounded-xl" />

              <div className="flex gap-3 pt-1">
                <div className="h-11 bg-orange-500/20 rounded-xl flex-1" />
                <div className="h-11 bg-slate-800/60 rounded-xl w-28" />
              </div>
            </div>
          ))}
        </main>
      </div>
    );
  }

  // ── VERIFY WORK SKELETON ──
  if (type === 'verify') {
    return (
      <div className="min-h-screen bg-[#070E1A] text-white font-['Plus_Jakarta_Sans',sans-serif] pb-16 sm:pb-24 relative overflow-x-hidden w-full">
        <div className="max-w-5xl mx-auto px-3 sm:px-6 pt-6 sm:pt-8 space-y-6 animate-pulse">
          {/* Header Card */}
          <div className="bg-[#0A1628]/85 border border-white/10 rounded-2xl sm:rounded-3xl p-5 sm:p-7 space-y-4">
            <div className="h-6 w-1/3 bg-slate-800 rounded-lg" />
            <div className="h-4 w-1/2 bg-slate-800/60 rounded" />
            <div className="h-12 bg-slate-800/40 rounded-xl" />
          </div>

          {/* Form & Verification Details Card */}
          <div className="bg-[#0A1628]/85 border border-white/10 rounded-2xl sm:rounded-3xl p-5 sm:p-7 space-y-5">
            <div className="h-5 w-40 bg-slate-800 rounded" />
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-14 bg-slate-800/40 rounded-xl" />
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="h-28 bg-slate-800/40 rounded-xl" />
              <div className="h-28 bg-slate-800/40 rounded-xl" />
            </div>
            <div className="h-12 bg-emerald-500/20 rounded-xl mt-2" />
          </div>
        </div>
      </div>
    );
  }

  // ── DEFAULT / CARD SKELETON (Fallback / Modular Blocks) ──
  return (
    <div className="space-y-3.5 w-full animate-pulse">
      {Array.from({ length: count || 1 }).map((_, idx) => (
        <div
          key={idx}
          className="bg-[#0A1628]/85 border border-white/10 rounded-2xl p-4 sm:p-6 space-y-3.5 shadow-sm"
        >
          <div className="flex justify-between items-center">
            <div className="h-4 w-40 bg-slate-800 rounded" />
            <div className="h-4 w-20 bg-slate-800/60 rounded" />
          </div>
          <div className="h-3.5 w-3/4 bg-slate-800/50 rounded" />
          <div className="h-12 bg-slate-800/30 rounded-xl" />
        </div>
      ))}
    </div>
  );
}
