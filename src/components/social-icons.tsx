import type { SVGProps } from "react";

export function MediumIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <circle cx="6.7" cy="12" r="5.3" />
      <ellipse cx="15.7" cy="12" rx="2.7" ry="5" />
      <ellipse cx="20.75" cy="12" rx="1.05" ry="4.4" />
    </svg>
  );
}

export function QuoraIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 2.5C6.75 2.5 2.5 6.55 2.5 11.75c0 5.05 4.05 9.15 9.25 9.25 1.4 0 2.75-.3 3.95-.85.8 1.25 1.75 2.1 3.1 2.1 1.45 0 2.35-.95 2.7-2.25l-1.15-.4c-.25.55-.6.85-1.1.85-.7 0-1.2-.75-1.75-1.65 2.4-1.65 3.95-4.3 3.95-7.05C21.5 6.55 17.25 2.5 12 2.5zm0 16.4c-3.25 0-5.45-2.95-5.45-7.15S8.75 4.6 12 4.6s5.45 2.95 5.45 7.15c0 2.45-.75 4.5-1.95 5.75-.65-.95-1.45-1.75-2.7-1.75-1.3 0-2.25.85-2.6 1.85l1.1.45c.25-.45.6-.75 1.05-.75.65 0 1.15.6 1.65 1.45-.65.1-1.3.15-2 .15z" />
    </svg>
  );
}
