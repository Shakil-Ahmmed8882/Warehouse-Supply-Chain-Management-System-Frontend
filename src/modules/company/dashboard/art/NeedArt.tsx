import { PackArt } from "@/components/art/PackArt";
import type { TArtProduct } from "@/components/art/ShopArt";
import { cn } from "@/lib/cn";
import { packKindOf, toneOf } from "@/lib/packArt";

// The pictures of the four facts under the banner. Their accent is the text colour around them, so
// a fact that needs nobody turns grey.

export function ClipboardArt() {
  return (
    <svg viewBox="0 0 56 56" aria-hidden="true" className="size-11">
      <rect x="9" y="8" width="38" height="46" rx="6" className="fill-ink" />
      <rect x="14" y="14" width="28" height="35" rx="2" className="fill-canvas" />
      <rect x="19" y="3" width="18" height="10" rx="4" fill="currentColor" />
      <path
        d="M20 31l6 6 11-12"
        fill="none"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BagArt() {
  return (
    <svg viewBox="0 0 56 56" aria-hidden="true" className="size-11">
      <path d="M9 18h38l3 31a5 5 0 0 1-5 5H11a5 5 0 0 1-5-5z" fill="currentColor" />
      <path
        d="M19 25v-9a9 9 0 0 1 18 0v9"
        fill="none"
        strokeWidth="4.5"
        strokeLinecap="round"
        className="stroke-ink"
      />
    </svg>
  );
}

// The day the first batch expires, on a tear-off calendar.
export function CalendarArt(props: { day: string }) {
  const { day } = props;
  return (
    <svg viewBox="0 0 56 56" aria-hidden="true" className="size-11">
      <rect x="5" y="7" width="46" height="45" rx="7" className="fill-canvas" />
      <path d="M5 21v-7a7 7 0 0 1 7-7h32a7 7 0 0 1 7 7v7z" className="fill-ink" />
      <rect x="15" y="2" width="5" height="10" rx="2" fill="currentColor" />
      <rect x="36" y="2" width="5" height="10" rx="2" fill="currentColor" />
      <text x="28" y="44" textAnchor="middle" fontSize="22" fontWeight="700" className="fill-ink">
        {day}
      </text>
    </svg>
  );
}

export function PacksArt(props: { products: TArtProduct[] }) {
  const { products } = props;
  if (products.length === 0) return <PackArt kind="box" className="size-9" />;
  return (
    <span className="flex items-end -space-x-2">
      {products.map((product) => (
        <PackArt
          key={product.name}
          kind={packKindOf(product.name, product.category ?? "")}
          className={cn("size-9", toneOf(product.name).art)}
        />
      ))}
    </span>
  );
}
