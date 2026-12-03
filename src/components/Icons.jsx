export function ArrowUpRight({ className = "w-4 h-4", strokeWidth = 1.6 }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      className={className}
      aria-hidden="true"
    >
      <path d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5" />
    </svg>
  );
}

export function ArrowDown({ className = "w-4 h-4", strokeWidth = 1.6 }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      className={className}
      aria-hidden="true"
    >
      <path d="M8 3.5V12.5M8 12.5L4 8.5M8 12.5L12 8.5" />
    </svg>
  );
}

export function ArrowRight({ className = "w-4 h-4", strokeWidth = 1.6 }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      className={className}
      aria-hidden="true"
    >
      <path d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12" />
    </svg>
  );
}