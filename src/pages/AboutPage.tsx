import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Compass,
  HeartHandshake,
  Scale,
  ShieldCheck,
  Users,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { MotionReveal } from "@/components/MotionReveal";
import { useSiteData } from "@/components/SiteProvider";
import { useLanguage } from "@/components/LanguageProvider";

const PILLARS = [
  {
    icon: Users,
    title: "Grassroots Rise",
    titleTa: "பூத் முதல் மாநிலம் வரை",
    desc: "Org experience across Booth, Mandal, Town, District, and State levels.",
    descTa: "பூத், மண்டல், நகர, மாவட்ட மற்றும் மாநிலப் பொறுப்புகளில் கள அனுபவம்.",
  },
  {
    icon: Scale,
    title: "Legal & Civic Action",
    titleTa: "சட்ட & மக்கள் போராட்டம்",
    desc: "Pursuing accountability via petitions, peaceful protests, and High Court PILs.",
    descTa: "மனு, ஆர்ப்பாட்டம் மற்றும் உயர் நீதிமன்ற வழக்கு மூலம் மக்களுக்கான தீர்வுகள்.",
  },
  {
    icon: HeartHandshake,
    title: "Community Seva",
    titleTa: "சமூக சேவை",
    desc: "Blood camps, 73-donor eye pledge drive, and direct citizen support.",
    descTa: "இரத்ததான முகாம், 73 பேர் கண்தானம் மற்றும் தொடர் சேவை நிகழ்ச்சிகள்.",
  },
  {
    icon: ShieldCheck,
    title: "Accessible Leadership",
    titleTa: "எளிமையான அணுகுமுறை",
    desc: "Rooted in Tindivanam with responsive public outreach and follow-through.",
    descTa: "திண்டிவனம் மக்களுடன் நேரடித் தொடர்பும் வெளிப்படையான செயல்பாடும்.",
  },
];

