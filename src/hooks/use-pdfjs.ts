/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState } from "react";

interface PdfJsState {
  pdfjs: any | null;
  loading: boolean;
  error: Error | null;
}

export function usePdfJs() {
  const [state, setState] = useState<PdfJsState>(() => {
    if (typeof window !== "undefined" && (window as any).pdfjsLib) {
      const pdfjsLib = (window as any).pdfjsLib;
      pdfjsLib.GlobalWorkerOptions.workerSrc =
        "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
      return {
        pdfjs: pdfjsLib,
        loading: false,
        error: null,
      };
    }
    return {
      pdfjs: null,
      loading: true,
      error: null,
    };
  });

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    // If already loaded in the global window object, we've already initialized it in the useState callback.
    if ((window as any).pdfjsLib) {
      return;
    }

    // Check if the script is already being loaded by another instance
    let script = document.getElementById("pdfjs-script") as HTMLScriptElement;

    const handleLoad = () => {
      const pdfjsLib = (window as any).pdfjsLib;
      if (pdfjsLib) {
        pdfjsLib.GlobalWorkerOptions.workerSrc =
          "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
        setState({
          pdfjs: pdfjsLib,
          loading: false,
          error: null,
        });
      } else {
        setState({
          pdfjs: null,
          loading: false,
          error: new Error("pdfjsLib was not found on window object after load"),
        });
      }
    };

    const handleError = () => {
      setState({
        pdfjs: null,
        loading: false,
        error: new Error("Failed to load PDF.js script from CDN"),
      });
    };

    if (!script) {
      script = document.createElement("script");
      script.id = "pdfjs-script";
      script.src = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
      script.async = true;
      document.body.appendChild(script);
    }

    script.addEventListener("load", handleLoad);
    script.addEventListener("error", handleError);

    // If pdfjsLib is already loaded by the time we added listeners, call handleLoad immediately
    if ((window as any).pdfjsLib) {
      handleLoad();
    }

    return () => {
      if (script) {
        script.removeEventListener("load", handleLoad);
        script.removeEventListener("error", handleError);
      }
    };
  }, []);

  return state;
}
