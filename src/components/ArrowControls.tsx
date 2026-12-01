"use client";

import Icon, { icons } from "./Icon";

type ArrowControlsProps = {
  onPrev?: () => void;
  onNext?: () => void;
};

/** Prev/next arrows used on the carousels (24px Xnix arrow, 10px gap). */
export default function ArrowControls({ onPrev, onNext }: ArrowControlsProps) {
  return (
    <div className="flex items-start gap-[10px]">
      <button type="button" aria-label="Previous" onClick={onPrev} className="rotate-180 cursor-pointer">
        <Icon {...icons.arrowRight} />
      </button>
      <button type="button" aria-label="Next" onClick={onNext} className="cursor-pointer">
        <Icon {...icons.arrowRight} />
      </button>
    </div>
  );
}
