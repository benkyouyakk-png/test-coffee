import { Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LUNCH_MENU } from "@/app/data/cafe-data";

export function LunchSection() {
  return (
    <section id="lunch" className="space-y-8">
      <div className="text-center space-y-1">
        <p className="text-xs tracking-[0.2em] text-amber-700 uppercase font-semibold">
          This Week&apos;s Lunch
        </p>
        <h2 className="text-2xl font-serif text-stone-800">今週のランチ</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {LUNCH_MENU.map((item) => (
          <Card
            key={item.id}
            className="overflow-hidden border-amber-100 bg-white shadow-sm hover:shadow-md transition rounded-2xl"
          >
            <div className="relative h-56 bg-stone-100">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover"
              />
              {item.isRecommended && (
                <Badge className="absolute top-3 left-3 bg-amber-600 hover:bg-amber-600 text-white gap-1 px-3 py-1 rounded-full">
                  <Sparkles className="h-3 w-3" /> おすすめ
                </Badge>
              )}
            </div>
            <CardHeader className="pb-2">
              <div className="flex items-baseline justify-between gap-2">
                <CardTitle className="text-lg font-medium text-stone-800">
                  {item.title}
                </CardTitle>
                <span className="text-sm font-semibold text-amber-800">
                  {item.price}
                </span>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-stone-500 leading-relaxed">
                {item.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
