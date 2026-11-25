import { copy, facebookUrl, type Locale } from "@/lib/site";

export function FacebookLink({ lang, className = "" }: { lang: Locale; className?: string }) {
  return (
    <a className={`facebook-link ${className}`} href={facebookUrl} target="_blank" rel="noopener noreferrer"
      aria-label={`${copy[lang].facebook}${lang === "zh" ? "（在新标签页打开）" : " (opens in a new tab)"}`}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
        <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047v-2.66c0-3.026 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.97H15.83c-1.491 0-1.956.931-1.956 1.887v2.264h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073Z" />
      </svg>
      <span>{copy[lang].facebook} <span aria-hidden="true">↗</span></span>
    </a>
  );
}
