import React from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  Lock,
  Menu,
  Moon,
  MousePointerClick,
  MoveHorizontal,
  Sun,
  X,
} from 'lucide-react';

export function SunIcon({ size = 18 }) {
  return <Sun size={size} strokeWidth={1.7} aria-hidden="true" />;
}

export function MoonIcon({ size = 18 }) {
  return <Moon size={size} strokeWidth={1.7} aria-hidden="true" />;
}

export function ArrowLeftIcon({ size = 18 }) {
  return <ArrowLeft size={size} strokeWidth={1.7} aria-hidden="true" />;
}

export function ArrowRightIcon({ size = 18 }) {
  return <ArrowRight size={size} strokeWidth={1.7} aria-hidden="true" />;
}

export function ArrowDownIcon({ size = 16 }) {
  return <ArrowDown size={size} strokeWidth={1.7} aria-hidden="true" />;
}

export function ExternalLinkIcon({ size = 16 }) {
  return <ExternalLink size={size} strokeWidth={1.7} aria-hidden="true" />;
}

export function CopyIcon({ size = 16 }) {
  return <Copy size={size} strokeWidth={1.7} aria-hidden="true" />;
}

export function CheckIcon({ size = 16 }) {
  return <Check size={size} strokeWidth={2} aria-hidden="true" />;
}

export function DragIcon({ size = 16 }) {
  return <MoveHorizontal size={size} strokeWidth={1.7} aria-hidden="true" />;
}

export function MenuIcon({ size = 20 }) {
  return <Menu size={size} strokeWidth={1.7} aria-hidden="true" />;
}

export function CloseIcon({ size = 20 }) {
  return <X size={size} strokeWidth={1.7} aria-hidden="true" />;
}

export function ChevronDownIcon({ size = 16 }) {
  return <ChevronDown size={size} strokeWidth={1.7} aria-hidden="true" />;
}

export function InteractIcon({ size = 14 }) {
  return <MousePointerClick size={size} strokeWidth={1.7} aria-hidden="true" />;
}

export function LockIcon({ size = 14 }) {
  return <Lock size={size} strokeWidth={1.7} aria-hidden="true" />;
}

