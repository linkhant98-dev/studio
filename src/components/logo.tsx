import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M15 7h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-2" />
      <path d="M9 7H7a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h2" />
      <path d="M12 17a3 3 0 0 0 3-3V8a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3z" />
    </svg>
  );
}
