import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Calendar,
  ExternalLink,
  Eye,
  FileText,
  Mic,
  Newspaper,
  Video,
  X,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { MotionReveal } from "@/components/MotionReveal";
import { useSiteData } from "@/components/SiteProvider";
import {
  PRESS_TYPE_LABELS_TA,
  useLanguage,
} from "@/components/LanguageProvider";
import type { PressItem } from "@/lib/types";

const TYPES = ["All", "News", "Interview", "Speech", "Press Release"] as const;

function typeIcon(type: string) {
  switch (type) {
    case "Interview":
      return Video;
    case "Speech":
      return Mic;
    case "Press Release":
      return FileText;
    default:
      return Newspaper;
  }
}

export default function MediaPage() {
  const { pressItems } = useSiteData();
  const { lang, t } = useLanguage();
  const [filter, setFilter] = useState<string>("All");
  const [activeClip, setActiveClip] = useState<PressItem | null>(null);

  const filtered =
    filter === "All"
      ? pressItems
      : pressItems.filter((item) => item.type === filter);
  const typeLabel = (val: string) =>
    lang === "ta" ? PRESS_TYPE_LABELS_TA[val] ?? val : val;

  return (
    <div>
      <PageHeader
        eyebrow={t("Media Presence", "ஊடகப் பதிவுகள்")}
        title={t("Press & Media Coverage", "செய்திகள் & ஊடகம்")}
        subtitle={t(
          "Documented newspaper clippings covering High Court petitions, compensation victories, safety protests, and public campaigns. Click any clipping to zoom.",
          "உயர் நீதிமன்ற வழக்கு, இழப்பீடு, பாதுகாப்புப் போராட்டம் மற்றும் பிரச்சாரங்கள் குறித்த நாளிதழ் செய்திகள். பெரிதாகப் பார்க்க அழுத்தவும்."
        )}
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-2">
          {TYPES.map((type) => {
            const active = filter === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => setFilter(type)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                  active
                    ? "bg-saffron text-white shadow-sm"
                    : "glass-pill text-ink/80 hover:border-saffron hover:text-saffron-deep"
                }`}
              >
                {typeLabel(type)}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {filtered.map((item, idx) => {
            const Icon = typeIcon(item.type);
            const title = t(item.title, item.titleTa);
            return (
              <MotionReveal key={item.id} delay={idx * 0.05}>
                <article className="surface-card flex h-full flex-col overflow-hidden rounded-3xl transition-all hover:-translate-y-0.5 hover:shadow-lg sm:flex-row">
                  {item.imageUrl && (
                    <button
                      type="button"
                      onClick={() => setActiveClip(item)}
                      className="group relative aspect-[16/10] shrink-0 overflow-hidden bg-ivory-warm sm:aspect-auto sm:w-48"
                    >
                      <img
                        src={item.imageUrl}
                        alt={title}
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-ink/75 px-2.5 py-1 text-[10px] font-semibold text-white">
                        <Eye className="h-3 w-3" /> {t("Zoom", "பெரிதாக்கு")}
                      </span>
                    </button>
                  )}
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-saffron-soft px-3 py-1 text-[11px] font-semibold text-saffron-deep">
                        <Icon className="h-3.5 w-3.5" />
                        {typeLabel(item.type)}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-slate-muted">
                        <Calendar className="h-3.5 w-3.5 text-bjp-green" />
                        {item.date}
                      </span>
                    </div>
                    <p className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-bjp-green-deep">
                      {t(item.outlet, item.outletTa)}
                    </p>
                    <h2 className="mt-1 font-display text-xl font-bold text-ink">
                      {title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-muted">
                      {t(item.summary, item.summaryTa)}
                    </p>
                    <div className="mt-auto flex flex-wrap items-center gap-4 pt-4">
                      {item.imageUrl && (
                        <button
                          type="button"
                          onClick={() => setActiveClip(item)}
                          className="text-xs font-semibold uppercase tracking-wider text-saffron-deep hover:text-saffron"
                        >
                          {t("Read Clipping →", "செய்திப் படத்தைப் பார்க்க →")}
                        </button>
                      )}
                      {item.url && (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-bjp-green-deep hover:text-bjp-green"
                        >
                          {t("Open Link", "இணைப்பு")}
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </MotionReveal>
            );
          })}
        </div>
      </section>

      {/* Press Clipping Zoom Modal */}
      <AnimatePresence>
        {activeClip && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveClip(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/85 p-4 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setActiveClip(null)}
              aria-label="Close clipping"
              className="fixed right-5 top-5 z-50 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
            >
              <X className="h-5 w-5" />
            </button>
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-ivory shadow-2xl"
            >
              {activeClip.imageUrl && (
                <div className="flex max-h-[70vh] items-center justify-center bg-ink p-2">
                  <img
                    src={activeClip.imageUrl}
                    alt={t(activeClip.title, activeClip.titleTa)}
                    className="max-h-[68vh] w-auto object-contain"
                  />
                </div>
              )}
              <div className="p-6">
                <h2 className="font-display text-xl font-bold text-ink sm:text-2xl">
                  {t(activeClip.title, activeClip.titleTa)}
                </h2>
                <p className="mt-2 text-sm text-slate-muted">
                  {t(activeClip.summary, activeClip.summaryTa)}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
