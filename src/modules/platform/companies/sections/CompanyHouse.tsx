import { cn } from "@/lib/cn";

type TCompanyHouseProps = { warehouses: number; suspended?: boolean; className?: string };

// A company is drawn as its working premises. The doors represent used warehouses (up to five
// visible; the actual count is always printed next to the drawing).
export function CompanyHouse(props: TCompanyHouseProps) {
  const { warehouses, suspended = false, className } = props;
  const doors = Math.min(5, Math.max(0, warehouses));
  return (
    <svg viewBox="0 0 240 116" className={cn("h-28 w-full", className)} aria-hidden="true">
      <rect x="8" y="106" width="224" height="4" rx="2" className="fill-hairline-soft" />
      <path
        d="M32 45 120 9l88 36v61H32z"
        className={suspended ? "fill-surface-strong" : "fill-primary-soft"}
      />
      <path
        d="M23 43 120 3l97 40-6 13-91-38-91 38z"
        className={suspended ? "fill-muted" : "fill-primary"}
      />
      <rect x="105" y="34" width="30" height="18" rx="3" className="fill-canvas" />
      {Array.from({ length: 5 }, (_, index) => (
        <g key={index}>
          <rect
            x={42 + index * 32}
            y="62"
            width="27"
            height="44"
            rx="3"
            className={index < doors && !suspended ? "fill-primary" : "fill-hairline"}
          />
          <path
            d={`M${45 + index * 32} 76 h21 M${45 + index * 32} 86 h21 M${45 + index * 32} 96 h21`}
            className="stroke-canvas"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>
      ))}
    </svg>
  );
}
