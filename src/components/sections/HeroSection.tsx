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
  "18+ years completed corporate experience",
  "SPSS & Quantum specialist",
  "Independent project consulting",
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
        <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 xl:gap-14 items-center pb-16 pt-24 sm:pb-24 sm:pt-32 md:pt-36 lg:pb-28 lg:pt-40">
          {/* Left: editorial content (lg:col-span-7) */}
          <motion.div
            className="lg:col-span-7"
            variants={container}
            initial="hidden"
            animate="visible"
          >
            <motion.p
              variants={item}
              className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-steel"
            >
              DATA OPERATIONS & MARKET RESEARCH SPECIALIST
            </motion.p>

            <motion.h1
              variants={item}
              className="mt-5 sm:mt-6 font-display font-bold text-navy text-3xl sm:text-5xl lg:text-6xl leading-[1.1] tracking-[-0.025em]"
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
              className="mt-5 sm:mt-6 max-w-xl text-base leading-relaxed text-steel md:text-[17px]"
            >
              18+ years of hands-on experience in end-to-end market research
              data processing, statistical tabulation (SPSS & Quantum), and
              multi-market quality assurance.
            </motion.p>

            <motion.div
              variants={item}
              className="mt-8 sm:mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
            >
              <Button href="#portfolio" className="w-full sm:w-auto" arrow>
                View My Work
              </Button>
              <Button href="#contact" variant="secondary" className="w-full sm:w-auto" arrow>
                Get in Touch
              </Button>
            </motion.div>

            <motion.p
              variants={item}
              className="mt-9 sm:mt-12 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-steel"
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

                <div className="absolute left-3.5 top-3.5 sm:left-5 sm:top-5 z-10">
                  <span className="rounded-full bg-white/10 px-2.5 sm:px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.18em] text-white/80">
                    SPSS · Quantum
                  </span>
                </div>
                <div className="absolute right-3.5 top-3.5 sm:right-5 sm:top-5 z-10">
                  <span className="rounded-full bg-white/10 px-2.5 sm:px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.18em] text-white/80">
                    34-Market Scale
                  </span>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE, delay: 0.45 }}
                className="relative mt-3 sm:mt-0 sm:absolute sm:-bottom-4 sm:left-4 sm:right-auto lg:-left-6 lg:-bottom-5 z-20 sm:max-w-[280px] rounded-lg border border-[#E2E6EA] bg-white px-4 sm:px-5 py-3.5 sm:py-4 shadow-sm"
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
