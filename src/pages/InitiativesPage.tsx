import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Clock, Eye, Sparkles, TrendingUp, X } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { MotionReveal } from "@/components/MotionReveal";
import { useSiteData } from "@/components/SiteProvider";
import { STATUS_LABELS_TA, useLanguage } from "@/components/LanguageProvider";
import type { InitiativeItem } from "@/lib/types";

function statusStyle(status: string) {
  switch (status) {
    case "Completed":
      return {
        bg: "bg-bjp-green-soft text-bjp-green-deep",
        icon: CheckCircle2,
      };
    case "Planned":
      return {
        bg: "bg-ivory-warm text-ink",
        icon: Clock,
      };
    default:
      return {
        bg: "bg-saffron-soft text-saffron-deep",
        icon: Sparkles,
      };
  }
}

export default function InitiativesPage() {
  const { initiatives, profile } = useSiteData();
  const { lang, t } = useLanguage();
  const [selected, setSelected] = useState<InitiativeItem | null>(null);
  const futurePlans = profile.futurePlans ?? [];

  return (
    <div>
      <PageHeader
        eyebrow={t("Impact & Legal Action", "மக்கள் பணி & சட்ட நடவடிக்கை")}
        title={t("People's Work & Initiatives", "மக்கள் பணிகள்")}
        subtitle={t(
          "Petitions, peaceful protests, Madras High Court PIL interventions, and humanitarian seva drives across Tindivanam and Villupuram.",
          "மனுக்கள், ஆர்ப்பாட்டங்கள், சென்னை உயர் நீதிமன்ற பொதுநல வழக்குகள் மற்றும் சமூக சேவை நிகழ்ச்சிகள்."
        )}
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-7 md:grid-cols-2">
          {initiatives.map((item, idx) => {
            const st = statusStyle(item.status);
            const StatusIcon = st.icon;
            const title = t(item.title, item.titleTa);
            return (
              <MotionReveal key={item.id} delay={idx * 0.06}>
                <article className="surface-card group flex h-full flex-col overflow-hidden rounded-3xl transition-all hover:-translate-y-1 hover:shadow-xl">
                  {item.imageUrl && (
                    <button
                      type="button"
                      onClick={() => setSelected(item)}
                      className="relative aspect-[16/10] overflow-hidden bg-ivory-warm text-left"
                    >
                      <img
                        src={item.imageUrl}
                        alt={title}
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                      <span
                        className={`absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold shadow-xs ${st.bg}`}
                      >
                        <StatusIcon className="h-3.5 w-3.5" />
                        {lang === "ta"
                          ? STATUS_LABELS_TA[item.status] ?? item.status
                          : item.status}
                      </span>
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-ink/75 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                        <Eye className="h-3 w-3" />
                        {t("View Proof", "ஆதாரம் பார்க்க")}
                      </span>
                    </button>
                  )}
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-bjp-green-deep">
                      {t(item.category, item.categoryTa)}
                    </span>
                    <h2 className="mt-2 font-display text-2xl font-bold text-ink">
                      {title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-muted">
                      {t(item.summary, item.summaryTa)}
                    </p>
                    <div className="mt-auto pt-6">
                      <div className="inline-flex items-center gap-2 rounded-full border border-saffron/20 bg-saffron-soft/75 px-4 py-2 text-xs font-semibold text-saffron-deep sm:text-sm">
                        <TrendingUp className="h-4 w-4 shrink-0" />
                        {t(item.impactMetric, item.impactMetricTa)}
                      </div>
                    </div>
                  </div>
                </article>
              </MotionReveal>
            );
          })}
        </div>

        {/* Future Plans Preview */}
        {futurePlans.length > 0 && (
          <div className="mt-20">
            <MotionReveal>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-bjp-green-deep">
                {t("Looking Ahead", "அடுத்தகட்டப் பணிகள்")}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-ink">
                {t("Future Plans & Roadmap", "எதிர்காலத் திட்டங்கள்")}
              </h2>
            </MotionReveal>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {futurePlans.map((plan, idx) => (
                <MotionReveal key={plan.title + idx} delay={idx * 0.04}>
                  <div className="surface-card flex h-full flex-col rounded-3xl p-6">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-saffron to-saffron-deep text-xs font-bold text-white">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-3.5 font-display text-lg font-bold text-ink">
                      {t(plan.title, plan.titleTa)}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-muted">
                      {t(plan.description, plan.descriptionTa)}
                    </p>
                  </div>
                </MotionReveal>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Proof / Document Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/85 p-4 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close proof modal"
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
              {selected.imageUrl && (
                <div className="relative flex max-h-[65vh] items-center justify-center bg-ink p-2">
                  <img
                    src={selected.imageUrl}
                    alt={t(selected.title, selected.titleTa)}
                    className="max-h-[62vh] w-auto object-contain"
                  />
                </div>
              )}
              <div className="p-6 sm:p-7">
                <span className="text-xs font-semibold uppercase tracking-wider text-bjp-green-deep">
                  {t(selected.category, selected.categoryTa)}
                </span>
                <h2 className="mt-1 font-display text-2xl font-bold text-ink">
                  {t(selected.title, selected.titleTa)}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-muted sm:text-base">
                  {t(selected.summary, selected.summaryTa)}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
