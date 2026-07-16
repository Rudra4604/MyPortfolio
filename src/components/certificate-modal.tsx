"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, ExternalLink, Loader2, X } from "lucide-react";
import { usePdfJs } from "@/hooks/use-pdfjs";

interface Certificate {
  title: string;
  issuer: string;
  year: string;
  pdfUrl: string;
  imageUrl?: string;
  date?: string;
}

interface CertificateModalProps {
  certificate: Certificate | null;
  onClose: () => void;
}

export default function CertificateModal({
  certificate,
  onClose,
}: CertificateModalProps) {
  const { pdfjs, loading: pdfjsLoading, error: pdfjsError } = usePdfJs();
  const [rendering, setRendering] = useState(false);
  const [renderError, setRenderError] = useState<string | null>(null);
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const previousActiveElement = useRef<HTMLElement | null>(null);

  // Store previous active element to restore focus on close
  useEffect(() => {
    if (certificate) {
      previousActiveElement.current = document.activeElement as HTMLElement;
    }
  }, [certificate]);

  // Lock scroll on background
  useEffect(() => {
    if (certificate) {
      const originalStyle = window.getComputedStyle(document.body).overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = originalStyle;
      };
    }
  }, [certificate]);

  // Handle Escape key to close
  useEffect(() => {
    if (!certificate) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [certificate, onClose]);

  // Focus trap implementation
  useEffect(() => {
    if (!certificate || !modalRef.current) return;

    const modalElement = modalRef.current;
    
    // Find focusable elements within the modal
    const getFocusableElements = () => {
      return Array.from(
        modalElement.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => {
        // Filter out hidden or disabled elements
        const style = window.getComputedStyle(el);
        return (
          style.display !== "none" &&
          style.visibility !== "hidden" &&
          !("disabled" in el && (el as HTMLButtonElement).disabled)
        );
      });
    };

    const focusableElements = getFocusableElements();
    if (focusableElements.length > 0) {
      // Focus the close button or first focusable element initially
      const closeBtn = modalElement.querySelector<HTMLElement>('[aria-label="Close modal"]');
      if (closeBtn) {
        closeBtn.focus();
      } else {
        focusableElements[0].focus();
      }
    }

    const handleTabKey = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;

      const elements = getFocusableElements();
      if (elements.length === 0) {
        e.preventDefault();
        return;
      }

      const firstElement = elements[0];
      const lastElement = elements[elements.length - 1];

      if (e.shiftKey) {
        // Shift + Tab (navigating backwards)
        if (document.activeElement === firstElement) {
          lastElement.focus();
          e.preventDefault();
        }
      } else {
        // Tab (navigating forwards)
        if (document.activeElement === lastElement) {
          firstElement.focus();
          e.preventDefault();
        }
      }
    };

    modalElement.addEventListener("keydown", handleTabKey);
    return () => {
      modalElement.removeEventListener("keydown", handleTabKey);
      // Restore focus to previous element when modal unmounts/closes
      if (previousActiveElement.current) {
        previousActiveElement.current.focus();
      }
    };
  }, [certificate]);

  // Render PDF to canvas when PDF.js is loaded
  useEffect(() => {
    if (!certificate || !pdfjs || certificate.imageUrl) return;

    let active = true;
    let renderTask: { cancel: () => void } | null = null;

    const renderPdfPage = async () => {
      setRendering(true);
      setRenderError(null);

      try {
        const loadingTask = pdfjs.getDocument(certificate.pdfUrl);
        const pdf = await loadingTask.promise;
        
        if (!active) return;

        const page = await pdf.getPage(1);
        if (!active) return;

        const canvas = canvasRef.current;
        if (!canvas) return;

        const context = canvas.getContext("2d");
        if (!context) {
          throw new Error("Failed to get 2D context for PDF rendering.");
        }

        // Render at a high scale for sharp text on retina screens, then scale down responsively via CSS
        const scale = 2.0;
        const viewport = page.getViewport({ scale });

        canvas.width = viewport.width;
        canvas.height = viewport.height;

        const renderContext = {
          canvasContext: context,
          viewport: viewport,
        };

        const task = page.render(renderContext);
        renderTask = task;
        await task.promise;

        if (active) {
          setRendering(false);
        }
      } catch (err) {
        if (active) {
          console.error("PDF rendering error:", err);
          const errorMessage =
            err instanceof Error ? err.message : "Failed to render PDF page.";
          setRenderError(errorMessage);
          setRendering(false);
        }
      }
    };

    renderPdfPage();

    return () => {
      active = false;
      if (renderTask) {
        try {
          renderTask.cancel();
        } catch {
          // Ignore cancellation errors
        }
      }
    };
  }, [certificate, pdfjs]);

  if (!certificate) return null;

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (backdropRef.current && e.target === backdropRef.current) {
      onClose();
    }
  };

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = certificate.pdfUrl;
    link.download = certificate.pdfUrl.split("/").pop() || "certificate.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const isLoading = certificate.imageUrl ? false : pdfjsLoading || rendering;
  const isError = !certificate.imageUrl && (pdfjsError || renderError);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Blurred/Dimmed Backdrop */}
        <motion.div
          ref={backdropRef}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={handleBackdropClick}
          className="fixed inset-0 bg-charcoal/40 backdrop-blur-md cursor-zoom-out"
        />

        {/* Modal Container */}
        <motion.div
          ref={modalRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ type: "spring", duration: 0.4, bounce: 0.15 }}
          className="relative w-full max-w-4xl bg-warm-beige border border-muted-brown/15 rounded-2xl shadow-2xl flex flex-col overflow-hidden max-h-[85vh] md:max-h-[90vh] z-10 noise-bg"
        >
          {/* Header */}
          <div className="px-6 py-4 border-b border-muted-brown/10 flex items-center justify-between bg-warm-white/70 backdrop-blur-xs">
            <div>
              <span className="text-[10px] uppercase tracking-widest text-subtle-gold font-bold">
                Credential Preview
              </span>
              <h3
                id="modal-title"
                className="text-lg font-bold text-charcoal font-sans"
              >
                {certificate.title}
              </h3>
              <p className="text-xs text-charcoal/60 mt-0.5">
                Issued by {certificate.issuer} ({certificate.date || certificate.year})
              </p>
            </div>
            
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="p-1.5 rounded-full text-charcoal/50 hover:text-charcoal hover:bg-muted-brown/10 transition-colors focus-visible:outline-2 focus-visible:outline-subtle-gold"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body / Preview Area */}
          <div className="flex-1 overflow-auto p-4 sm:p-6 flex items-center justify-center bg-soft-cream/40 min-h-[300px] sm:min-h-[450px] relative">
            {isLoading && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-warm-beige/80 z-10">
                <Loader2 className="w-8 h-8 text-subtle-gold animate-spin" />
                <span className="text-xs font-semibold text-charcoal/60 font-sans">
                  Loading certificate preview...
                </span>
              </div>
            )}

            {isError ? (
              <div className="text-center p-6 space-y-4 max-w-md">
                <p className="text-sm font-semibold text-charcoal/80">
                  We couldn&apos;t load the interactive preview of this certificate.
                </p>
                <p className="text-xs text-charcoal/50">
                  {pdfjsError?.message || renderError || "An error occurred during PDF rendering."}
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                  <a
                    href={certificate.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-bold text-warm-beige bg-muted-brown hover:bg-charcoal rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-subtle-gold"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Open Original PDF
                  </a>
                  <button
                    onClick={handleDownload}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-bold text-muted-brown border border-muted-brown/20 bg-warm-white hover:bg-muted-brown/5 rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-subtle-gold"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download PDF
                  </button>
                </div>
              </div>
            ) : certificate.imageUrl ? (
              /* Image Preview if available */
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={certificate.imageUrl}
                alt={`${certificate.title} certificate preview`}
                className="max-h-[60vh] object-contain shadow-md rounded-lg max-w-full"
                loading="lazy"
              />
            ) : (
              /* PDF rendered to Canvas */
              <div className="relative shadow-md border border-muted-brown/10 rounded-lg overflow-hidden max-w-full max-h-[60vh] bg-white">
                <canvas
                  ref={canvasRef}
                  className="max-w-full max-h-[60vh] h-auto w-auto object-contain block"
                />
              </div>
            )}
          </div>

          {/* Footer Controls */}
          <div className="px-6 py-4 border-t border-muted-brown/10 bg-warm-white/70 backdrop-blur-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <span className="text-xs text-charcoal/50 font-sans hidden sm:inline">
              First page preview. Use download to obtain the official document.
            </span>

            <div className="flex flex-wrap items-center gap-3 sm:justify-end">
              <a
                href={certificate.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-charcoal bg-muted-brown/10 hover:bg-muted-brown/25 rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-subtle-gold"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Open Original PDF
              </a>

              <button
                onClick={handleDownload}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-warm-beige bg-muted-brown hover:bg-charcoal rounded-lg transition-colors shadow-sm focus-visible:outline-2 focus-visible:outline-subtle-gold"
              >
                <Download className="w-3.5 h-3.5" />
                Download PDF
              </button>

              <button
                onClick={onClose}
                className="w-full sm:w-auto inline-flex items-center justify-center px-4 py-2.5 text-xs font-bold text-charcoal border border-muted-brown/25 bg-warm-white hover:bg-muted-brown/5 rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-subtle-gold"
              >
                Close
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
