import { useState } from "react";
import { Calendar, CheckCircle2, Clock, MapPin } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { MotionReveal } from "@/components/MotionReveal";
import { useSiteData } from "@/components/SiteProvider";
import { STATUS_LABELS_TA, useLanguage } from "@/components/LanguageProvider";

export default function EventsPage() {
  const { events } = useSiteData();
  const { lang, t } = useLanguage();
  const [tab, setTab] = useState<"all" | "upcoming" | "completed">("all");

  const filtered =
    tab === "all" ? events : events.filter((e) => e.status === tab);

  return (
    <div>
      <PageHeader
        eyebrow={t("Schedule & Seva", "நிகழ்வுகள் & சேவை")}
        title={t("Events & Community Drives", "நிகழ்ச்சிகள் & சேவை முகாம்கள்")}
        subtitle={t(
          "Documented blood & eye donation camps, public safety interventions, Pongal celebrations, and Youth Wing executive meetings.",
          "இரத்ததான மற்றும் கண்தான முகாம்கள், பாதுகாப்புப் பணிகள், பொங்கல் விழா மற்றும் கட்சிக் கூட்டங்கள்."
        )}
      />

      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="glass-pill inline-flex rounded-full p-1">
          {(["all", "upcoming", "completed"] as const).map((key) => {
            const active = tab === key;
            const label =
              key === "all"
                ? t("All", "அனைத்தும்")
                : lang === "ta"
                ? STATUS_LABELS_TA[key] ?? key
                : key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className={`rounded-full px-5 py-2 text-xs font-semibold capitalize transition-all ${
                  active ? "bg-saffron text-white shadow-sm" : "text-ink/75 hover:text-ink"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="mt-10 space-y-5">
          {filtered.length === 0 ? (
            <div className="surface-card rounded-3xl p-12 text-center text-sm text-slate-muted">
              {t(
                "No events in this tab yet. Add upcoming schedules from the Admin Panel.",
                "இந்தப் பிரிவில் நிகழ்ச்சிகள் இல்லை. நிர்வாகப் பக்கத்தில் புதிய நிகழ்ச்சிகளைச் சேர்க்கலாம்."
              )}
            </div>
          ) : (
            filtered.map((event, idx) => (
              <MotionReveal key={event.id} delay={idx * 0.05}>
                <article className="surface-card flex flex-col gap-6 overflow-hidden rounded-3xl p-5 sm:flex-row sm:items-center sm:p-6">
                  {/* Optional Event Photo */}
                  {event.imageUrl ? (
                    <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-2xl bg-ivory-warm sm:w-44">
                      <img
                        src={event.imageUrl}
                        alt={t(event.title, event.titleTa)}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  ) : (
                    <div className="flex shrink-0 flex-row items-center gap-3 rounded-2xl border border-saffron/20 bg-saffron-soft/75 px-5 py-4 text-center sm:w-32 sm:flex-col sm:gap-1">
                      <Calendar className="h-5 w-5 text-saffron-deep" />
                      <span className="text-sm font-bold text-ink">{event.date}</span>
                    </div>
                  )}

                  {/* Body */}
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold ${
                          event.status === "upcoming"
                            ? "bg-bjp-green-soft text-bjp-green-deep"
                            : "bg-ivory-warm text-slate-muted"
                        }`}
                      >
                        {event.status === "completed" ? (
                          <CheckCircle2 className="h-3 w-3" />
                        ) : (
                          <Clock className="h-3 w-3" />
                        )}
                        {event.status === "upcoming"
                          ? t("Upcoming", "வரவிருப்பவை")
                          : t("Completed", "நிறைவடைந்தவை")}
                      </span>
                      <span className="rounded-full bg-saffron-soft px-3 py-1 text-[11px] font-semibold text-saffron-deep">
                        {t(event.category, event.categoryTa)}
                      </span>
                    </div>
                    <h2 className="mt-2.5 font-display text-2xl font-bold text-ink">
                      {t(event.title, event.titleTa)}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-muted">
                      {t(event.description, event.descriptionTa)}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-4 text-xs font-medium text-ink/80">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-saffron" />
                        {event.date}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-saffron" />
                        {t(event.time, event.timeTa)}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-bjp-green" />
                        {t(event.location, event.locationTa)}
                      </span>
                    </div>
                  </div>
                </article>
              </MotionReveal>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
