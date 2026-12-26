import { PackArt } from "@/components/art/PackArt";
import type { TArtProduct } from "@/components/art/ShopArt";
import { cn } from "@/lib/cn";
import { packKindOf, toneOf } from "@/lib/packArt";

type TWarehouseArtProps = {
  name: string;
  // The goods on the two shelves behind the open door, two packs of each.
  goods: TArtProduct[];
  className?: string;
};

const longestName = 16;

export function WarehouseArt(props: TWarehouseArtProps) {
  const { name, goods, className } = props;
  const packs = goods.slice(0, 4).flatMap((product) => [product, product]);
  const sign = name.length > longestName ? `${name.slice(0, longestName - 1).trimEnd()}…` : name;

  return (
    <svg viewBox="0 0 180 118" aria-hidden="true" className={cn("h-auto shrink-0", className)}>
      <path d="M0 118V42L90 0l90 42v76z" className="fill-ink" />
      <text
        x="90"
        y="38"
        textAnchor="middle"
        fontSize={sign.length > 11 ? 12 : 14}
        fontWeight="700"
        className="fill-canvas"
      >
        {sign}
      </text>
      <rect x="24" y="50" width="132" height="68" className="fill-canvas" />
      <rect x="24" y="81" width="132" height="4" className="fill-ink" />
      {packs.map((product, index) => (
        <svg key={index} x={30 + (index % 4) * 31} y={index < 4 ? 53 : 87} width="29" height="29">
          <PackArt
            kind={packKindOf(product.name, product.category ?? "")}
            className={cn("size-full", toneOf(product.name).art)}
          />
        </svg>
      ))}
    </svg>
  );
}
