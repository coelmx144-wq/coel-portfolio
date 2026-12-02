import type { Metadata } from "next";
import {
  Phone,
  MessageSquare,
  Mail,
  UserPlus,
  ExternalLink,
  MapPin,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Coel Nelson — Contact",
  description:
    "Digital business card for Coel Nelson — Local Web Developer & Digital Solutions Specialist serving the Kenai Peninsula, Alaska. Call, text, email, or save contact.",
  robots: { index: true, follow: true },
};

const PHONE_DISPLAY = "(907) 398-6563";
const PHONE_TEL = "+19073986563";
const PHONE_SMS = "+19073986563";
const EMAIL = "coeldnelson@outlook.com";
const VCARD_URL = "/coel-nelson.vcf";
const PORTFOLIO_URL = "https://coel-portfolio.vercel.app/";

export default function ContactPage() {
  return (
    <main className="flex-1 flex items-center justify-center px-5 py-10 md:py-16">
      <div className="w-full max-w-[440px]">
        {/* Card */}
        <div className="glass-card rounded-2xl overflow-hidden border border-[var(--border-color)] shadow-2xl shadow-indigo-500/5">
          {/* Header band */}
          <div
            className="relative h-28 md:h-32"
            style={{
              background:
                "linear-gradient(135deg, var(--accent) 0%, var(--accent-hover) 100%)",
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent" />
          </div>

          {/* Avatar / monogram */}
          <div className="flex justify-center -mt-14 md:-mt-16">
            <div
              className="h-28 w-28 md:h-32 md:w-32 rounded-full border-4 border-[var(--bg-surface)] bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-4xl md:text-5xl font-semibold shadow-lg"
              aria-label="Coel Nelson"
            >
              CN
            </div>
          </div>

          {/* Identity */}
          <div className="px-6 md:px-8 pt-5 pb-6 text-center">
            <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
              Coel Nelson
            </h1>
            <p className="mt-2 text-sm md:text-base text-[var(--text-secondary)] leading-snug">
              Local Web Developer &amp; Digital Solutions Specialist
            </p>
            <p className="mt-3 inline-flex items-center gap-1.5 text-xs md:text-sm text-[var(--text-muted)]">
              <MapPin size={14} aria-hidden="true" />
              Serving the Kenai Peninsula, Alaska
            </p>
          </div>

          {/* Action buttons */}
          <div className="px-6 md:px-8 pb-7 space-y-3">
            <a
              href={`tel:${PHONE_TEL}`}
              className="group flex items-center justify-center gap-2.5 w-full h-12 md:h-14 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-medium text-base transition-colors shadow-lg shadow-indigo-500/20"
            >
              <Phone size={20} aria-hidden="true" />
              Call Me
              <span className="ml-1 text-white/80 text-sm font-normal">
                {PHONE_DISPLAY}
              </span>
            </a>

            <a
              href={`sms:${PHONE_SMS}`}
              className="group flex items-center justify-center gap-2.5 w-full h-12 md:h-14 rounded-xl bg-[var(--bg-muted)] hover:bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-primary)] font-medium text-base transition-colors"
            >
              <MessageSquare size={20} aria-hidden="true" />
              Text Me
            </a>

            <a
              href={`mailto:${EMAIL}`}
              className="group flex items-center justify-center gap-2.5 w-full h-12 md:h-14 rounded-xl bg-[var(--bg-muted)] hover:bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-primary)] font-medium text-base transition-colors"
            >
              <Mail size={20} aria-hidden="true" />
              Email Me
            </a>

            <a
              href={VCARD_URL}
              download="Coel-Nelson.vcf"
              className="group flex items-center justify-center gap-2.5 w-full h-12 md:h-14 rounded-xl bg-[var(--bg-muted)] hover:bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-primary)] font-medium text-base transition-colors"
            >
              <UserPlus size={20} aria-hidden="true" />
              Save Contact
            </a>

            <a
              href={PORTFOLIO_URL}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-center gap-2.5 w-full h-12 md:h-14 rounded-xl bg-transparent hover:bg-[var(--bg-muted)] border border-[var(--border-color)] text-[var(--text-secondary)] font-medium text-base transition-colors"
            >
              View Portfolio
              <ExternalLink size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Footer line */}
        <p className="mt-6 text-center text-xs text-[var(--text-muted)]">
          Kenai Peninsula, Alaska · Available for local projects
        </p>
      </div>
    </main>
  );
}
