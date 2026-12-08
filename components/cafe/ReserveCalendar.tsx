"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

type Props = {
  selectedDate: string;
  onSelectDate: (date: string) => void;
};

const WEEKDAYS = ["日", "月", "火", "水", "木", "金", "土"];

export function ReserveCalendar({ selectedDate, onSelectDate }: Props) {
  // 今日の日付（時刻を00:00:00にリセットして比較しやすくする）
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const initialDate = selectedDate ? new Date(selectedDate) : new Date();
  const [currentMonth, setCurrentMonth] = useState(
    new Date(initialDate.getFullYear(), initialDate.getMonth(), 1)
  );

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const firstDayOfWeek = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // 今月より前の月には戻れないようにする
  const isCurrentOrPastMonth =
    year < today.getFullYear() ||
    (year === today.getFullYear() && month <= today.getMonth());

  const prevMonth = () => {
    if (!isCurrentOrPastMonth) {
      setCurrentMonth(new Date(year, month - 1, 1));
    }
  };

  const nextMonth = () => setCurrentMonth(new Date(year, month + 1, 1));

  const formatDateStr = (day: number) => {
    const m = String(month + 1).padStart(2, "0");
    const d = String(day).padStart(2, "0");
    return `${year}-${m}-${d}`;
  };

  return (
    <div className="border border-amber-100 rounded-xl bg-amber-50/20 p-4">
      {/* カレンダーヘッダー */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-bold text-stone-800">
          {year}年 {month + 1}月
        </span>
        <div className="flex items-center gap-1">
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={prevMonth}
            disabled={isCurrentOrPastMonth}
            className="h-7 w-7 bg-white border-stone-200"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={nextMonth}
            className="h-7 w-7 bg-white border-stone-200"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* 曜日ヘッダー */}
      <div className="grid grid-cols-7 text-center text-xs font-medium mb-1">
        {WEEKDAYS.map((day, idx) => (
          <div
            key={day}
            className={`py-1 ${
              idx === 0 ? "text-red-500" : idx === 6 ? "text-blue-500" : "text-stone-500"
            }`}
          >
            {day}
          </div>
        ))}
      </div>

      {/* 日付グリッド */}
      <div className="grid grid-cols-7 gap-1">
        {/* 月初の空白 */}
        {Array.from({ length: firstDayOfWeek }).map((_, i) => (
          <div key={`empty-${i}`} className="h-9" />
        ))}

        {/* 各日付ボタン */}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const day = i + 1;
          const dateStr = formatDateStr(day);
          const cellDate = new Date(year, month, day);
          const isPast = cellDate < today;
          const isSelected = selectedDate === dateStr;
          const dayOfWeek = (firstDayOfWeek + i) % 7;

          return (
            <button
              key={dateStr}
              type="button"
              disabled={isPast}
              onClick={() => onSelectDate(dateStr)}
              className={`h-9 rounded-lg text-xs font-medium flex items-center justify-center transition ${
                isPast
                  ? "text-stone-300 cursor-not-allowed"
                  : isSelected
                    ? "bg-amber-700 text-white font-bold shadow-sm"
                    : dayOfWeek === 0
                      ? "text-red-600 hover:bg-amber-100/70 bg-white"
                      : dayOfWeek === 6
                        ? "text-blue-600 hover:bg-amber-100/70 bg-white"
                        : "text-stone-700 hover:bg-amber-100/70 bg-white"
              }`}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}
