import type { ReactNode } from 'react';

interface DockButtonProps {
  /** SVG path contents rendered inside the shared 24×24 icon viewBox. */
  children: ReactNode;
  disabled?: boolean;
  isPopoverOpen?: boolean;
  /** Used as both the accessible name and the hover tooltip. */
  label: string;
  onClick: () => void;
  popoverId?: string;
}

export default function DockButton({
  children,
  disabled = false,
  isPopoverOpen,
  label,
  onClick,
  popoverId,
}: DockButtonProps) {
  return (
    <button
      className="dock__button"
      type="button"
      aria-controls={popoverId}
      aria-expanded={isPopoverOpen}
      aria-label={label}
      data-tooltip={label}
      disabled={disabled}
      onClick={onClick}
    >
      <svg className="dock__icon" viewBox="0 0 24 24" aria-hidden="true">
        {children}
      </svg>
    </button>
  );
}
