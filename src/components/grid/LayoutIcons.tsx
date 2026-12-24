import React from "react";
import type { GridColumns } from "@/src/types/settings";

export const SideBySideIcon: React.FC = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect x="1" y="1" width="4" height="14" rx="1" opacity="0.9" />
    <rect x="6" y="1" width="4" height="14" rx="1" opacity="0.9" />
    <rect x="11" y="1" width="4" height="14" rx="1" opacity="0.9" />
  </svg>
);

export const GridLayoutIcon: React.FC = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect x="1" y="1" width="6" height="6" rx="1" opacity="0.9" />
    <rect x="9" y="1" width="6" height="6" rx="1" opacity="0.9" />
    <rect x="1" y="9" width="6" height="6" rx="1" opacity="0.9" />
    <rect x="9" y="9" width="6" height="6" rx="1" opacity="0.9" />
  </svg>
);

export const ColumnIcon: React.FC<{ columns: GridColumns }> = ({ columns }) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    {columns === 1 && <rect x="2" y="2" width="12" height="12" rx="1" opacity="0.9" />}
    {columns === 2 && (
      <>
        <rect x="1" y="2" width="6" height="12" rx="1" opacity="0.9" />
        <rect x="9" y="2" width="6" height="12" rx="1" opacity="0.9" />
      </>
    )}
    {columns === 3 && (
      <>
        <rect x="0.5" y="2" width="4" height="12" rx="0.5" opacity="0.9" />
        <rect x="6" y="2" width="4" height="12" rx="0.5" opacity="0.9" />
        <rect x="11.5" y="2" width="4" height="12" rx="0.5" opacity="0.9" />
      </>
    )}
    {columns === 4 && (
      <>
        <rect x="0" y="2" width="3" height="12" rx="0.5" opacity="0.9" />
        <rect x="4.33" y="2" width="3" height="12" rx="0.5" opacity="0.9" />
        <rect x="8.66" y="2" width="3" height="12" rx="0.5" opacity="0.9" />
        <rect x="13" y="2" width="3" height="12" rx="0.5" opacity="0.9" />
      </>
    )}
  </svg>
);
