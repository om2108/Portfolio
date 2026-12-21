import type { IconType } from "react-icons";

// Power BI has no icon in react-icons, so this is a simple three-bar mark drawn as SVG
export const PowerBiIcon: IconType = () => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden>
    <rect x="3" y="11" width="4" height="10" rx="1.2" />
    <rect x="10" y="6" width="4" height="15" rx="1.2" />
    <rect x="17" y="2" width="4" height="19" rx="1.2" />
  </svg>
);
