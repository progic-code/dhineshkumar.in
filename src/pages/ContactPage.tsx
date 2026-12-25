import { useState, type FormEvent } from "react";
import { z } from "zod";
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { MotionReveal } from "@/components/MotionReveal";
import { useSiteData } from "@/components/SiteProvider";
import { useLanguage } from "@/components/LanguageProvider";
import { submitContactMessage } from "@/lib/repository";
import { trackEvent } from "@/components/GoogleAnalytics";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  phone: z.string().trim().max(30),
  subject: z.string().trim().min(2, "Please enter a subject.").max(160),
  message: z.string().trim().min(8, "Please enter a brief message.").max(2000),
});

export default function ContactPage() {
  const { profile, isLiveFirebase } = useSiteData();
  const { t } = useLanguage();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    const parsed = contactSchema.safeParse(form);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check your inputs.");
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitContactMessage(parsed.data);
      trackEvent("contact_form_submit", { savedToFirebase: result.savedToFirebase });
      setSuccessMsg(
        result.savedToFirebase
          ? t(
              "Thank you! Your message has been sent to the office inbox.",
              "நன்றி! உங்கள் செய்தி அலுவலக இன்பாக்ஸில் சேமிக்கப்பட்டது."
            )
          : t(
              "Thank you! Your message has been saved locally (demo mode). Connect Firebase to receive live notifications.",
              "நன்றி! உங்கள் செய்தி உள்ளூர் முன்னோட்டத்தில் சேமிக்கப்பட்டது."
            )
      );
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send message.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <PageHeader
        eyebrow={t("Get in Touch", "தொடர்புக்கு")}
        title={t("Contact Public Office", "மக்கள் தொடர்பு அலுவலகம்")}
        subtitle={t(
          "Reach out for official invitations, constituency concerns, media coordination, or organizational outreach.",
          "அதிகாரப்பூர்வ அழைப்புகள், தொகுதிப் பிரச்சனைகள், ஊடகத் தொடர்பு மற்றும் கட்சிப் பணிகளுக்குத் தொடர்பு கொள்ளவும்."
        )}
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Office Card */}
          <MotionReveal className="space-y-6 lg:col-span-5">
            <div className="surface-card rounded-3xl p-7">
              <h2 className="font-display text-2xl font-bold text-ink">
                {t("Office Details", "தொடர்பு விவரம்")}
              </h2>
              <p className="mt-1 text-sm text-slate-muted">
                {t(
                  "Direct contact details for C. Dhinesh Kumar, MBA (BJP Tamil Nadu).",
                  "C. தினேஷ்குமார், MBA — மாநிலச் செயலாளர், பிரச்சாரப் பிரிவு."
                )}
              </p>

              <ul className="mt-6 space-y-5 text-sm">
                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-saffron-soft text-saffron-deep">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="font-semibold text-ink">
                      {t("Location", "இடம்")}
                    </div>
                    <div className="mt-0.5 text-slate-muted">
                      {t(profile.officeAddress, profile.officeAddressTa)}
                    </div>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-bjp-green-soft text-bjp-green-deep">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="font-semibold text-ink">
                      {t("Phone / WhatsApp", "தொலைபேசி / WhatsApp")}
                    </div>
                    <a
                      href={`tel:${profile.phone.replace(/\s/g, "")}`}
                      className="mt-0.5 block text-slate-muted hover:text-ink"
                    >
                      {profile.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-saffron-soft text-saffron-deep">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="font-semibold text-ink">
                      {t("Email", "மின்னஞ்சல்")}
                    </div>
                    <a
                      href={`mailto:${profile.email}`}
                      className="mt-0.5 block text-slate-muted hover:text-ink"
                    >
                      {profile.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-bjp-green-soft text-bjp-green-deep">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="font-semibold text-ink">
                      {t("Appointments", "சந்திப்பு நேரம்")}
                    </div>
                    <div className="mt-0.5 text-slate-muted">
                      {t(profile.officeHours, profile.officeHoursTa)}
                    </div>
                  </div>
                </li>
              </ul>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/${profile.whatsapp.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-bjp-green-deep px-5 py-2.5 text-xs font-semibold text-white hover:bg-bjp-green"
                >
                  <MessageSquare className="h-4 w-4" />
                  {t("WhatsApp Office", "WhatsApp தொடர்பு")}
                </a>
                <a
                  href={`tel:${profile.phone.replace(/\s/g, "")}`}
                  className="glass-pill inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-ink hover:border-saffron"
                >
                  <Phone className="h-4 w-4 text-saffron-deep" />
                  {t("Call Now", "அழைக்க")}
                </a>
              </div>
            </div>

            {profile.mapEmbedUrl ? (
              <div className="surface-card overflow-hidden rounded-3xl">
                <iframe
                  src={profile.mapEmbedUrl}
                  title="Office Location"
                  className="h-60 w-full border-0"
                  loading="lazy"
                />
              </div>
            ) : (
              <div className="surface-card flex h-44 items-center justify-center rounded-3xl p-6 text-center text-sm text-slate-muted">
                <div>
                  <MapPin className="mx-auto mb-2 h-6 w-6 text-saffron" />
                  <p className="font-medium text-ink">
                    {t("Tindivanam, Villupuram District", "திண்டிவனம், விழுப்புரம் மாவட்டம்")}
                  </p>
                  <p className="mt-1 text-xs">
                    {t(
                      "Exact office map pin can be added in Admin → Profile Settings.",
                      "துல்லியமான அலுவலக வரைபடத்தை நிர்வாகப் பக்கத்தில் சேர்க்கலாம்."
                    )}
                  </p>
                </div>
              </div>
            )}
          </MotionReveal>

          {/* Inquiry Form */}
          <MotionReveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="surface-card rounded-3xl p-7 sm:p-9"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-2xl font-bold text-ink">
                  {t("Send a Message", "செய்தி அனுப்பவும்")}
                </h2>
                <span
                  className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                    isLiveFirebase
                      ? "bg-bjp-green-soft text-bjp-green-deep"
                      : "bg-saffron-soft text-saffron-deep"
                  }`}
                >
                  {isLiveFirebase
                    ? t("Connected to Firebase", "Firebase இணைக்கப்பட்டுள்ளது")
                    : t("Local Demo Mode", "உள்ளூர் முன்னோட்டம்")}
                </span>
              </div>
              <p className="mt-1.5 text-sm text-slate-muted">
                {t(
                  "Share your concern, invitation, or inquiry directly with the office team.",
                  "உங்கள் கோரிக்கை, அழைப்பு அல்லது கருத்தை நேரடியாகப் பகிரவும்."
                )}
              </p>

              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-ink">
                    {t("Full Name *", "பெயர் *")}
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder={t("Your name", "உங்கள் பெயர்")}
                    className="glass-input mt-2 w-full rounded-xl px-4 py-3 text-sm text-ink outline-none transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-ink">
                    {t("Email *", "மின்னஞ்சல் *")}
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="glass-input mt-2 w-full rounded-xl px-4 py-3 text-sm text-ink outline-none transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-ink">
                    {t("Phone Number", "தொலைபேசி எண்")}
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98XXX XXXXX"
                    className="glass-input mt-2 w-full rounded-xl px-4 py-3 text-sm text-ink outline-none transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-ink">
                    {t("Subject *", "பொருள் *")}
                  </label>
                  <input
                    type="text"
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder={t(
                      "Invitation / Inquiry / Grievance",
                      "அழைப்பு / விசாரணை / கோரிக்கை"
                    )}
                    className="glass-input mt-2 w-full rounded-xl px-4 py-3 text-sm text-ink outline-none transition"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink">
                  {t("Message *", "செய்தி *")}
                </label>
                <textarea
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder={t("Write your message here...", "உங்கள் செய்தியை எழுதவும்...")}
                  className="glass-input mt-2 w-full resize-none rounded-xl px-4 py-3 text-sm text-ink outline-none transition"
                />
              </div>

              {error && (
                <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </div>
              )}

              {successMsg && (
                <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-bjp-green/25 bg-bjp-green-soft px-4 py-3 text-sm text-bjp-green-deep">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{successMsg}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-saffron to-saffron-deep px-8 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {submitting
                  ? t("Sending...", "அனுப்புகிறது...")
                  : t("Submit Message", "செய்தியைச் சமர்ப்பிக்கவும்")}
              </button>
            </form>
          </MotionReveal>
        </div>
      </section>
    </div>
  );
}
