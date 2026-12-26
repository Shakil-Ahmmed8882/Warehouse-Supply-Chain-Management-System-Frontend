import type { ReactNode } from "react";
import { Link } from "@/components/navigation/Link";
import { Logo } from "@/components/Logo";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";

type TAuthFrameProps = {
  headline: string;
  line?: string;
  // What stands on the road, from `RoadScene`. Leave it out while the page is still loading.
  scene?: ReactNode;
  children: ReactNode;
};

// Every signed-out page: the road on pink and the form on a white panel. On a phone the road is a
// short strip above the form and the headline is left out.
// Design: design-reference/sections/05-app-login-truck.md
export function AuthFrame(props: TAuthFrameProps) {
  const { headline, line, scene, children } = props;

  return (
    <main className="flex min-h-dvh flex-col bg-primary lg:flex-row">
      <aside className="relative flex shrink-0 flex-col overflow-hidden text-on-primary lg:sticky lg:top-0 lg:h-dvh lg:min-w-0 lg:flex-1">
        <Road />
        <div className="relative px-5 pt-5 lg:pt-12 lg:pr-24 lg:pl-16">
          <Link
            href="/"
            aria-label="StockFlow home"
            className="block w-fit rounded-xs focus-visible:outline-on-primary"
          >
            <Logo tone="brand" size="lg" />
          </Link>
          <div className="hidden pt-12 lg:block">
            <p className="text-auth text-balance">{headline}</p>
            <ShowIf condition={line !== undefined}>
              <p className="max-w-2xl pt-5 text-xl font-medium text-balance xl:text-2xl">{line}</p>
            </ShowIf>
          </div>
        </div>
        <div className="relative mb-14 h-24 lg:mt-8 lg:mr-12 lg:mb-19 lg:h-auto lg:min-h-0 lg:flex-1">
          {scene}
        </div>
      </aside>
      <section className="relative -mt-8 flex flex-1 flex-col rounded-t-xl bg-canvas px-5 py-10 sm:px-10 lg:mt-0 lg:-ml-12 lg:w-auth-panel lg:flex-none lg:rounded-none lg:rounded-l-panel lg:py-8">
        <div className="mx-auto flex w-full max-w-md flex-col gap-6 lg:my-auto">{children}</div>
      </section>
    </main>
  );
}

function Road() {
  return (
    <svg
      aria-hidden="true"
      className="absolute inset-x-0 bottom-0 h-14 w-full bg-ink stroke-canvas lg:h-19"
    >
      <line
        x2="100%"
        strokeWidth="5"
        strokeDasharray="64 64"
        className="translate-y-3 lg:translate-y-10"
      />
    </svg>
  );
}
