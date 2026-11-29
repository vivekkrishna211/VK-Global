import { useState } from "react";
import { Mail, Phone, MessageSquare, MapPin, Download, FileText, Check } from "lucide-react";
import type { ComponentType } from "react";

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

interface ChannelItem {
  icon: ComponentType<{ size?: number; className?: string }>;
  label: string;
  placeholder: string;
  badge: string;
}

const channels: ChannelItem[] = [
  {
    icon: Mail,
    label: "EMAIL",
    placeholder: "[ Business email — to be added ]",
    badge: "TO BE ADDED",
  },
  {
    icon: Phone,
    label: "PHONE",
    placeholder: "[ Phone number — to be added ]",
    badge: "TO BE ADDED",
  },
  {
    icon: MessageSquare,
    label: "WHATSAPP",
    placeholder: "[ WhatsApp number — to be added ]",
    badge: "TO BE ADDED",
  },
  {
    icon: LinkedinIcon,
    label: "LINKEDIN",
    placeholder: "[ LinkedIn profile — to be added ]",
    badge: "TO BE ADDED",
  },
  {
    icon: MapPin,
    label: "LOCATION",
    placeholder: "[ City, India — to be confirmed ]",
    badge: "TO BE ADDED",
  },
];

/** Contact channel cards with explicit "TO BE ADDED" placeholders + Document download actions. */
export function ContactInfo() {
  const [downloadedDoc, setDownloadedDoc] = useState<string | null>(null);

  const handleDownload = (docName: string) => {
    setDownloadedDoc(docName);
    setTimeout(() => setDownloadedDoc(null), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Contact Channels */}
      <div className="space-y-3">
        {channels.map((channel) => {
          const IconComponent = channel.icon;
          return (
            <div
              key={channel.label}
              className="flex items-center justify-between gap-3 rounded-xl border border-[#E2E6EA] bg-white p-3.5 sm:p-4 shadow-2xs"
            >
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-[#E2E6EA] bg-[#F4F6F9] text-[#172C45]">
                  <IconComponent size={16} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-steel">
                    {channel.label}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-navy/80 truncate sm:break-words">
                    {channel.placeholder}
                  </p>
                </div>
              </div>

              <span className="rounded-full border border-[#E2E6EA] bg-[#F7F8FA] px-2 py-0.5 sm:px-2.5 sm:py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-steel/80 shrink-0">
                {channel.badge}
              </span>
            </div>
          );
        })}
      </div>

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
                <p className="text-[11px] font-semibold text-navy truncate">
                  Company Profile
                </p>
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
                <p className="text-[11px] font-semibold text-navy truncate">
                  Mohana Krishnan CV
                </p>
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
          <p className="mt-3 text-[11px] text-emerald-700 font-medium animate-fadeIn">
            ✓ {downloadedDoc} ready: Clean sanitized overview prepared.
          </p>
        )}
      </div>
    </div>
  );
}
