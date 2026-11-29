import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, X } from "lucide-react";
import type { CaseStudyItem } from "../../data/caseStudy";
import { Button } from "../common/Button";

/**
 * In-page modal displaying full case study details without changing the URL.
 */
export function CaseStudyModal({
  study,
  onClose,
}: {
  study: CaseStudyItem | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!study) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [study, onClose]);

  return (
    <AnimatePresence>
      {study && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 bg-[#0F1E30]/70 backdrop-blur-xs"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#E2E6EA] bg-white shadow-2xl"
          >
            {/* Dark Navy Modal Header */}
            <div className="sticky top-0 z-20 flex items-start justify-between gap-4 bg-[#172C45] px-5 py-5 sm:px-8 sm:py-6 text-white">
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C8B296]">
                  {study.category} · {study.marketsLabel}
                </p>
                <h3
                  id="case-study-modal-title"
                  className="mt-1.5 font-display text-lg sm:text-2xl font-bold leading-snug"
                >
                  {study.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study details"
                className="flex size-11 min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white hover:text-[#172C45] cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-7 sm:space-y-8 p-5 sm:p-8">
              {/* Highlights Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {study.highlights.map((h) => (
                  <div
                    key={h.label}
                    className="rounded-xl border border-[#E2E6EA] bg-[#F7F8FA] p-4"
                  >
                    <span className="block font-display text-xl font-bold text-navy">
                      {h.value}
                    </span>
                    <span className="mt-1 block text-[11px] leading-tight text-steel">
                      {h.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Project Background */}
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-steel">
                  PROJECT CONTEXT
                </p>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-charcoal/85">
                  {study.background.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>

              {/* Operational Challenges */}
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-steel">
                  CHALLENGES ADDRESSED
                </p>
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {study.challenges.map((ch) => (
                    <div
                      key={ch.title}
                      className="rounded-lg border border-[#E2E6EA] bg-white p-4"
                    >
                      <h4 className="font-display text-xs font-bold text-navy">
                        {ch.title}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-steel">
                        {ch.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Execution & Methodology */}
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-steel">
                  METHODOLOGY & EXECUTION
                </p>
                <ol className="mt-4 space-y-3 border-l border-[#E2E6EA] pl-5">
                  {study.approach.map((step, i) => (
                    <li key={step.title} className="relative">
                      <span className="text-[10px] font-bold text-[#A88C68]">
                        STEP {String(i + 1).padStart(2, "0")}
                      </span>
                      <h4 className="font-display text-xs font-semibold text-navy">
                        {step.title}
                      </h4>
                      <p className="mt-0.5 text-xs text-steel leading-relaxed">
                        {step.description}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Outcomes */}
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-steel">
                  VERIFIED OUTCOMES
                </p>
                <div className="mt-3 space-y-2.5">
                  {study.outcomes.map((o) => (
                    <div key={o.title} className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-[#172C45] text-white">
                        <Check size={10} strokeWidth={3} />
                      </span>
                      <p className="text-xs leading-relaxed text-charcoal">
                        <strong className="font-semibold text-navy">{o.title}:</strong>{" "}
                        {o.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tools & Note */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#E2E6EA] pt-5">
                <div className="flex flex-wrap gap-2">
                  {study.tools.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-[#E2E6EA] bg-[#F7F8FA] px-3 py-1 text-[11px] font-semibold text-navy"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <Button href="#contact" onClick={onClose} size="sm" className="w-full sm:w-auto shrink-0" arrow>
                  Discuss a Similar Project
                </Button>
              </div>

              <p className="text-[11px] italic text-steel leading-relaxed">
                {study.note}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
