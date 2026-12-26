import { cn } from "@/lib/cn";

const bars = [20, 23, 27, 29, 34, 37, 41, 44, 46, 51, 55];

// A hand scanner reading the barcode of a pack.
export function ScannerArt(props: { className?: string }) {
  const { className } = props;
  return (
    <svg viewBox="0 0 160 100" fill="none" aria-hidden="true" className={cn("h-auto", className)}>
      <path
        d="M104 14h36a10 10 0 0 1 10 10v8a10 10 0 0 1-10 10h-6l6 36a6 6 0 0 1-6 7h-8a6 6 0 0 1-6-5l-6-38h-10z"
        className="fill-canvas stroke-muted-soft"
      />
      <rect x="96" y="17" width="10" height="23" rx="3" className="fill-muted-soft" />
      <path d="M121 45l5 14" className="stroke-muted-soft" />
      <path d="M95 22L66 36M95 35L66 70" strokeDasharray="3 4" className="stroke-error-strong" />
      <rect
        x="12"
        y="22"
        width="52"
        height="66"
        rx="12"
        className="fill-canvas stroke-muted-soft"
      />
      <rect x="24" y="12" width="28" height="12" rx="4" className="fill-canvas stroke-muted-soft" />
      {bars.map((x, index) => (
        <path key={x} d={`M${x} 46v${index % 3 ? 20 : 24}`} className="stroke-muted" />
      ))}
      <path d="M14 57h48" className="stroke-error-strong" />
    </svg>
  );
}
