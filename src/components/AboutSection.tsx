import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ABOUT_TEAM_IMAGE, BUILD_PROCESS, BUSINESS_CONTACT, TESTIMONIALS } from '../data/projects';
import { ArchitecturalVisual } from './ArchitecturalVisual';
import { EASE_ARCHITECTURAL, Reveal } from './MotionPrimitives';

export function AboutSection() {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  const activeStage = BUILD_PROCESS[activeStageIdx];
  const activeTestimonial = TESTIMONIALS[testimonialIdx];
  const progressRatio = (activeStageIdx + 1) / BUILD_PROCESS.length;

  const handlePrevTestimonial = () => {
    setTestimonialIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNextTestimonial = () => {
    setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section id="about" className="bg-[#F8FAFC] border-b border-slate-200 py-20 lg:py-24">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        {/* About Narrative + Team Engineering Photo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <Reveal className="lg:col-span-6">
            <div className="w-full aspect-[4/3] lg:aspect-auto lg:h-full min-h-[320px] rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
              <ArchitecturalVisual
                src={ABOUT_TEAM_IMAGE}
                alt="Aarjay Homes residential architect and chief site engineer reviewing structural construction blueprints on site"
                title="Aarjay Homes Engineering Team"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 flex flex-col justify-between py-1">
            <div>
              <p className="text-sm font-medium text-[#1E40AF] mb-2">
                About Aarjay Homes Pvt. Ltd.
              </p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-[36px] font-bold tracking-tight text-[#0B2545]">
                Where engineering precision and residential quality meet expectations.
              </h2>
              <p className="mt-5 text-[15px] lg:text-base text-slate-600 leading-relaxed">
                Headquartered at Emgee Square on M. G. Road, Ernakulam, Aarjay Homes Pvt. Ltd. was
                established to bring structured engineering discipline to custom home building
                across Kerala. We cap our active portfolio so a dedicated senior engineer oversees
                every build daily.
              </p>
              <p className="mt-4 text-[15px] lg:text-base text-slate-600 leading-relaxed">
                Every material grade—from ISI-certified TMT steel and pile foundations to monsoon
                waterproofing and teak joinery—is documented in your signed INR schedule prior to
                groundbreaking, with stage-linked payments released only after verified inspections.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <p className="font-mono text-xs text-slate-500">Corporate Office</p>
                <p className="mt-1 font-display text-sm font-semibold text-[#0B2545]">
                  Emgee Square, M. G. Road, Ernakulam · {BUSINESS_CONTACT.licenseNumber}
                </p>
              </div>
              <div>
                <p className="font-mono text-xs text-slate-500">Quality Assurance</p>
                <p className="mt-1 font-display text-sm font-semibold text-[#0B2545]">
                  48-Point Structural Audit · Weekly NRI Photo Logs
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Interactive 5-Step Home Building Journey Timeline */}
        <div className="mt-20 pt-16 border-t border-slate-200">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#1E40AF] mb-2">How We Build</p>
              <h3 className="font-display text-2xl lg:text-[32px] font-bold tracking-tight text-[#0B2545]">
                Five transparent stages from plot assessment to keys in hand.
              </h3>
            </div>
            <p className="font-mono text-xs text-slate-500 tabular-nums">
              Stage {activeStage.step} of 0{BUILD_PROCESS.length} · {activeStage.timeline}
            </p>
          </Reveal>

          {/* Animated Progress Track + Clickable Step Triggers */}
          <div className="relative">
            <div className="hidden lg:block h-[2px] w-full bg-slate-200 mb-6 overflow-hidden">
              <motion.div
                animate={{ scaleX: progressRatio }}
                transition={{ duration: 0.35, ease: EASE_ARCHITECTURAL }}
                className="h-full bg-[#1E40AF] origin-left"
              />
            </div>

            <div
              role="tablist"
              aria-label="5-stage home construction journey"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3"
            >
              {BUILD_PROCESS.map((stage, idx) => {
                const isActive = idx === activeStageIdx;
                const isReached = idx <= activeStageIdx;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveStageIdx(idx)}
                    className={`text-left p-4 rounded-lg border transition-colors duration-150 cursor-pointer ${
                      isActive
                        ? 'bg-[#0B2545] text-white border-[#0B2545]'
                        : isReached
                        ? 'bg-white text-[#0B2545] border-slate-300 hover:border-[#1E40AF]'
                        : 'bg-white/70 text-slate-600 border-slate-200 hover:bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 font-mono text-xs tabular-nums">
                      <span className={isActive ? 'text-blue-200 font-semibold' : 'text-[#1E40AF] font-semibold'}>
                        {stage.step}
                      </span>
                      <span className={isActive ? 'text-blue-200/80' : 'text-slate-400'}>
                        {stage.timeline}
                      </span>
                    </div>
                    <p className="mt-2 font-display text-sm font-semibold leading-snug">
                      {stage.title}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Animated Stage Detail Spotlight */}
          <div className="mt-6 bg-white border border-slate-200 rounded-lg p-6 sm:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage.step}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: EASE_ARCHITECTURAL }}
                className="flex flex-col lg:flex-row lg:items-center justify-between gap-6"
              >
                <div className="max-w-3xl">
                  <div className="flex items-center gap-3 text-xs font-mono text-slate-500 tabular-nums">
                    <span className="text-[#1E40AF] font-semibold">Stage {activeStage.step}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeStage.timeline}</span>
                  </div>
                  <h4 className="mt-2 font-display text-xl font-bold text-[#0B2545]">
                    {activeStage.title}
                  </h4>
                  <p className="mt-2.5 text-[15px] text-slate-600 leading-relaxed">
                    {activeStage.detail}
                  </p>
                  <p className="mt-4 text-xs font-mono font-medium text-[#0B2545]">
                    {activeStage.checkpoint}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0 self-start lg:self-center">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveStageIdx((prev) =>
                        prev === 0 ? BUILD_PROCESS.length - 1 : prev - 1
                      )
                    }
                    aria-label="Previous construction stage"
                    className="w-10 h-10 inline-flex items-center justify-center rounded-md border border-slate-200 text-[#0B2545] hover:border-[#0B2545] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveStageIdx((prev) => (prev + 1) % BUILD_PROCESS.length)
                    }
                    aria-label="Next construction stage"
                    className="w-10 h-10 inline-flex items-center justify-center rounded-md bg-[#0B2545] text-white hover:bg-[#1E40AF] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Interactive Homeowner Stories Carousel */}
        <div className="mt-16 pt-14 border-t border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-sm font-medium text-[#1E40AF] mb-1.5">Homeowner Stories</p>
              <h3 className="font-display text-2xl font-bold tracking-tight text-[#0B2545]">
                Verified handovers across Ernakulam &amp; Greater Kochi.
              </h3>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-slate-500 tabular-nums">
                0{testimonialIdx + 1} / 0{TESTIMONIALS.length}
              </span>
              <button
                type="button"
                onClick={handlePrevTestimonial}
                aria-label="Previous homeowner review"
                className="w-9 h-9 inline-flex items-center justify-center rounded-md bg-white border border-slate-200 text-[#0B2545] hover:border-[#0B2545] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNextTestimonial}
                aria-label="Next homeowner review"
                className="w-9 h-9 inline-flex items-center justify-center rounded-md bg-white border border-slate-200 text-[#0B2545] hover:border-[#0B2545] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-7 sm:p-10 min-h-[210px] flex flex-col justify-between overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={activeTestimonial.name}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.3, ease: EASE_ARCHITECTURAL }}
                className="flex flex-col justify-between h-full"
              >
                <p className="text-base sm:text-lg lg:text-xl text-slate-800 leading-relaxed max-w-4xl">
                  &ldquo;{activeTestimonial.quote}&rdquo;
                </p>
                <footer className="mt-7 pt-5 border-t border-slate-100 flex flex-wrap items-baseline justify-between gap-3">
                  <div>
                    <p className="font-display text-sm font-semibold text-[#0B2545]">
                      {activeTestimonial.name}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">{activeTestimonial.role}</p>
                  </div>
                  <p className="font-mono text-xs text-[#1E40AF] tabular-nums">
                    {activeTestimonial.metric}
                  </p>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
