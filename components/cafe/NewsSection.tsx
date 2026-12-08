import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { NEWS_LIST } from "@/app/data/cafe-data";

export function NewsSection() {
  return (
    <section id="news" className="space-y-6">
      <div className="text-center space-y-1">
        <p className="text-xs tracking-[0.2em] text-amber-700 uppercase font-semibold">
          News
        </p>
        <h2 className="text-2xl font-serif text-stone-800">お知らせ</h2>
      </div>

      <Card className="border-amber-100 bg-white/90 rounded-2xl p-6 shadow-sm">
        <div className="divide-y divide-stone-100">
          {NEWS_LIST.map((news, idx) => (
            <div
              key={idx}
              className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4 text-sm"
            >
              <div className="flex items-center gap-3 shrink-0">
                <time className="text-stone-400 font-mono text-xs">
                  {news.date}
                </time>
                <Badge
                  variant="secondary"
                  className="bg-amber-50 text-amber-800 hover:bg-amber-100 font-normal text-xs"
                >
                  {news.category}
                </Badge>
              </div>
              <p className="text-stone-600 leading-relaxed">{news.content}</p>
            </div>
          ))}
        </div>
      </Card>
    </section>
  );
}
