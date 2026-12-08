import { Header } from "@/components/cafe/Header";
import { LunchSection } from "@/components/cafe/LunchSection";
import { NewsSection } from "@/components/cafe/NewsSection";
import { GallerySection } from "@/components/cafe/GallerySection";
import { Footer } from "@/components/cafe/Footer";

export default function CafeHomePage() {
  return (
    <div className="min-h-screen bg-[#fdfbf7] text-stone-700 font-sans">
      <Header />
      <main className="max-w-4xl mx-auto px-4 py-10 space-y-20">
        <LunchSection />
        <NewsSection />
        <GallerySection />
      </main>
      <Footer />
    </div>
  );
}