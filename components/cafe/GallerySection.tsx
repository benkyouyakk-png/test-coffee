import { GALLERY_IMAGES } from "@/app/data/cafe-data";

export function GallerySection() {
  return (
    <section id="gallery" className="space-y-6">
      <div className="text-center space-y-1">
        <p className="text-xs tracking-[0.2em] text-amber-700 uppercase font-semibold">
          Gallery
        </p>
        <h2 className="text-2xl font-serif text-stone-800">ギャラリー</h2>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {GALLERY_IMAGES.map((src, idx) => (
          <div
            key={idx}
            className="aspect-square rounded-xl overflow-hidden bg-stone-100 shadow-sm group"
          >
            <img
              src={src}
              alt={`Gallery ${idx + 1}`}
              className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
