import type { ComponentProps, ReactNode } from "react";
import { Link } from "@/components/navigation/Link";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";

// The underlined link of the signed-out pages.
export function TextLink(props: { href: string; children: ReactNode }) {
  return (
    <Link
      href={props.href}
      className="rounded-xs font-semibold underline underline-offset-4 hover:text-primary-text"
    >
      {props.children}
    </Link>
  );
}

// The same look for a small choice that stays on the page.
export function TextButton(props: Omit<ComponentProps<typeof BaseButton>, "className">) {
  return (
    <BaseButton
      variant="tertiary"
      className="h-auto self-center rounded-xs px-0 text-body-sm font-semibold underline underline-offset-4 hover:text-primary-text"
      {...props}
    />
  );
}
