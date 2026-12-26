import { TruckMark } from "@/components/art/TruckMark";
import { cn } from "@/lib/cn";

// The colours for each background. On our own pink the pink parts turn white, so nothing of the
// truck disappears.
const tones = {
  light: { name: "text-ink", first: "fill-primary", second: "fill-ink", wheel: "stroke-ink" },
  dark: {
    name: "text-canvas",
    first: "fill-primary",
    second: "fill-canvas",
    wheel: "stroke-canvas",
  },
  brand: { name: "text-on-primary", first: "fill-canvas", second: "fill-ink", wheel: "stroke-ink" },
};

type TLogoProps = {
  tone?: keyof typeof tones;
  // "lg" grows on a computer, for a page that opens with the logo.
  size?: "md" | "lg";
  // Only the truck, where the name has no room. The name is still read aloud.
  isMarkOnly?: boolean;
};

// The truck and the name. Without the name it is only read aloud.
export function Logo(props: TLogoProps) {
  const { tone = "light", size = "md", isMarkOnly = false } = props;
  const colors = tones[tone];
  const isLarge = size === "lg";

  return (
    <span className={cn("flex items-center gap-2", isLarge && "lg:gap-4", colors.name)}>
      <TruckMark
        first={colors.first}
        second={colors.second}
        wheel={colors.wheel}
        className={cn("w-14", isLarge && "lg:w-24")}
      />
      <span
        className={cn(
          "text-display-sm font-bold tracking-tight",
          isLarge && "lg:text-4xl",
          isMarkOnly && "sr-only",
        )}
      >
        StockFlow
      </span>
    </span>
  );
}
