import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { getTodayIsoDate } from '../utils/booking';

interface DateRangePickerProps {
  checkIn: string;
  checkOut: string;
  onChange: (checkIn: string, checkOut: string) => void;
  onClose?: () => void;
}

const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

function toIso(year: number, monthIndex: number, day: number): string {
  return `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

export function DateRangePicker({ checkIn, checkOut, onChange, onClose }: DateRangePickerProps) {
  const todayIso = getTodayIsoDate();
  const initialBase = checkIn
    ? new Date(`${checkIn}T00:00:00`)
    : new Date(`${todayIso}T00:00:00`);

  const [viewYear, setViewYear] = useState(initialBase.getFullYear());
  const [viewMonth, setViewMonth] = useState(initialBase.getMonth());

  const firstDayOfMonth = new Date(viewYear, viewMonth, 1);
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  // Monday = 0 ... Sunday = 6
  const startOffset = (firstDayOfMonth.getDay() + 6) % 7;

  const monthLabel = firstDayOfMonth.toLocaleDateString('en-GB', {
    month: 'long',
    year: 'numeric',
  });

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleDayClick = (iso: string) => {
    if (iso < todayIso) return;
    if (!checkIn || (checkIn && checkOut)) {
      onChange(iso, '');
      return;
    }
    if (iso <= checkIn) {
      onChange(iso, '');
    } else {
      onChange(checkIn, iso);
    }
  };

  const cells: (number | null)[] = [
    ...Array.from({ length: startOffset }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <div className="bg-[#F8F6F2] text-[#30242B] border border-[#30242B]/15 p-4 w-full max-w-xs shadow-lg">
      <div className="flex items-center justify-between mb-3">
        <button
          type="button"
          onClick={handlePrevMonth}
          aria-label="Previous month"
          className="w-9 h-9 flex items-center justify-center text-[#30242B] hover:bg-[#F1E9E0] transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <span className="font-display text-base font-medium">{monthLabel}</span>
        <button
          type="button"
          onClick={handleNextMonth}
          aria-label="Next month"
          className="w-9 h-9 flex items-center justify-center text-[#30242B] hover:bg-[#F1E9E0] transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center mb-1.5">
        {WEEKDAYS.map((wd) => (
          <span key={wd} className="text-[11px] font-medium text-[#393438]/65 py-1">
            {wd}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {cells.map((day, idx) => {
          if (!day) {
            return <span key={`empty-${idx}`} className="h-9" />;
          }
          const iso = toIso(viewYear, viewMonth, day);
          const isPast = iso < todayIso;
          const isStart = iso === checkIn;
          const isEnd = iso === checkOut;
          const isInRange = Boolean(checkIn && checkOut && iso > checkIn && iso < checkOut);

          return (
            <button
              key={iso}
              type="button"
              disabled={isPast}
              onClick={() => handleDayClick(iso)}
              aria-label={iso}
              className={`h-9 text-xs tabular-nums transition-colors ${
                isPast
                  ? 'text-[#393438]/30 cursor-not-allowed'
                  : isStart || isEnd
                    ? 'bg-[#30242B] text-[#F1E9E0] font-medium'
                    : isInRange
                      ? 'bg-[#B58F85]/25 text-[#30242B]'
                      : 'text-[#30242B] hover:bg-[#F1E9E0]'
              }`}
            >
              {day}
            </button>
          );
        })}
      </div>

      <div className="mt-3 pt-3 border-t border-[#30242B]/10 flex items-center justify-between gap-2 text-xs">
        <button
          type="button"
          onClick={() => onChange('', '')}
          className="text-[#393438] hover:text-[#30242B] underline underline-offset-4 py-1"
        >
          Clear dates
        </button>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1.5 bg-[#30242B] text-[#F1E9E0] hover:bg-[#393438] transition-colors whitespace-nowrap"
          >
            Done
          </button>
        )}
      </div>
    </div>
  );
}
