import { Check } from "lucide-react";
import React from "react";

const TIME_OPTIONS = [
  "8:00 AM", "8:30 AM", "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM",
  "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM",
  "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM",
  "5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM",
  "8:00 PM", "8:30 PM", "9:00 PM",
];

function TimeSelect({
  value, onChange, usedTimes, isOpen, onOpenChange, triggerClassName,
}: {
  value: string;
  onChange: (v: string) => void;
  usedTimes: Set<string>;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  triggerClassName?: string;
}) {
  const rootRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) {
        onOpenChange(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [isOpen, onOpenChange]);

  return (
    <div ref={rootRef} className="relative inline-block">
      <button
        type="button"
        onClick={() => onOpenChange(!isOpen)}
        className={`inline-flex items-center justify-between gap-1 rounded-sm bg-white text-xs font-medium shadow-none whitespace-nowrap ${
          isOpen ? "border-2 border-black" : "border border-slate-300"
        } ${triggerClassName ?? ""}`}
      >
        <span>{value}</span>
        <svg viewBox="0 0 12 12" className="h-3 w-3 fill-none stroke-current stroke-2">
          <path d="M2 4l4 4 4-4" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute left-0 top-full z-50 mt-1.5 flex w-[min(14rem,calc(100vw-2rem))] max-h-72 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-1 shadow-xl">
          <div className="flex-1 overflow-y-auto">
            {TIME_OPTIONS.map((t) => {
              const isUsed = usedTimes.has(t);
              const isSelected = value === t;

              if (isUsed) {
                return (
                  <div
                    key={t}
                    aria-disabled="true"
                    className="flex w-full cursor-not-allowed select-none items-center justify-between gap-2 rounded-xl px-3 py-2 text-sm text-slate-300"
                  >
                    <span className="flex-1">{t}</span>
                    <span className="text-xs text-slate-400">In use</span>
                  </div>
                );
              }

              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => {
                    onChange(t);
                    onOpenChange(false);
                  }}
                  className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-sm ${
                    isSelected
                      ? "bg-slate-100 font-semibold text-slate-900"
                      : "text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  <span className="flex-1">{t}</span>
                  {isSelected && <Check className="h-3.5 w-3.5" />}
                </button>
              );
            })}
          </div>
          <div className="border-t border-slate-100 px-3 py-2 text-xs text-slate-400">
            Times already in your hours are greyed out.
          </div>
        </div>
      )}
    </div>
  );
}

export default TimeSelect