import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, ChevronLeft, ChevronRight, MapPin, X } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { useSiteData } from "@/components/SiteProvider";
import {
  CATEGORY_LABELS_TA,
  useLanguage,
} from "@/components/LanguageProvider";
import { MEDIA_CATEGORIES } from "@/lib/types";
import { trackEvent } from "@/components/GoogleAnalytics";

export default function GalleryPage() {
  const { mediaItems } = useSiteData();
  const { lang, t } = useLanguage();
  const [category, setCategory] = useState<string>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const galleryItems = mediaItems.filter(
    (item) => item.kind === "gallery" || item.kind === "both"
  );
  const filtered =
    category === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === category);

  useEffect(() => {
    if (selectedIndex === null) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filtered.length
        );
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, filtered.length]);

  const currentItem =
    selectedIndex !== null && filtered[selectedIndex] ? filtered[selectedIndex] : null;
  const catLabel = (cat: string) =>
    lang === "ta" ? CATEGORY_LABELS_TA[cat] ?? cat : cat;

  return (
    <div>
      <PageHeader
        eyebrow={t("Visual Archive", "புகைப்படத் தொகுப்பு")}
        title={t("Photo Gallery", "புகைப்படங்கள்")}
        subtitle={t(
          "Senior leader meetings, public protests, street-corner campaigns, service camps, and party conventions. Click any photo for full view.",
          "தலைவர்களுடனான சந்திப்புகள், ஆர்ப்பாட்டங்கள், பிரச்சாரங்கள், சேவை முகாம்கள் மற்றும் கட்சிக் கூட்டப் புகைப்படங்கள்."
        )}
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Category Filters */}
        <div className="flex flex-wrap gap-2">
          {["All", ...MEDIA_CATEGORIES].map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  setSelectedIndex(null);
                }}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                  active
                    ? "bg-bjp-green-deep text-white shadow-sm"
                    : "glass-pill text-ink/80 hover:border-bjp-green hover:text-bjp-green-deep"
                }`}
              >
                {catLabel(cat)}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="surface-card mt-10 rounded-3xl p-12 text-center text-sm text-slate-muted">
            {t(
              "No photos in this category yet. Upload new photos via the Admin Panel.",
              "இந்தப் பிரிவில் இன்னும் புகைப்படங்கள் இல்லை."
            )}
          </div>
        ) : (
          <motion.div
            layout
            className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((item, idx) => (
              <motion.button
                layout
                type="button"
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.3) }}
                onClick={() => {
                  setSelectedIndex(idx);
                  trackEvent("gallery_photo_open", {
                    title: item.title,
                    category: item.category,
                  });
                }}
                className="surface-card group flex flex-col overflow-hidden rounded-3xl text-left transition-all hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-ivory-warm">
                  <img
                    src={item.imageUrl}
                    alt={t(item.title, item.titleTa)}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="glass-pill absolute left-3.5 top-3.5 rounded-full px-3 py-1 text-[11px] font-semibold text-saffron-deep">
                    {catLabel(item.category)}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h2 className="font-display text-lg font-bold text-ink">
                    {t(item.title, item.titleTa)}
                  </h2>
                  <p className="mt-1.5 line-clamp-2 text-sm text-slate-muted">
                    {t(item.description, item.descriptionTa)}
                  </p>
                  <div className="mt-auto flex flex-wrap items-center gap-2 pt-3 text-xs text-slate-muted">
                    {item.date && <span>{item.date}</span>}
                    {item.date && item.location && <span>•</span>}
                    {item.location && <span>{t(item.location, item.locationTa)}</span>}
                  </div>
                </div>
              </motion.button>
            ))}
          </motion.div>
        )}
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {currentItem && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/85 p-4 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close lightbox"
              className="fixed right-5 top-5 z-50 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
            >
              <X className="h-5 w-5" />
            </button>

            {filtered.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedIndex(
                      (selectedIndex - 1 + filtered.length) % filtered.length
                    );
                  }}
                  aria-label="Previous photo"
                  className="fixed left-4 top-1/2 z-50 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedIndex((selectedIndex + 1) % filtered.length);
                  }}
                  aria-label="Next photo"
                  className="fixed right-4 top-1/2 z-50 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}

            <motion.div
              key={currentItem.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-ivory shadow-2xl"
            >
              <div className="relative flex max-h-[65vh] w-full items-center justify-center bg-ink">
                <img
                  src={currentItem.imageUrl}
                  alt={t(currentItem.title, currentItem.titleTa)}
                  className="max-h-[65vh] w-auto object-contain"
                />
              </div>
              <div className="p-6 sm:p-7">
                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
                  <span className="rounded-full bg-saffron-soft px-3 py-1 text-saffron-deep">
                    {catLabel(currentItem.category)}
                  </span>
                  {currentItem.date && (
                    <span className="inline-flex items-center gap-1 text-slate-muted">
                      <Calendar className="h-3.5 w-3.5 text-saffron" />
                      {currentItem.date}
                    </span>
                  )}
                  {currentItem.location && (
                    <span className="inline-flex items-center gap-1 text-slate-muted">
                      <MapPin className="h-3.5 w-3.5 text-bjp-green" />
                      {t(currentItem.location, currentItem.locationTa)}
                    </span>
                  )}
                </div>
                <h2 className="mt-3 font-display text-2xl font-bold text-ink">
                  {t(currentItem.title, currentItem.titleTa)}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-muted sm:text-base">
                  {t(currentItem.description, currentItem.descriptionTa)}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
