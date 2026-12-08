import { CalendarDays, Clock, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  MAX_RESERVATIONS_PER_SLOT,
  TIME_SLOTS,
  ReserveFormData,
} from "@/app/data/reserve-data";
import { ReserveCalendar } from "@/components/cafe/ReserveCalendar";

type Props = {
  formData: ReserveFormData;
  setFormData: React.Dispatch<React.SetStateAction<ReserveFormData>>;
  slotCounts: Record<string, number>;
  isSubmitting: boolean;
  onSubmit: (e: React.FormEvent) => void;
};

export function ReserveForm({
  formData,
  setFormData,
  slotCounts,
  isSubmitting,
  onSubmit,
}: Props) {
  return (
    <Card className="border-amber-100 bg-white rounded-2xl shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg font-medium text-stone-800">
          ご予約情報の入力
        </CardTitle>
        <CardDescription>
          カレンダーからご希望の日付を選択してください。
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="space-y-6">
          {/* カレンダーエリア */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="flex items-center gap-1.5 text-stone-600">
                <CalendarDays className="h-4 w-4 text-amber-700" /> ご来店日 *
              </Label>
              {formData.date && (
                <span className="text-xs font-semibold text-amber-800 bg-amber-100/70 px-2.5 py-0.5 rounded-full">
                  選択中：{formData.date}
                </span>
              )}
            </div>

            <ReserveCalendar
              selectedDate={formData.date}
              onSelectDate={(date) => setFormData({ ...formData, date })}
            />
          </div>

          {/* 時間・人数エリア */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="flex items-center gap-1.5 text-stone-600">
                <Clock className="h-4 w-4 text-amber-700" /> 時間 *
              </Label>
              <Select
                required
                disabled={!formData.date}
                value={formData.time}
                onValueChange={(value) => setFormData({ ...formData, time: value || "" })}
              >
                <SelectTrigger className="border-stone-200">
                  <SelectValue placeholder={formData.date ? "時間を選択" : "先に日付を選択"} />
                </SelectTrigger>
                <SelectContent>
                  {TIME_SLOTS.map((slot) => {
                    const currentCount = slotCounts[slot] || 0;
                    const isFull = currentCount >= MAX_RESERVATIONS_PER_SLOT;
                    const remaining = MAX_RESERVATIONS_PER_SLOT - currentCount;

                    return (
                      <SelectItem key={slot} value={slot} disabled={isFull}>
                        {slot} {isFull ? "（満席）" : `（残り${remaining}席）`}
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="flex items-center gap-1.5 text-stone-600">
                <Users className="h-4 w-4 text-amber-700" /> 人数 *
              </Label>
              <Select
                value={formData.guests}
                onValueChange={(value) => setFormData({ ...formData, guests: value || "2" })}
              >
                <SelectTrigger className="border-stone-200">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1名</SelectItem>
                  <SelectItem value="2">2名</SelectItem>
                  <SelectItem value="3">3名</SelectItem>
                  <SelectItem value="4">4名</SelectItem>
                  <SelectItem value="5">5名以上（備考へ）</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* お客様情報エリア */}
          <div className="space-y-4 pt-4 border-t border-stone-100">
            <div className="space-y-2">
              <Label htmlFor="name">お名前 *</Label>
              <Input
                id="name"
                placeholder="例：山田 花子"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="border-stone-200"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="phone">電話番号 *</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="例：090-1234-5678"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="border-stone-200"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">メールアドレス *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="example@email.com"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="border-stone-200"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">ご要望・備考（任意）</Label>
              <Textarea
                id="notes"
                placeholder="アレルギーやベビーカーでのご来店などがあればご記入ください"
                rows={3}
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="border-stone-200"
              />
            </div>
          </div>

          <Button
            type="submit"
            disabled={isSubmitting || !formData.date}
            className="w-full bg-amber-700 hover:bg-amber-800 text-white py-6 text-base rounded-full shadow-sm"
          >
            {isSubmitting ? "送信中..." : "この内容で予約する"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
