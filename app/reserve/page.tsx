"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { MAX_RESERVATIONS_PER_SLOT, ReserveFormData } from "@/app/data/reserve-data";
import { ReserveForm } from "@/components/cafe/ReserveForm";
import { ReserveComplete } from "@/components/cafe/ReserveComplete";

export default function ReservePage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [slotCounts, setSlotCounts] = useState<Record<string, number>>({});
  const [formData, setFormData] = useState<ReserveFormData>({
    date: "",
    time: "",
    guests: "2",
    name: "",
    email: "",
    phone: "",
    notes: "",
  });

  useEffect(() => {
    if (!formData.date) {
      setSlotCounts({});
      return;
    }

    const fetchAvailability = async () => {
      const { data, error } = await supabase
        .from("reservations")
        .select("time")
        .eq("date", formData.date);

      if (!error && data) {
        const counts: Record<string, number> = {};
        data.forEach((row) => {
          counts[row.time] = (counts[row.time] || 0) + 1;
        });
        setSlotCounts(counts);

        if (formData.time && (counts[formData.time] || 0) >= MAX_RESERVATIONS_PER_SLOT) {
          setFormData((prev) => ({ ...prev, time: "" }));
        }
      }
    };

    void fetchAvailability();
  }, [formData.date]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.time) {
      alert("ご希望の時間帯を選択してください。");
      return;
    }

    setIsSubmitting(true);

    const { count, error: countError } = await supabase
      .from("reservations")
      .select("*", { count: "exact", head: true })
      .eq("date", formData.date)
      .eq("time", formData.time);

    if (countError) {
      alert("空き状況の確認に失敗しました：" + countError.message);
      setIsSubmitting(false);
      return;
    }

    if ((count || 0) >= MAX_RESERVATIONS_PER_SLOT) {
      alert("申し訳ございません。選択された時間帯はたった今満席となりました。別の時間をお選びください。");
      setIsSubmitting(false);
      return;
    }

    const { error } = await supabase.from("reservations").insert([formData]);

    if (error) {
      alert("予約の送信に失敗しました：" + error.message);
      setIsSubmitting(false);
      return;
    }

    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return <ReserveComplete formData={formData} />;
  }

  return (
    <div className="min-h-screen bg-[#fdfbf7] text-stone-700 py-12 px-4">
      <div className="max-w-xl mx-auto space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-stone-500 hover:text-amber-700 transition"
        >
          <ArrowLeft className="h-4 w-4" /> トップページへ戻る
        </Link>

        <div className="text-center space-y-1">
          <p className="text-xs tracking-[0.2em] text-amber-700 uppercase font-semibold">
            Reservation
          </p>
          <h1 className="text-2xl font-serif text-stone-800">お席のご予約</h1>
        </div>

        <ReserveForm
          formData={formData}
          setFormData={setFormData}
          slotCounts={slotCounts}
          isSubmitting={isSubmitting}
          onSubmit={handleSubmit}
        />
      </div>
    </div>
  );
}
