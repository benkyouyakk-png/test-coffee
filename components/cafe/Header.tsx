import Link from "next/link";
import { Coffee, Utensils, MapPin, Home, ChevronDown } from "lucide-react";

export function Header() {
  return (
    <header className="relative flex flex-col items-center pt-8 pb-6 px-4">
      {/* ロゴ */}
      <Link href="/" className="mb-6">
        <div className="flex items-center gap-2 text-2xl font-serif tracking-widest text-amber-900">
          <Coffee className="h-7 w-7 text-amber-700" />
          <span>Sample Cafe</span>
        </div>
      </Link>

      {/* メインビジュアル */}
      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-3 rounded-2xl overflow-hidden shadow-sm">
        <div className="relative h-64 md:h-80 bg-stone-200">
          <img src="/images/1.jpg" alt="Cafe 1" className="w-full h-full object-cover" />
        </div>
        <div className="relative h-64 md:h-80 bg-stone-200 hidden md:block">
          <img src="/images/2.jpg" alt="Cafe 2" className="w-full h-full object-cover" />
        </div>
        <div className="relative h-64 md:h-80 bg-stone-200 hidden md:block">
          <img src="/images/3.jpg" alt="Cafe 3" className="w-full h-full object-cover" />
        </div>
      </div>

      {/* ナビゲーション */}
      <nav className="mt-8 w-full max-w-3xl bg-white/80 backdrop-blur-sm border border-amber-100 rounded-full px-6 py-3 shadow-sm">
        <ul className="flex flex-wrap items-center justify-center gap-6 md:gap-10 text-sm font-medium text-stone-600">
          <li>
            <Link href="/" className="flex items-center gap-1.5 hover:text-amber-700 transition">
              <Home className="h-4 w-4" /> ホーム
            </Link>
          </li>
          <li>
            <Link href="#greeting" className="hover:text-amber-700 transition">
              ごあいさつ
            </Link>
          </li>
          <li className="relative group">
            <button className="flex items-center gap-1 hover:text-amber-700 transition py-1">
              <Utensils className="h-4 w-4" /> カフェメニュー
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
            <div className="absolute left-0 top-full hidden group-hover:block w-40 bg-white border border-amber-100 rounded-xl shadow-lg p-2 z-20">
              <Link href="#morning" className="block px-3 py-2 text-xs rounded-lg hover:bg-amber-50">
                モーニング
              </Link>
              <Link href="#lunch" className="block px-3 py-2 text-xs rounded-lg hover:bg-amber-50">
                ランチ
              </Link>
              <Link href="#dinner" className="block px-3 py-2 text-xs rounded-lg hover:bg-amber-50">
                ディナー
              </Link>
            </div>
          </li>
          <li>
            <Link href="#access" className="flex items-center gap-1.5 hover:text-amber-700 transition">
              <MapPin className="h-4 w-4" /> アクセス
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
