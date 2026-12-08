// 1時間帯あたりの予約上限数（お店の席数に合わせて変更可能）
export const MAX_RESERVATIONS_PER_SLOT = 3;

// 予約可能な時間帯リスト
export const TIME_SLOTS = ["11:00", "11:30", "12:00", "12:30", "13:00", "14:00", "15:00"];

// フォームデータの型定義
export type ReserveFormData = {
  date: string;
  time: string;
  guests: string;
  name: string;
  email: string;
  phone: string;
  notes: string;
};
