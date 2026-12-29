import logo from "../assets/app-icon.svg";

interface BookkeepingLogoProps {
  compact?: boolean;
  large?: boolean;
  /** Home header: the compact logo, very slightly bigger. */
  bigger?: boolean;
}

export function BookkeepingLogo({ compact = false, large = false, bigger = false }: BookkeepingLogoProps) {
  if (large) {
    return (
      <img
        src={logo}
        alt="Bookkeeping"
        className="w-full aspect-square max-w-[280px] object-contain drop-shadow-xl"
      />
    );
  }
  return (
    <img
      src={logo}
      alt="Bookkeeping"
      className={compact ? `${bigger ? "w-[46px] h-[46px]" : "w-[42px] h-[42px]"} relative left-3 object-contain flex-shrink-0` : "w-20 h-20 object-contain drop-shadow-md"}
    />
  );
}
