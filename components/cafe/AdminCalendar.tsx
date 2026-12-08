"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Users, Trash2, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export type Reservation = {
  id: number;
  created_at: string;
  date: string;
  time: string;
  guests: string;
  name: string;
  email: string;
  phone: string;
  notes: string;
};

type Props = {
  reservations: Reservation[];
  onDelete: (id: number, name: string) => void;
};

const WEEKDAYS = ["日", "月", "火", "水", "木", "金", "土"];

export function AdminCalendar({ reservations, onDelete }: Props) {
  // 初期表示は予約データがある月、なければ今月
  const initialDate = reservations.length > 0 ? new Date(reservations[0].date) : new Date();
  const [currentMonth, setCurrentMonth] = useState(
    new Date(initialDate.getFullYear(), initialDate.getMonth(), 1)
  );
  const [selectedDate, setSelectedDate] = useState<string>(
    reservations.length > 0 ? reservations[0].date : new Date().toISOString().split("T")[0]
  );

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  // 月の最初の日と最後の日
  const firstDayOfWeek = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // 前月・翌月へ移動
  const prevMonth = () => setCurrentMonth(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentMonth(new Date(year, month + 1, 1));

  // YYYY-MM-DD 形式の文字列を生成
  const formatDateStr = (day: number) => {
    const m = String(month + 1).padStart(2, "0");
    const d = String(day).padStart(2, "0");
    return `${year}-${m}-${d}`;
  };

  // 日付ごとの予約をグループ化
  const reservationsByDate: Record<string, Reservation[]> = {};
  reservations.forEach((res) => {
    if (!reservationsByDate[res.date]) {
      reservationsByDate[res.date] = [];
    }
    reservationsByDate[res.date].push(res);
  });

  // 選択中の日の予約一覧
  const selectedDayReservations = reservationsByDate[selectedDate] || [];

  return (
    <div className="space-y-6">
      <Card className="border-stone-200 shadow-sm bg-white overflow-hidden">
        {/* カレンダーヘッダー（年月と移動ボタン） */}
        <CardHeader className="border-b border-stone-100 bg-stone-50/50 py-4 flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-bold text-stone-800">
            {year}年 {month + 1}月
          </CardTitle>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" onClick={prevMonth} className="h-8 w-8 bg-white">
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentMonth(new Date(new Date().getFullYear(), new Date().getMonth(), 1))}
              className="h-8 text-xs bg-white"
            >
              今月
            </Button>
            <Button variant="outline" size="icon" onClick={nextMonth} className="h-8 w-8 bg-white">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          {/* 曜日ヘッダー */}
          <div className="grid grid-cols-7 border-b border-stone-100 bg-stone-50/30 text-center text-xs font-medium py-2">
            {WEEKDAYS.map((day, idx) => (
              <div
                key={day}
                className={
                  idx === 0 ? "text-red-500" : idx === 6 ? "text-blue-500" : "text-stone-500"
                }
              >
                {day}
              </div>
            ))}
          </div>

          {/* カレンダー日付グリッド */}
          <div className="grid grid-cols-7 divide-x divide-y divide-stone-100">
            {/* 月初の空白セル */}
            {Array.from({ length: firstDayOfWeek }).map((_, i) => (
              <div key={`empty-${i}`} className="min-h-[90px] sm:min-h-[110px] bg-stone-50/40" />
            ))}

            {/* 各日付のセル */}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const dateStr = formatDateStr(day);
              const dayReservations = reservationsByDate[dateStr] || [];
              const isSelected = selectedDate === dateStr;
              const dayOfWeek = (firstDayOfWeek + i) % 7;

              return (
                <button
                  key={dateStr}
                  type="button"
                  onClick={() => setSelectedDate(dateStr)}
                  className={`min-h-[90px] sm:min-h-[110px] p-1.5 sm:p-2 text-left flex flex-col justify-start transition hover:bg-amber-50/50 focus:outline-none ${
                    isSelected ? "bg-amber-50/80 ring-2 ring-inset ring-amber-500" : "bg-white"
                  }`}
                >
                  <span
                    className={`text-xs font-semibold mb-1 inline-flex items-center justify-center w-6 h-6 rounded-full ${
                      isSelected
                        ? "bg-amber-700 text-white"
                        : dayOfWeek === 0
                          ? "text-red-500"
                          : dayOfWeek === 6
                            ? "text-blue-500"
                            : "text-stone-700"
                    }`}
                  >
                    {day}
                  </span>

                  {/* セル内の予約バッジ */}
                  <div className="w-full space-y-1 overflow-hidden">
                    {dayReservations.map((res) => (
                      <div
                        key={res.id}
                        className="text-[10px] sm:text-xs bg-amber-100/80 text-amber-900 px-1.5 py-0.5 rounded truncate font-medium"
                      >
                        {res.time} {res.name}
                      </div>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* 選択した日の予約詳細カード */}
      <Card className="border-stone-200 shadow-sm bg-white">
        <CardHeader className="border-b border-stone-100 py-3.5 bg-stone-50/50">
          <CardTitle className="text-base font-medium flex items-center gap-2">
            <span>{selectedDate} の予約詳細</span>
            <Badge variant="secondary">{selectedDayReservations.length} 件</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4">
          {selectedDayReservations.length === 0 ? (
            <p className="text-sm text-stone-400 text-center py-6">
              この日の予約はありません。
            </p>
          ) : (
            <div className="divide-y divide-stone-100">
              {selectedDayReservations.map((item) => (
                <div
                  key={item.id}
                  className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Badge className="bg-amber-700 hover:bg-amber-700 text-white">
                        {item.time} 〜
                      </Badge>
                      <span className="font-bold text-stone-800">{item.name} 様</span>
                      <Badge variant="outline" className="gap-1">
                        <Users className="h-3 w-3" /> {item.guests}名
                      </Badge>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-stone-500 pt-1">
                      <span className="flex items-center gap-1">
                        <Phone className="h-3 w-3" /> {item.phone}
                      </span>
                      <span className="flex items-center gap-1">
                        <Mail className="h-3 w-3" /> {item.email}
                      </span>
                    </div>
                    {item.notes && (
                      <p className="text-xs text-stone-600 bg-stone-50 p-2 rounded mt-1">
                        備考：{item.notes}
                      </p>
                    )}
                  </div>

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDelete(item.id, item.name)}
                    className="text-stone-400 hover:text-red-600 hover:bg-red-50 self-end sm:self-center gap-1"
                  >
                    <Trash2 className="h-4 w-4" /> 削除
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
