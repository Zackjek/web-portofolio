"use client";

import { DownloadIcon } from "@/components/Icons";

export default function PrintButton({ label = "Download PDF" }: { label?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print inline-flex items-center gap-2.5 rounded-full bg-lime-300 px-6 py-3.5 text-sm font-extrabold text-[#17140f] transition-transform hover:-translate-y-0.5"
    >
      <DownloadIcon className="h-4 w-4" />
      {label}
    </button>
  );
}
