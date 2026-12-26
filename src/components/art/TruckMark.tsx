import { useId } from "react";
import { cn } from "@/lib/cn";

// The curve that splits the load into two containers.
const curve = "M112-5V24C112 43 98 50 79 50S46 57 46 76V105";
const wheels = [40, 194];

type TTruckMarkProps = {
  // Fill classes of the front container with the cab, and of the back container.
  first: string;
  second: string;
  // A stroke class.
  wheel: string;
  className?: string;
};

// The chosen mark (design-reference/sections/04-app-logo-painted-truck.md): a truck carrying two
// containers. Its gaps are cut out, not painted, so it sits on any background.
export function TruckMark(props: TTruckMarkProps) {
  const { first, second, wheel, className } = props;
  const id = useId();

  return (
    <svg
      viewBox="0 9 232 129"
      aria-hidden="true"
      className={cn("h-auto shrink-0 overflow-visible", className)}
    >
      <defs>
        <clipPath id={`${id}-first`}>
          <path d={`${curve}H-5V-5z`} />
        </clipPath>
        <mask id={`${id}-gaps`} maskUnits="userSpaceOnUse" x="0" y="0" width="232" height="150">
          <rect width="232" height="150" fill="white" />
          <g fill="none" stroke="black">
            <path d={curve} transform="translate(0 10)" strokeWidth="9" />
            <path d="M-5 43.5H162M-5 76.5H162" strokeWidth="5" />
          </g>
          <path d="M178 50H191.5L206 72H178z" fill="black" />
          {wheels.map((x) => (
            <circle key={x} cx={x} cy="118" r="19" fill="black" />
          ))}
        </mask>
      </defs>
      <g mask={`url(#${id}-gaps)`}>
        <g transform="translate(0 10)">
          <rect width="158" height="100" rx="12" className={second} />
          <rect width="158" height="100" rx="12" clipPath={`url(#${id}-first)`} className={first} />
        </g>
        <path
          d="M166 38H193A14 14 0 0 1 204.5 44L223 71A15 15 0 0 1 226 80V103A8 8 0 0 1 218 111H166z"
          className={first}
        />
      </g>
      {wheels.map((x) => (
        <circle key={x} cx={x} cy="118" r="11" fill="none" strokeWidth="9" className={wheel} />
      ))}
    </svg>
  );
}
