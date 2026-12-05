import React from 'react';

interface IconProps {
  className?: string;
}

/** Glossy parted seductive lips */
export function LipsIcon({className = 'w-5 h-5'}: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M2.5 12c2.2-2.6 4.7-4.5 6.8-4.5 1.3 0 2.1.7 2.7 1.4.6-.7 1.4-1.4 2.7-1.4 2.1 0 4.6 1.9 6.8 4.5-2.2 3.3-5.3 5.2-9.5 5.2S4.7 15.3 2.5 12Z" />
      <path d="M5.5 12.1c2.1.8 4.3 1.1 6.5 1.1s4.4-.3 6.5-1.1" />
      <path d="M9.5 14.7c.9.3 1.7.4 2.5.4s1.6-.1 2.5-.4" opacity="0.65" />
    </svg>
  );
}

/** Fetish stiletto high-heel silhouette (Modo Paseo) */
export function StilettoIcon({className = 'w-5 h-5'}: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4 5.5c2 2.2 4.2 5.4 6.4 8.2 1.8 2.3 4.8 3.2 9.6 3.5.7.1 1 .5 1 1 0 .7-.6 1.3-1.4 1.3h-6.6c-2.6 0-4.4-1.3-6.2-4.3L5.6 13" />
      <path d="M5.2 12.2 4.5 19.5" />
      <path d="M4 5.5c1.1-.6 2.3-.2 3 .9l3.1 4.4" />
    </svg>
  );
}

/** Corset lacing emblem (El Código / Fichas) */
export function CorsetIcon({className = 'w-5 h-5'}: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M6.5 4c2 2.5 2 5.5 0 8s-2 5.5 0 8" />
      <path d="M17.5 4c-2 2.5-2 5.5 0 8s2 5.5 0 8" />
      <path d="M7.5 6.5 16.5 11" />
      <path d="M16.5 6.5 7.5 11" />
      <path d="M7.5 13 16.5 17.5" />
      <path d="M16.5 13 7.5 17.5" />
      <circle cx="12" cy="19.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Velvet masquerade / seduction blindfold mask (Simulador / Coach) */
export function BlindfoldIcon({className = 'w-5 h-5'}: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M2.5 10.5c1.6-2.4 4.5-3.3 7-2.2.9.4 1.7 1.1 2.5 1.1s1.6-.7 2.5-1.1c2.5-1.1 5.4-.2 7 2.2.7 1.1.4 3.5-1.4 4.7-1.9 1.3-4.6 1.2-6.5-.2-.7-.5-1.1-.9-1.6-.9s-.9.4-1.6.9c-1.9 1.4-4.6 1.5-6.5.2-1.8-1.2-2.1-3.6-1.4-4.7Z" />
      <ellipse cx="7.8" cy="12" rx="2.1" ry="1.2" />
      <ellipse cx="16.2" cy="12" rx="2.1" ry="1.2" />
    </svg>
  );
}

/** Fetish keyhole & skeleton key (The Bible of Seduction / Libro) */
export function KeyholeBookIcon({className = 'w-5 h-5'}: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="4.5" y="2.8" width="15" height="18.4" rx="2.5" />
      <circle cx="12" cy="10.2" r="2.3" />
      <path d="M10.9 12.2 10.2 16.5h3.6l-.7-4.3" />
      <path d="M7.5 3v18" opacity="0.35" />
    </svg>
  );
}

/** Seductive devil-tail passion heart (Radio del Amor / Favoritos) */
export function PassionHeartIcon({className = 'w-5 h-5', filled = false}: IconProps & {filled?: boolean}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 20s-7-4.4-8.8-8.6C2 8.5 3.8 5.5 6.8 5.5c1.9 0 3.4 1 4.2 2.4.8-1.4 2.3-2.4 4.2-2.4 3 0 4.8 3 3.6 5.9C17 15.6 12 20 12 20Z" />
      <path d="M6.2 5.4 4.3 3.2" fill="none" />
      <path d="M17.8 5.4 19.7 3.2" fill="none" />
    </svg>
  );
}

/** Interlocked velvet cuffs (Progreso / Vínculo & Dominio) */
export function CuffsIcon({className = 'w-5 h-5'}: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="7.2" cy="14.2" r="4.2" />
      <circle cx="16.8" cy="9.8" r="4.2" />
      <path d="M10.5 11.4 13.5 12.6" />
      <circle cx="7.2" cy="14.2" r="1.4" opacity="0.55" />
      <circle cx="16.8" cy="9.8" r="1.4" opacity="0.55" />
    </svg>
  );
}

/** Silk tease feather (Escuela / Consejos) */
export function SilkFeatherIcon({className = 'w-5 h-5'}: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M20.2 3.8c-4.5.3-9.2 3.1-12.1 7.3L5 19l7.9-3.1c4.2-2.9 7-7.6 7.3-12.1Z" />
      <path d="M4 20 15.5 8.5" />
      <path d="M11 13h4.5" opacity="0.65" />
    </svg>
  );
}