export function InstagramLogo({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.1" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function GitHubLogo({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.88-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.36-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05a9.4 9.4 0 0 1 5 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}

export function WhatsAppLogo({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91A9.85 9.85 0 0 0 19.05 4.9 9.85 9.85 0 0 0 12.04 2Zm5.8 14.08c-.24.68-1.42 1.3-1.97 1.38-.51.07-1.14.11-1.84-.12-.42-.14-.97-.32-1.67-.62-2.94-1.27-4.85-4.24-5-4.43-.15-.2-1.2-1.59-1.2-3.04 0-1.44.76-2.16 1.03-2.45.27-.3.59-.37.78-.37h.56c.18 0 .42-.07.66.5.24.58.83 2.02.9 2.16.07.15.12.32.02.52-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.3.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.36 1.46.3.15.47.12.64-.07.17-.2.74-.86.94-1.15.2-.3.39-.25.66-.15.27.1 1.72.81 2.01.96.3.15.49.22.56.34.08.13.08.71-.17 1.39Z" />
    </svg>
  );
}

export function BrandLogo({ name, size = 22 }) {
  const key = String(name || '').toLowerCase();

  if (key === 'canva') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
        <defs>
          <linearGradient id="canvaGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#00C4CC" />
            <stop offset="100%" stopColor="#7D2AE8" />
          </linearGradient>
        </defs>
        <circle cx="12" cy="12" r="11" fill="url(#canvaGrad)" />
        <path
          d="M15.4 14.3c-.6 1.4-1.9 2.4-3.6 2.4-2.4 0-3.9-1.9-3.9-4.5 0-3 1.9-5.2 4.6-5.2 1.6 0 2.9.8 3.2 2.1l-1.9.7c-.2-.6-.7-1-1.4-1-1.5 0-2.4 1.4-2.4 3.4 0 1.7.8 2.8 2.1 2.8.8 0 1.4-.4 1.7-1.1l1.6.4Z"
          fill="#F0EFEA"
        />
      </svg>
    );
  }

  if (key === 'figma') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
        <path d="M8.5 2H12v6.67H8.5a3.33 3.33 0 1 1 0-6.67Z" fill="#F24E1E" />
        <path d="M12 2h3.5a3.33 3.33 0 1 1 0 6.67H12V2Z" fill="#FF7262" />
        <path d="M12 12a3.33 3.33 0 1 1 6.67 0 3.33 3.33 0 0 1-6.67 0Z" fill="#1ABCFE" />
        <path d="M5.17 18.67A3.33 3.33 0 0 1 8.5 15.33H12v3.34a3.33 3.33 0 1 1-6.83 0Z" fill="#0ACF83" />
        <path d="M5.17 12A3.33 3.33 0 0 1 8.5 8.67H12v6.66H8.5A3.33 3.33 0 0 1 5.17 12Z" fill="#A259FF" />
      </svg>
    );
  }

  if (key === 'react') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.7" stroke="#61DAFB" strokeWidth="1.35" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.7" stroke="#61DAFB" strokeWidth="1.35" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.7" stroke="#61DAFB" strokeWidth="1.35" transform="rotate(120 12 12)" />
      </svg>
    );
  }

  if (key === 'tailwind') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="#38BDF8" aria-hidden="true">
        <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.61 7.15 14.5 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35C8.39 16.85 9.5 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.61 13.15 9.5 12 7 12Z" />
      </svg>
    );
  }

  if (key === 'vite') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
        <path d="M21.2 4.3 12.6 19.7a.7.7 0 0 1-1.2 0L2.8 4.3a.7.7 0 0 1 .7-1l8.5 1.5 8.5-1.5a.7.7 0 0 1 .7 1Z" fill="#646CFF" />
        <path d="M16.1 2.2 10 3.4l-.6 8.3 2.7-.6-.8 4.9 4.5-6.6-2.4.5 2.7-7.7Z" fill="#FFCA28" />
      </svg>
    );
  }

  if (key === 'vercel') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 3L22 20H2L12 3Z" />
      </svg>
    );
  }

  if (key === 'javascript') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="2" fill="#F7DF1E" />
        <path d="M13.2 17.6c.4.7.9 1.2 1.8 1.2.8 0 1.3-.4 1.3-.9 0-.7-.5-.9-1.4-1.3l-.5-.2c-1.4-.6-2.3-1.3-2.3-2.9 0-1.4 1.1-2.5 2.8-2.5 1.2 0 2.1.4 2.7 1.5l-1.5.9c-.3-.6-.7-.8-1.2-.8-.6 0-.9.3-.9.8 0 .5.3.8 1.1 1.1l.5.2c1.6.7 2.5 1.4 2.5 3 0 1.7-1.4 2.7-3.2 2.7-1.8 0-2.9-.8-3.5-2l1.8-1ZM7.2 17.8c.3.5.6.9 1.2.9.6 0 1-.2 1-1.2v-6.3h1.9v6.4c0 2-1.2 2.9-2.9 2.9-1.6 0-2.5-.8-2.9-1.8l1.7-.9Z" fill="#111113" />
      </svg>
    );
  }

  if (key === 'html') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 3h16l-1.5 16.5L12 21.5 5.5 19.5 4 3Z" fill="#E34F26" />
        <path d="M12 4.5v15.4l5.2-1.5L18.4 4.5H12Z" fill="#EF652A" />
        <path d="M7.3 7.5h9.4l-.2 2.1H9.5l.2 2.1h6.6l-.6 6-3.7 1-3.7-1-.2-2.7h2l.1 1.2 1.8.5 1.8-.5.2-2.4H7.8l-.5-6.3Z" fill="#F0EFEA" />
      </svg>
    );
  }

  if (key === 'css') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 3h16l-1.5 16.5L12 21.5 5.5 19.5 4 3Z" fill="#1572B6" />
        <path d="M12 4.5v15.4l5.2-1.5L18.4 4.5H12Z" fill="#33A9DC" />
        <path d="M7.3 7.5h9.4l-.4 4.2-.6 6-3.7 1-3.7-1-.2-2.7h2l.1 1.2 1.8.5 1.8-.5.2-2.4H8.2l-.2-2h6.3l.2-1.6H7.5l-.2-2.7Z" fill="#F0EFEA" />
      </svg>
    );
  }

  if (key === 'git') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
        <path d="M21.4 11.2 12.8 2.6a1.1 1.1 0 0 0-1.6 0L9.4 4.4l2.2 2.2a1.3 1.3 0 0 1 1.6 1.6l2.1 2.1a1.3 1.3 0 1 1-.8.8l-2-2v5.1a1.3 1.3 0 1 1-1.1 0V9a1.3 1.3 0 0 1-.7-1.7L8.5 5.1 2.6 11a1.1 1.1 0 0 0 0 1.6l8.6 8.6a1.1 1.1 0 0 0 1.6 0l8.6-8.4a1.1 1.1 0 0 0 0-1.6Z" fill="#F05032" />
      </svg>
    );
  }

  return null;
}
