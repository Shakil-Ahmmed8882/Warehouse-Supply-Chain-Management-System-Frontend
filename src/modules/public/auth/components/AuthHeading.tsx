import type { ReactNode } from "react";

type TAuthHeadingProps = {
  title: string;
  line?: ReactNode;
};

export function AuthHeading(props: TAuthHeadingProps) {
  const { title, line } = props;

  return (
    <div className="flex flex-col gap-2">
      <h1 className="text-3xl font-bold tracking-tight text-balance wrap-anywhere text-ink lg:text-4xl">
        {title}
      </h1>
      {line ? <p className="text-body-md text-pretty text-muted">{line}</p> : null}
    </div>
  );
}
