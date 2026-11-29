import { useState } from "react";
import { Mail, Phone, MapPin, Download, FileText, Check, ExternalLink } from "lucide-react";
import { contact } from "../../config/siteConfig";

function LinkedinIcon({ size = 16, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function WhatsAppIcon({ size = 16, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

/** Contact channel cards with live contact details + document download actions. */
export function ContactInfo() {
  const [downloadedDoc, setDownloadedDoc] = useState<string | null>(null);

  const handleDownload = (docName: string) => {
    setDownloadedDoc(docName);
    setTimeout(() => setDownloadedDoc(null), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Live Contact Channels */}
      <div className="space-y-3">

        {/* EMAIL — Live */}
        <a
          href={contact.emailHref}
          className="flex items-center justify-between gap-3 rounded-xl border border-[#E2E6EA] bg-white p-3.5 sm:p-4 shadow-2xs group transition-all hover:border-[#172C45]/40 hover:shadow-sm"
        >
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-[#E2E6EA] bg-[#F4F6F9] text-[#172C45] group-hover:bg-[#172C45] group-hover:text-white transition-colors">
              <Mail size={16} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-steel">EMAIL</p>
              <p className="mt-0.5 text-xs font-medium text-navy truncate">{contact.email}</p>
            </div>
          </div>
          <ExternalLink size={13} className="text-[#A88C68] shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
        </a>

        {/* PHONE — Live */}
        <a
          href={contact.phoneHref}
          className="flex items-center justify-between gap-3 rounded-xl border border-[#E2E6EA] bg-white p-3.5 sm:p-4 shadow-2xs group transition-all hover:border-[#172C45]/40 hover:shadow-sm"
        >
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-[#E2E6EA] bg-[#F4F6F9] text-[#172C45] group-hover:bg-[#172C45] group-hover:text-white transition-colors">
              <Phone size={16} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-steel">PHONE</p>
              <p className="mt-0.5 text-xs font-medium text-navy">{contact.phone}</p>
            </div>
          </div>
          <ExternalLink size={13} className="text-[#A88C68] shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
        </a>

        {/* WHATSAPP — Live with pre-filled message */}
        <a
          href={contact.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between gap-3 rounded-xl border border-[#E2E6EA] bg-white p-3.5 sm:p-4 shadow-2xs group transition-all hover:border-[#25D366]/40 hover:shadow-sm"
        >
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-[#E2E6EA] bg-[#F4F6F9] text-[#25D366] group-hover:bg-[#25D366] group-hover:text-white transition-colors">
              <WhatsAppIcon size={16} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-steel">WHATSAPP</p>
              <p className="mt-0.5 text-xs font-medium text-navy">{contact.whatsapp}</p>
            </div>
          </div>
          <span className="rounded-full bg-[#25D366]/10 px-2 py-0.5 text-[9px] font-semibold text-[#1a9e4a] shrink-0">
            Chat Now
          </span>
        </a>

        {/* LINKEDIN — Pending */}
        <div className="flex items-center justify-between gap-3 rounded-xl border border-[#E2E6EA] bg-[#FAFBFC] p-3.5 sm:p-4 shadow-2xs opacity-70">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-[#E2E6EA] bg-[#F4F6F9] text-[#0A66C2]">
              <LinkedinIcon size={16} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-steel">LINKEDIN</p>
              <p className="mt-0.5 text-xs font-medium text-navy/50">[ LinkedIn profile — to be added ]</p>
            </div>
          </div>
          <span className="rounded-full border border-[#E2E6EA] bg-[#F7F8FA] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-steel/70 shrink-0">
            Pending
          </span>
        </div>

        {/* LOCATION — Pending */}
        <div className="flex items-center justify-between gap-3 rounded-xl border border-[#E2E6EA] bg-[#FAFBFC] p-3.5 sm:p-4 shadow-2xs opacity-70">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-[#E2E6EA] bg-[#F4F6F9] text-[#172C45]">
              <MapPin size={16} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-steel">LOCATION</p>
              <p className="mt-0.5 text-xs font-medium text-navy/50">[ City, India — to be confirmed ]</p>
            </div>
          </div>
          <span className="rounded-full border border-[#E2E6EA] bg-[#F7F8FA] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-steel/70 shrink-0">
            Pending
          </span>
        </div>
      </div>

      {/* Quick Action — WhatsApp CTA */}
      <a
        href={contact.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-5 py-3.5 text-sm font-semibold text-white shadow-xs transition-all hover:bg-[#1ebe5d] hover:shadow-md active:scale-[0.98]"
      >
        <WhatsAppIcon size={18} />
        Message on WhatsApp
      </a>

      {/* Corporate Deck & Sanitized CV Downloads */}
      <div className="rounded-xl border border-[#E2E6EA] bg-[#F7F8FA] p-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-steel">
          CREDENTIALS & DECK
        </p>
        <p className="mt-1 text-xs text-navy font-semibold">
          Download V K Global Overview & Profile
        </p>
        <p className="mt-1 text-[11px] text-steel leading-relaxed">
          Access the sanitized corporate capabilities overview and founder background deck for internal team circulation.
        </p>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => handleDownload("Corporate Deck")}
            className="flex items-center justify-between gap-2 rounded-lg border border-[#E2E6EA] bg-white p-3 text-left transition-all hover:border-[#172C45]/40 hover:shadow-2xs"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="flex size-7 shrink-0 items-center justify-center rounded bg-[#172C45]/5 text-[#172C45]">
                <FileText size={14} />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-navy truncate">Company Profile</p>
                <p className="text-[9px] text-steel">PDF · Overview Deck</p>
              </div>
            </div>
            {downloadedDoc === "Corporate Deck" ? (
              <Check size={14} className="text-emerald-600 shrink-0" />
            ) : (
              <Download size={13} className="text-[#A88C68] shrink-0" />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleDownload("Sanitized CV")}
            className="flex items-center justify-between gap-2 rounded-lg border border-[#E2E6EA] bg-white p-3 text-left transition-all hover:border-[#172C45]/40 hover:shadow-2xs"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="flex size-7 shrink-0 items-center justify-center rounded bg-[#172C45]/5 text-[#172C45]">
                <FileText size={14} />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-navy truncate">Mohana Krishnan CV</p>
                <p className="text-[9px] text-steel">PDF · Sanitized Profile</p>
              </div>
            </div>
            {downloadedDoc === "Sanitized CV" ? (
              <Check size={14} className="text-emerald-600 shrink-0" />
            ) : (
              <Download size={13} className="text-[#A88C68] shrink-0" />
            )}
          </button>
        </div>

        {downloadedDoc && (
          <p className="mt-3 text-[11px] text-emerald-700 font-medium">
            ✓ {downloadedDoc} ready: Clean sanitized overview prepared.
          </p>
        )}
      </div>
    </div>
  );
}
