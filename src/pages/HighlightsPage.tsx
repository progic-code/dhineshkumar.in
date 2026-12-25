import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, MapPin, Star, X } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { MotionReveal } from "@/components/MotionReveal";
import { useSiteData } from "@/components/SiteProvider";
import {
  CATEGORY_LABELS_TA,
  useLanguage,
} from "@/components/LanguageProvider";
import { MEDIA_CATEGORIES, type MediaItem } from "@/lib/types";

export default function HighlightsPage() {
  const { mediaItems } = useSiteData();
  const { lang, t } = useLanguage();
  const [category, setCategory] = useState<string>("All");
  const [activeItem, setActiveItem] = useState<MediaItem | null>(null);

  const highlights = mediaItems.filter(
    (item) => item.kind === "highlight" || item.kind === "both"
  );
  const filtered =
    category === "All"
      ? highlights
      : highlights.filter((item) => item.category === category);
  const catLabel = (cat: string) =>
    lang === "ta" ? CATEGORY_LABELS_TA[cat] ?? cat : cat;

  return (
    <div>
      <PageHeader
        eyebrow={t("Key Milestones", "முக்கிய மைல்கற்கள்")}
        title={t("Highlights & Achievements", "முக்கிய நிகழ்வுகள்")}
        subtitle={t(
          "Senior leadership meetings, Madras High Court civic orders, protests, campaigns, and community seva milestones.",
          "தலைவர்களுடனான சந்திப்புகள், உயர் நீதிமன்ற உத்தரவுகள், போராட்டங்கள், பிரச்சாரங்கள் மற்றும் சேவை நிகழ்வுகள்."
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
                onClick={() => setCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                  active
                    ? "bg-saffron text-white shadow-sm"
                    : "glass-pill text-ink/80 hover:border-saffron hover:text-saffron-deep"
                }`}
              >
                {catLabel(cat)}
              </button>
            );
          })}
        </div>

        {/* Highlights Grid */}
        {filtered.length === 0 ? (
          <div className="surface-card mt-10 rounded-3xl p-12 text-center text-sm text-slate-muted">
            {t(
              "No highlights found for this category yet.",
              "இந்தப் பிரிவில் முக்கிய நிகழ்வுகள் இல்லை."
            )}
          </div>
        ) : (
          <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, idx) => (
              <MotionReveal key={item.id} delay={idx * 0.05}>
                <article
                  onClick={() => setActiveItem(item)}
                  className="surface-card group flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl transition-all hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-ivory-warm">
                    <img
                      src={item.imageUrl}
                      alt={t(item.title, item.titleTa)}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute left-4 top-4 flex items-center gap-2">
                      <span className="glass-pill rounded-full px-3 py-1 text-xs font-semibold text-saffron-deep">
                        {catLabel(item.category)}
                      </span>
                      {item.featured && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-bjp-green px-2.5 py-1 text-[11px] font-semibold text-white">
                          <Star className="h-3 w-3 fill-current" />{" "}
                          {t("Featured", "முதன்மை")}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-muted">
                      {item.date && (
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5 text-saffron" />
                          {item.date}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-bjp-green" />
                        {t(item.location, item.locationTa) || t("Field", "களம்")}
                      </span>
                    </div>
                    <h2 className="mt-3 font-display text-xl font-bold text-ink">
                      {t(item.title, item.titleTa)}
                    </h2>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-muted">
                      {t(item.description, item.descriptionTa)}
                    </p>
                    <span className="mt-auto pt-5 text-xs font-semibold uppercase tracking-wider text-saffron-deep">
                      {t("Read full details →", "முழு விவரம் →")}
                    </span>
                  </div>
                </article>
              </MotionReveal>
            ))}
          </div>
        )}
      </section>

      {/* Detail Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-ivory shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                aria-label="Close modal"
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-ink shadow-md hover:bg-white"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="relative flex max-h-[60vh] w-full items-center justify-center bg-ink">
                <img
                  src={activeItem.imageUrl}
                  alt={t(activeItem.title, activeItem.titleTa)}
                  className="max-h-[60vh] w-auto object-contain"
                />
              </div>
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
                  <span className="rounded-full bg-saffron-soft px-3 py-1 text-saffron-deep">
                    {catLabel(activeItem.category)}
                  </span>
                  {activeItem.date && (
                    <span className="text-slate-muted">{activeItem.date}</span>
                  )}
                  <span className="text-slate-muted">
                    • {t(activeItem.location, activeItem.locationTa)}
                  </span>
                </div>
                <h2 className="mt-4 font-display text-2xl font-bold text-ink sm:text-3xl">
                  {t(activeItem.title, activeItem.titleTa)}
                </h2>
                <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-slate-muted sm:text-base">
                  {t(activeItem.description, activeItem.descriptionTa)}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
