import { motion } from "framer-motion";
import { Button } from "../common/Button";
import { DataFlowVisual } from "../visuals/DataFlowVisual";
import { Ticker } from "../common/Ticker";
import { MetricsStrip } from "../home/MetricsStrip";
import { AssociationsStrip } from "../home/AssociationsStrip";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

const attribution = [
  "Founded & led by Mohana Krishnan",
  "18+ years completed corporate experience",
  "SPSS & Quantum specialist",
];

export function HeroSection() {
  return (
    <div id="home" className="scroll-mt-16">
      <section
        className="relative overflow-hidden bg-white"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(23, 44, 69, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(23, 44, 69, 0.04) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      >
        <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 xl:gap-14 items-center pb-20 pt-28 sm:pb-24 sm:pt-32 md:pt-36 lg:pb-28 lg:pt-40">
          {/* Left: editorial content (lg:col-span-7) */}
          <motion.div
            className="lg:col-span-7"
            variants={container}
            initial="hidden"
            animate="visible"
          >
            <motion.p
              variants={item}
              className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold uppercase tracking-[0.16em] text-steel"
            >
              VK GLOBAL | DATA OPERATIONS & MARKET RESEARCH
            </motion.p>

            <motion.h1
              variants={item}
              className="mt-6 font-display font-bold text-navy text-[clamp(2.15rem,4.5vw,3.875rem)] leading-[1.08] tracking-[-0.025em]"
              style={{ textWrap: "balance" }}
            >
              Turning Complex Data Into{" "}
              <em className="font-serif italic font-normal text-navy">
                Meaningful
              </em>{" "}
              Insights.
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-6 max-w-xl text-base leading-relaxed text-steel md:text-[17px]"
            >
              VK Global delivers expert data processing, market research
              operations, and statistical analysis (SPSS & Quantum). Founded and
              personally run by Mohana Krishnan, we leverage 18+ years of
              industry-leading experience to ensure precision and quality for
              international projects.
            </motion.p>

            <motion.div
              variants={item}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <Button href="#services" arrow>
                Explore Services
              </Button>
              <Button href="#portfolio" variant="secondary" arrow>
                View Case Studies
              </Button>
            </motion.div>

            <motion.p
              variants={item}
              className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-steel"
            >
              {attribution.map((line, index) => (
                <span key={line} className="flex items-center gap-3">
                  {index > 0 && (
                    <span
                      className="size-1 rounded-full bg-bronze"
                      aria-hidden="true"
                    />
                  )}
                  {line}
                </span>
              ))}
            </motion.p>
          </motion.div>

          {/* Right: navy visual card + floating statement card (lg:col-span-5) */}
          <motion.div
            className="lg:col-span-5 relative"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.2 }}
          >
            <div className="relative aspect-[4/3.6] w-full">
              <div className="relative h-full w-full overflow-hidden rounded-xl bg-navy border border-navy/20 shadow-md">
                <DataFlowVisual />

                <div className="absolute left-5 top-5 z-10">
                  <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/80">
                    SPSS · Quantum
                  </span>
                </div>
                <div className="absolute right-5 top-5 z-10">
                  <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/80">
                    34-Market Scale
                  </span>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE, delay: 0.45 }}
                className="absolute -bottom-4 left-3 right-3 sm:right-auto sm:left-4 lg:-left-6 lg:-bottom-5 z-20 max-w-[280px] rounded-lg border border-[#E2E6EA] bg-white px-4 sm:px-5 py-3.5 sm:py-4 shadow-sm"
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-steel">
                  GUIDING PRINCIPLE
                </p>
                <p className="mt-1.5 font-serif text-sm italic leading-snug text-navy">
                  "Precision in Data. Confidence in Decisions."
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      <Ticker />
      <MetricsStrip />
      <AssociationsStrip />
    </div>
  );
}
