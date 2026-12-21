export function MountainDivider({
  fill = "#ffffff",
  className = "",
  flip = false,
}: {
  fill?: string;
  className?: string;
  flip?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden leading-none pointer-events-none select-none ${
        flip ? "rotate-180" : ""
      } ${className}`}
    >
      <svg
        viewBox="0 0 1440 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="block w-full h-8 sm:h-12 md:h-14"
      >
        <path
          d="M0 44L140 20L275 46L445 14L610 42L790 12L960 40L1145 16L1310 38L1440 24V72H0V44Z"
          fill={fill}
          fillOpacity="0.28"
        />
        <path
          d="M0 54L190 28L365 56L560 22L745 50L930 26L1135 54L1325 32L1440 46V72H0V54Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}
