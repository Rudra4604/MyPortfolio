import React from "react";

interface IconProps {
  className?: string;
}

export function GithubIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export function LinkedinIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function NextjsIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.892 18.066l-5.367-6.892v5.718H11.02V7.126h1.505l5.244 6.741V7.126h1.505v10.94h-1.382z" />
    </svg>
  );
}

export function ReactIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <ellipse cx="12" cy="12" rx="11" ry="4.2" transform="rotate(30 12 12)" />
      <ellipse cx="12" cy="12" rx="11" ry="4.2" transform="rotate(90 12 12)" />
      <ellipse cx="12" cy="12" rx="11" ry="4.2" transform="rotate(150 12 12)" />
      <circle cx="12" cy="12" r="2" fill="currentColor" />
    </svg>
  );
}

export function TypeScriptIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M22 0H2C.9 0 0 .9 0 2v20c0 1.1.9 2 2 2h20c1.1 0 2-.9 2-2V2c0-1.1-.9-2-2-2zM11.4 16.4c0 .8-.3 1.5-1 2-1 .7-2.3 1-3.7 1-1.3 0-2.4-.2-3.3-.7V16c.9.6 2 .9 3 .9.8 0 1.4-.2 1.8-.5s.5-.7.5-1.2c0-.4-.1-.8-.4-1-.3-.3-.8-.5-1.5-.8-1.1-.4-2-.9-2.5-1.4s-.8-1.2-.8-2.2c0-.9.3-1.6 1-2.2.8-.7 1.9-1 3.3-1 1.2 0 2.2.2 3 .6v2.7c-.8-.5-1.7-.8-2.6-.8-.6 0-1.1.1-1.4.4-.3.2-.4.5-.4.9 0 .4.1.7.4.9.3.2.8.5 1.7.8 1.2.4 2.1.9 2.6 1.4.6.7.8 1.4.8 2.2zm9.1-7.2H17.8v9.9h-3V9.2H12.1V6.5h8.4v2.7z" />
    </svg>
  );
}

export function PythonIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M11.954 0c-3.132 0-2.932 1.356-2.932 1.356l.012 1.408h2.96v.416H7.81s-3.565-.4-3.565 3.565v2.96s-.347 3.565 3.565 3.565h1.18v-1.66s.032-1.988 1.988-1.988h2.962c1.956 0 1.988-1.988 1.988-1.988V4.925c0-1.956-1.782-2.92-3.564-2.92h-1.96V1.356S13.988 0 11.954 0zM7.22 5.518a.74.74 0 1 1 0 1.48.74.74 0 0 1 0-1.48zm4.734 12.964c3.132 0 2.932-1.356 2.932-1.356l-.012-1.408h-2.96v-.416H16.19s3.565.4 3.565-3.565v-2.96s.347-3.565-3.565-3.565h-1.18v1.66s-.032 1.988-1.988 1.988h-2.962c-1.956 0-1.988 1.988-1.988 1.988v3.102c0 1.956 1.782 2.92 3.564 2.92h1.96v.65s-.167 1.356 1.867 1.356zm4.734-2.556a.74.74 0 1 1 0-1.48.74.74 0 0 1 0 1.48z" />
    </svg>
  );
}

export function FlaskIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2v20M6 22h12M9.5 2h5M8 6h8M14 6l6 11.5A3 3 0 0 1 17.5 22h-11A3 3 0 0 1 4 17.5L10 6" />
    </svg>
  );
}

export function TailwindIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.518 15.026 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.282 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.537 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.482 8.976 12 6.001 12z" />
    </svg>
  );
}

export function DeloitteIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M1.745 15.228h3.332v3.314H1.745zm4.81 0h3.33v3.314h-3.33zm4.81 0h3.332v3.314h-3.332zm4.81 0h3.332v3.314h-3.332zm-14.43-4.81H5.08v3.314H1.745zm4.81 0h3.33v3.314h-3.33zm4.81 0h3.332v3.314h-3.332zm4.81 0h3.332v3.314h-3.332zm-14.43-4.81H5.08v3.313H1.745zm4.81 0h3.33v3.313h-3.33zm4.81 0h3.332v3.313h-3.332zm9.62 9.62c0-.916.742-1.657 1.657-1.657a1.657 1.657 0 1 1-1.657 1.657z" />
    </svg>
  );
}

export function JpmorganIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M2.4 20h3.6l1.2-6h5.4c3 0 4.8-1.8 4.8-4.8S15.6 4.4 12.6 4.4H4.8c-1.3 0-2.4 1.1-2.4 2.4V20zm12-10.8c0 1.2-.6 1.8-1.8 1.8H8.4l.6-3h3.6c1.2 0 1.8.6 1.8 1.2zm8.4-4.8h-2.4l-3.6 8.4-1.2-8.4h-2.4l2.4 13.2h2.4l2.4-7.2 2.4 7.2h2.4L22.8 4.4z" />
    </svg>
  );
}

export function JavaIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M2 19.5A1.5 1.5 0 0 0 3.5 21h13a1.5 1.5 0 0 0 1.5-1.5V18H2v1.5zM18 6h-2V3a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v11a4 4 0 0 0 4 4h6a4 4 0 0 0 4-4v-3h2a3 3 0 0 0 3-3V9a3 3 0 0 0-3-3zm1 3v1a1 1 0 0 1-1 1h-2V8h2a1 1 0 0 1 1 1z" />
    </svg>
  );
}

export function CppIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 8.5a3.5 3.5 0 1 0 0 7" />
      <path d="M16 12h3M17.5 10.5v3" />
      <path d="M20.5 12h3M22 10.5v3" />
    </svg>
  );
}

export function FlutterIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M14.314 0L2.3 12l3.604 3.604L21.7 0H14.314zM14.314 12L8.71 17.604l5.604 5.604h7.382l-5.604-5.604L21.7 12H14.314z" />
    </svg>
  );
}