export default function AboutPage() {
  const { profile } = useSiteData();
  const { t } = useLanguage();
  const timeline = profile.timeline;
  const [activeIndex, setActiveIndex] = useState(Math.max(0, timeline.length - 1));
  const activeEntry = timeline[activeIndex] ?? timeline[0];
  const displayName = t(profile.name, profile.nameTa);
  const organizations = profile.organizations ?? [];
  const futurePlans = profile.futurePlans ?? [];

  return (
    <div>
      <PageHeader
        eyebrow={t("Profile & Journey", "அறிமுகம் & பயணம்")}
        title={`${t("About", "அறிமுகம் —")} ${displayName}${
          profile.qualification ? `, ${profile.qualification}` : ""
        }`}
        subtitle={`${t(profile.title, profile.titleTa)} · ${t(
          profile.party,
          profile.partyTa
        )}`}
      />

      {/* Bio Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <MotionReveal className="flex flex-col items-center lg:col-span-5">
            <div className="relative flex flex-col items-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 rounded-full bg-gradient-to-br from-saffron-bright/25 via-transparent to-bjp-green/20 blur-2xl"
              />
              <img
                src={profile.heroImageUrl}
                alt={displayName}
                className="relative w-64 rounded-3xl object-cover object-top shadow-[0_26px_55px_-16px_rgba(26,31,44,0.4)] sm:w-72"
                style={{ aspectRatio: "237 / 256" }}
              />
              <div className="relative mt-5 text-center">
                <div className="font-display text-2xl font-bold text-ink">
                  {displayName}
                  {profile.qualification ? (
                    <span className="ml-1 font-sans text-sm font-bold text-saffron-deep">
                      , {profile.qualification}
                    </span>
                  ) : null}
                </div>
                <div className="mt-1 text-sm font-semibold text-saffron-deep">
                  {t(profile.title, profile.titleTa)}
                </div>
                <div className="mt-0.5 text-xs text-slate-muted">
                  {t(profile.constituency, profile.constituencyTa)}
                </div>
              </div>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.08} className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-saffron-deep">
              {t("Biography", "அறிமுகம்")}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
              {t(
                "From Booth Level to State Responsibility",
                "பூத் நிலையில் தொடங்கி மாநிலப் பொறுப்பு வரை"
              )}
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-muted">
              {t(profile.fullBio, profile.fullBioTa)
                .split("\n\n")
                .map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.title} className="surface-card rounded-2xl p-5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-saffron-soft text-saffron-deep">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-3 font-semibold text-ink">
                      {t(pillar.title, pillar.titleTa)}
                    </h3>
                    <p className="mt-1 text-sm text-slate-muted">
                      {t(pillar.desc, pillar.descTa)}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/initiatives"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-saffron to-saffron-deep px-6 py-3 text-sm font-semibold text-white shadow-sm"
              >
                {t("People's Work & PIL", "மக்கள் பணிகள்")}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/highlights"
                className="glass-pill inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-ink hover:border-bjp-green hover:text-bjp-green-deep"
              >
                {t("View Highlights", "முக்கிய நிகழ்வுகள்")}
              </Link>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* Interactive 6-Role Career Milestone Scrubber */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <MotionReveal className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-bjp-green-deep">
            {t("Interactive Party Ladder", "கட்சிப் பொறுப்புப் பயணம்")}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
            {t("Party Responsibilities", "கட்சிப் பொறுப்புகள்")}
          </h2>
        </MotionReveal>

        <div className="surface-card mt-10 rounded-[2rem] p-6 sm:p-10">
          {/* Progress Track & Nodes */}
          <div className="relative">
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/70">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-saffron-bright via-saffron to-bjp-green"
                animate={{
                  width: `${
                    timeline.length > 1
                      ? (activeIndex / (timeline.length - 1)) * 100
                      : 100
                  }%`,
                }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              />
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
              {timeline.map((entry, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    type="button"
                    key={entry.role + idx}
                    onClick={() => setActiveIndex(idx)}
                    className={`rounded-2xl p-3 text-left transition-all ${
                      active
                        ? "bg-saffron text-white shadow-md"
                        : "glass-pill text-ink hover:border-saffron/40"
                    }`}
                  >
                    <div
                      className={`text-[10px] font-semibold uppercase tracking-wider ${
                        active ? "text-white/85" : "text-saffron-deep"
                      }`}
                    >
                      {t(entry.year, entry.yearTa)}
                    </div>
                    <div className="mt-1 line-clamp-2 text-xs font-bold leading-snug">
                      {t(entry.role, entry.roleTa)}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Milestone Card */}
          {activeEntry && (
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="mt-8 rounded-2xl border border-white/80 bg-white/60 p-6 backdrop-blur-md sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-full bg-saffron-soft px-3.5 py-1 text-xs font-semibold text-saffron-deep">
                    {t(activeEntry.year, activeEntry.yearTa)}
                  </span>
                  <span className="text-xs font-semibold text-slate-muted">
                    {t("Level", "நிலை")} {activeIndex + 1} / {timeline.length}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-ink sm:text-3xl">
                  {t(activeEntry.role, activeEntry.roleTa)}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-muted sm:text-base">
                  {t(activeEntry.description, activeEntry.descriptionTa)}
                </p>
              </motion.div>
            </AnimatePresence>
          )}

          {/* Scrubber Controls */}
          <div className="mt-6 flex items-center justify-between">
            <button
              type="button"
              disabled={activeIndex === 0}
              onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
              className="glass-pill inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-ink disabled:opacity-40"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> {t("Previous", "முந்தையது")}
            </button>
            <button
              type="button"
              disabled={activeIndex >= timeline.length - 1}
              onClick={() => setActiveIndex((i) => Math.min(timeline.length - 1, i + 1))}
              className="glass-pill inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-ink disabled:opacity-40"
            >
              {t("Next", "அடுத்தது")} <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Trust & Enterprise */}
      {organizations.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
          <MotionReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-saffron-deep">
              {t("Beyond Politics", "சமூக & தொழில் பங்களிப்பு")}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
              {t("Trust & Business", "அறக்கட்டளை மற்றும் தொழில்")}
            </h2>
          </MotionReveal>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {organizations.map((org, idx) => (
              <MotionReveal key={org.name + idx} delay={idx * 0.08}>
                <div className="surface-card flex h-full items-start gap-4 rounded-3xl p-6 sm:p-8">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${
                      idx % 2 === 0
                        ? "bg-saffron-soft text-saffron-deep"
                        : "bg-bjp-green-soft text-bjp-green-deep"
                    }`}
                  >
                    {idx % 2 === 0 ? (
                      <HeartHandshake className="h-6 w-6" />
                    ) : (
                      <Building2 className="h-6 w-6" />
                    )}
                  </div>
                  <div>
                    <span className="inline-block rounded-full bg-white/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-saffron-deep">
                      {t(org.role, org.roleTa)}
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-bold text-ink">
                      {t(org.name, org.nameTa)}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-muted">
                      {t(org.description, org.descriptionTa)}
                    </p>
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
        </section>
      )}

      {/* Future Plans Roadmap */}
      {futurePlans.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6 lg:px-8">
          <MotionReveal>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-bjp-green-deep">
              <Compass className="h-4 w-4" />
              {t("Organizational Roadmap", "அமைப்பு வளர்ச்சித் திட்டம்")}
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
              {t("Future Plans", "எதிர்காலத் திட்டங்கள்")}
            </h2>
          </MotionReveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {futurePlans.map((plan, idx) => (
              <MotionReveal key={plan.title + idx} delay={idx * 0.05}>
                <div className="surface-card flex h-full flex-col rounded-3xl p-6">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-saffron to-saffron-deep text-xs font-bold text-white shadow-xs">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-ink">
                    {t(plan.title, plan.titleTa)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-muted">
                    {t(plan.description, plan.descriptionTa)}
                  </p>
                </div>
              </MotionReveal>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
