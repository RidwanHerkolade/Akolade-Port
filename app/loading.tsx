"use client";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black">
      <div className="flex flex-col items-center gap-6">
        
        {/* Spinner */}
        <div className="h-14 w-14 animate-spin rounded-full border-4 border-white/10 border-t-[#8750f7] border-r-[#8750f7]" />

        {/* Text */}
        <p className="animate-pulse text-sm font-medium uppercase tracking-[0.35em] text-white/70">
          Ridwan Loading
        </p>

      </div>
    </div>
  );
}