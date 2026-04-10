'use client';

import { ReactNode } from 'react';
import { Button } from '@/components/ui/Admin/Element/Button';

type AdminHeaderProps = {
  title: string;
  description?: string;
  linkText?: string;
  bgColor?: string;
  onLinkClick?: () => void;
  /** Optional extra content rendered to the right of the description (e.g. a badge) */
  badge?: ReactNode;
  buttonLabel?: string;
  buttonIcon?: ReactNode;
  /** Set false to hide the action button entirely */
  buttonShow?: boolean;
  onButtonClick?: () => void;
  /** Extra action buttons rendered alongside the primary button */
  secondaryActions?: ReactNode;
};

export function AdminHeader({
  title,
  description,
  linkText,
  bgColor,
  onLinkClick,
  badge,
  buttonLabel,
  buttonIcon,
  buttonShow = true,
  onButtonClick,
  secondaryActions,
}: AdminHeaderProps) {
  return (
    <div className={`w-full px-8 pt-6 pb-4 flex items-start justify-between gap-6 ${bgColor} border-b border-gray-200`}>
      {/* Left — title + description */}
      <div className="min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <h1 className="text-[27px] font-bold text-gray-900 leading-tight">{title}</h1>
          {badge}
        </div>
        {description && (
          <p className="mt-1 text-[15px] text-gray-600 leading-relaxed max-w-2xl">
            {description}
            {linkText && (
              <button
                type="button"
                onClick={onLinkClick}
                className="ml-1 text-[#1264a3] hover:underline focus:outline-none"
              >
                {linkText}
              </button>
            )}
          </p>
        )}
      </div>

      {/* Right — action buttons */}
      {(buttonShow || secondaryActions) && (
        <div className="flex items-center gap-2 shrink-0 pt-0.5">
          {secondaryActions}
          {buttonShow && buttonLabel && (
            <Button icon={buttonIcon} onClick={onButtonClick}>
              {buttonLabel}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
