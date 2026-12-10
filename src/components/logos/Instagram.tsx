import type { SVGProps } from "react";

const Instagram = (props: SVGProps<SVGSVGElement>) => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        {...props}
    >
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4.5" />
        <circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" />
    </svg>
);

export default Instagram;