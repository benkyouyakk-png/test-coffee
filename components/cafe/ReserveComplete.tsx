import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ReserveFormData } from "@/app/data/reserve-data";

type Props = {
  formData: ReserveFormData;
};

export function ReserveComplete({ formData }: Props) {
  return (
    <div className="min-h-screen bg-[#fdfbf7] text-stone-700 flex items-center justify-center p-4">
      <Card className="w-full max-w-md border-amber-100 bg-white rounded-2xl shadow-sm text-center p-6">
        <CardHeader className="space-y-4">
          <div className="mx-auto w-12 h-12 bg-amber-100 text-amber-700 rounded-full flex items-center justify-center">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <CardTitle className="text-2xl font-serif text-stone-800">
            ご予約ありがとうございます
          </CardTitle>
          <CardDescription className="text-stone-500">
            以下の内容で仮予約を受け付けました。
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-amber-50/50 rounded-xl p-4 text-left text-sm space-y-2 border border-amber-100">
            <p><span className="text-stone-400">お名前：</span>{formData.name} 様</p>
            <p><span className="text-stone-400">来店日時：</span>{formData.date} {formData.time}</p>
            <p><span className="text-stone-400">人数：</span>{formData.guests} 名様</p>
          </div>
          <Link
            href="/"
            className="inline-flex items-center justify-center w-full h-10 px-4 py-2 bg-amber-700 hover:bg-amber-800 text-white text-sm font-medium rounded-full transition"
          >
            トップページへ戻る
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
