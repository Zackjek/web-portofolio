/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useRef, useState } from "react";
import type {
  PDFDocumentLoadingTask,
  RenderTask,
} from "pdfjs-dist";

type PreviewStatus = "idle" | "loading" | "ready" | "error";

const thumbnailCache = new Map<string, string>();
let renderQueue: Promise<void> = Promise.resolve();

function enqueueTask<T>(work: () => Promise<T>): Promise<T> {
  const next = renderQueue.then(work, work);
  renderQueue = next.then(
    () => undefined,
    () => undefined,
  );
  return next;
}

function PreviewPlaceholder({ failed }: { failed: boolean }) {
  return (
    <div className="accent-radial absolute inset-0 grid place-items-center">
      <div className="text-center">
        <svg
          className={`mx-auto h-12 w-12 ${
            failed ? "text-zinc-600" : "text-lime-300/75"
          }`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          aria-hidden="true"
        >
          <path d="M7 3h7l4 4v14H7z" />
          <path d="M14 3v5h5M9.5 15h5M9.5 18h3.5" />
        </svg>
        <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-600">
          {failed ? "Preview unavailable" : "Preparing preview"}
        </p>
      </div>
    </div>
  );
}

export default function PdfThumbnail({
  url,
  title,
}: {
  url: string;
  title: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cachedInitial = thumbnailCache.get(url) ?? null;
  const [dataUrl, setDataUrl] = useState<string | null>(cachedInitial);
  const [shouldLoad, setShouldLoad] = useState(Boolean(cachedInitial));
  const [status, setStatus] = useState<PreviewStatus>(
    cachedInitial ? "ready" : "idle",
  );

  useEffect(() => {
    if (thumbnailCache.has(url)) {
      setDataUrl(thumbnailCache.get(url) ?? null);
      setStatus("ready");
      return;
    }

    const container = containerRef.current;
    if (!container) return;

    if (!("IntersectionObserver" in window)) {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setShouldLoad(true);
        observer.disconnect();
      },
      { rootMargin: "240px" },
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [url]);

  useEffect(() => {
    if (!shouldLoad || thumbnailCache.has(url)) return;

    let cancelled = false;
    let loadingTask: PDFDocumentLoadingTask | null = null;
    let renderTask: RenderTask | null = null;

    setStatus("loading");

    void enqueueTask(async () => {
      if (cancelled) return;
      const existing = thumbnailCache.get(url);
      if (existing) {
        if (!cancelled) {
          setDataUrl(existing);
          setStatus("ready");
        }
        return;
      }

      try {
        const pdfjs = await import("pdfjs-dist");
        if (cancelled) return;

        pdfjs.GlobalWorkerOptions.workerSrc = new URL(
          "pdfjs-dist/build/pdf.worker.min.mjs",
          import.meta.url,
        ).toString();
        loadingTask = pdfjs.getDocument({ url });
        const pdfDoc = await loadingTask.promise;
        const page = await pdfDoc.getPage(1);
        if (cancelled) return;

        const container = containerRef.current;
        const width = Math.max(container?.clientWidth ?? 320, 320);
        const height = Math.max(container?.clientHeight ?? 240, 240);

        const baseViewport = page.getViewport({ scale: 1 });
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
        const coverScale = Math.max(
          width / baseViewport.width,
          height / baseViewport.height,
        );
        const viewport = page.getViewport({
          scale: coverScale * pixelRatio,
        });

        const canvas = document.createElement("canvas");
        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);

        renderTask = page.render({
          canvas,
          viewport,
          background: "rgb(255,255,255)",
        });
        await renderTask.promise;

        if (!cancelled) {
          const rendered = canvas.toDataURL("image/jpeg", 0.84);
          thumbnailCache.set(url, rendered);
          setDataUrl(rendered);
          setStatus("ready");
        }
        canvas.width = 0;
        canvas.height = 0;
      } catch (error) {
        if (
          cancelled ||
          (error instanceof Error && error.name === "RenderingCancelledException")
        ) {
          return;
        }
        console.error(`Unable to generate a PDF thumbnail for "${title}".`, error);
        if (!cancelled) setStatus("error");
      } finally {
        void loadingTask?.destroy();
      }
    });

    return () => {
      cancelled = true;
      renderTask?.cancel();
      void loadingTask?.destroy();
    };
  }, [shouldLoad, title, url]);

  return (
    <div ref={containerRef} className="relative h-full w-full bg-[#10171c]">
      {status !== "ready" && (
        <PreviewPlaceholder failed={status === "error"} />
      )}
      {dataUrl && (
        <img
          src={dataUrl}
          alt={`First page of ${title}`}
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      )}
    </div>
  );
}
