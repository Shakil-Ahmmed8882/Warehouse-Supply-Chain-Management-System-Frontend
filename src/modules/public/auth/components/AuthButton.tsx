import type { ComponentProps } from "react";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { cn } from "@/lib/cn";

// The one pink button of a signed-out page. Large and bold, so white stays readable on the pink.
export function AuthButton(props: ComponentProps<typeof BaseButton>) {
  const { className, ...rest } = props;
  return (
    <BaseButton
      size="lg"
      className={cn("w-full px-4 text-lg font-bold sm:text-xl", className)}
      {...rest}
    />
  );
}
