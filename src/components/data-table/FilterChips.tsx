import { cn } from "@/lib/cn";

export type TChip = {
  value: string;
  label: string;
  count?: number;
};

type TFilterChipsProps = {
  chips: TChip[];
  value: string;
  onChange: (value: string) => void;
  label: string;
};

// One choice at a time. The chosen chip is softly tinted; they scroll sideways on a phone.
export function FilterChips(props: TFilterChipsProps) {
  const { chips, value, onChange, label } = props;

  return (
    <div
      role="group"
      aria-label={label}
      className="-mx-1 scrollbar-none flex gap-2 overflow-x-auto px-1 py-1"
    >
      {chips.map((chip) => {
        const isOn = chip.value === value;
        return (
          <button
            key={chip.value}
            type="button"
            aria-pressed={isOn}
            onClick={() => onChange(chip.value)}
            className={cn(
              "inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-4 text-caption whitespace-nowrap transition-colors",
              isOn
                ? "border-transparent bg-primary-soft text-primary-text"
                : "border-hairline bg-canvas text-ink hover:bg-surface-soft",
            )}
          >
            {chip.label}
            {chip.count === undefined ? null : (
              <span className={cn("tabular-nums", isOn ? "text-primary-text" : "text-muted")}>
                {chip.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
