import { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, ArrowRight, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { CAPABILITIES, HERO_SLIDES, PROOF_METRICS } from '../data/projects';
import { ArchitecturalVisual } from './ArchitecturalVisual';
import { AnimatedCounter, EASE_ARCHITECTURAL, Reveal } from './MotionPrimitives';

interface HomeSectionProps {
  onBookConsultation: () => void;
  onExploreProjects: () => void;
}

export function HomeSection({ onBookConsultation, onExploreProjects }: HomeSectionProps) {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [activeCapId, setActiveCapId] = useState(CAPABILITIES[0].id);

  const heroContainerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroContainerRef,
    offset: ['start start', 'end start'],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);

  useEffect(() => {
    if (heroPaused) return;
    const timer = window.setInterval(() => {
      setActiveSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [heroPaused]);

  const activeSlide = HERO_SLIDES[activeSlideIndex];
  const activeCap = CAPABILITIES.find((c) => c.id === activeCapId) ?? CAPABILITIES[0];

  const handlePrevSlide = () => {
    setActiveSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNextSlide = () => {
    setActiveSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section id="home" className="bg-white">
      {/* Full-Viewport Cinematic Architectural Hero Slider with Parallax */}
      <div
        ref={heroContainerRef}
        onMouseEnter={() => setHeroPaused(true)}
        onMouseLeave={() => setHeroPaused(false)}
        className="relative min-h-[82vh] lg:min-h-[90vh] flex flex-col justify-end overflow-hidden bg-[#061529]"
      >
        {/* Parallax Background Image Slideshow */}
        <motion.div
          style={{ y: parallaxY }}
          className="absolute inset-0 -top-12 -bottom-12 pointer-events-none"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={{ opacity: 0.25, scale: 1.07 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.2 }}
              transition={{ duration: 1.1, ease: EASE_ARCHITECTURAL }}
              className="w-full h-full"
            >
              <ArchitecturalVisual
                src={activeSlide.imageUrl}
                alt={activeSlide.projectLabel}
                title={activeSlide.projectLabel}
                className="w-full h-full object-cover"
              />
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Measured Architectural Navy Contrast Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#061529]/90 via-[#0B2545]/68 to-[#061529]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#061529]/92 via-transparent to-[#061529]/30"
        />

        {/* Foreground Content */}
        <div className="relative z-10 max-w-[1280px] w-full mx-auto px-6 lg:px-8 pt-28 pb-10 lg:pb-14">
          <div className="max-w-3xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: EASE_ARCHITECTURAL }}
              >
                <p className="text-sm font-medium text-blue-200 tracking-wide">
                  {activeSlide.kicker}
                </p>
                <h1 className="mt-4 font-display font-bold tracking-tight text-white leading-[1.06] text-[clamp(2.35rem,4.6vw,4rem)]">
                  {activeSlide.headline}
                </h1>
                <p className="mt-5 text-base lg:text-[17px] text-slate-200 leading-relaxed max-w-[58ch]">
                  {activeSlide.subcopy}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBookConsultation}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#0B2545] bg-white hover:bg-blue-50 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Schedule Site Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onExploreProjects}
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-white border border-white/35 hover:border-white hover:bg-white/10 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explore Completed Homes</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Bottom Hero Control Bar: Featured Caption + Slide Stepper */}
          <div className="mt-12 lg:mt-16 pt-6 border-t border-white/20 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <p className="font-display text-sm font-semibold text-white">
                {activeSlide.projectLabel}
              </p>
              <p className="mt-0.5 text-xs font-mono text-blue-200/85 tabular-nums">
                {activeSlide.projectMeta}
              </p>
            </div>

            <div className="flex items-center gap-5">
              {/* Slide index buttons */}
              <div className="flex items-center gap-2.5" role="tablist" aria-label="Hero showcase slides">
                {HERO_SLIDES.map((slide, idx) => {
                  const isCurrent = idx === activeSlideIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      aria-label={`View slide ${idx + 1}: ${slide.projectLabel}`}
                      onClick={() => setActiveSlideIndex(idx)}
                      className="group flex flex-col items-start gap-1.5 py-1 cursor-pointer"
                    >
                      <span
                        className={`font-mono text-[11px] tabular-nums transition-colors ${
                          isCurrent ? 'text-white font-semibold' : 'text-white/45 group-hover:text-white/75'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span className="block w-10 sm:w-12 h-[2px] bg-white/25 overflow-hidden">
                        {isCurrent && (
                          <motion.span
                            key={`bar-${activeSlide.id}-${heroPaused}`}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: heroPaused ? 0.25 : 6.4, ease: 'linear' }}
                            className="block w-full h-full bg-white origin-left"
                          />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Prev / Next Controls */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePrevSlide}
                  aria-label="Previous showcase slide"
                  className="w-9 h-9 inline-flex items-center justify-center rounded-md border border-white/25 text-white hover:bg-white/15 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNextSlide}
                  aria-label="Next showcase slide"
                  className="w-9 h-9 inline-flex items-center justify-center rounded-md border border-white/25 text-white hover:bg-white/15 transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Animated Brand Authority Counter Strip */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-12 lg:py-14">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-8">
            {PROOF_METRICS.map((metric, idx) => (
              <Reveal key={metric.label} delay={idx * 0.07} y={18} className="space-y-1.5">
                <p className="font-mono tabular-nums text-3xl lg:text-4xl font-semibold text-[#0B2545] tracking-tight">
                  <AnimatedCounter value={metric.value} />
                </p>
                <p className="font-display text-sm font-semibold text-slate-900">{metric.label}</p>
                <p className="text-xs text-slate-500 leading-relaxed">{metric.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Turnkey Services Flow ("What We Do") */}
      <div className="bg-[#F8FAFC] border-b border-slate-200 py-20 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#1E40AF] mb-2">Turnkey Expertise</p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-[36px] font-bold tracking-tight text-[#0B2545]">
                Architecture, engineering, and construction under one roof.
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Explore each discipline of our end-to-end Kerala homebuilding workflow—managed by
                one accountable Aarjay Homes team.
              </p>
            </div>
            <button
              type="button"
              onClick={onExploreProjects}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2545] hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer"
            >
              <span>See Built Residences</span>
              <ArrowDown className="w-4 h-4" />
            </button>
          </Reveal>

          {/* Horizontal Animated Discipline Tabs */}
          <div
            role="tablist"
            aria-label="Turnkey construction services"
            className="grid grid-cols-2 lg:grid-cols-4 border-b border-slate-200 mb-10"
          >
            {CAPABILITIES.map((cap) => {
              const isActive = cap.id === activeCap.id;
              return (
                <button
                  key={cap.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCapId(cap.id)}
                  className={`relative text-left px-4 py-4 transition-colors cursor-pointer ${
                    isActive ? 'text-[#0B2545]' : 'text-slate-500 hover:text-[#0B2545]'
                  }`}
                >
                  <span className="block font-mono text-xs tabular-nums text-[#1E40AF]">
                    {cap.index}.
                  </span>
                  <span className="mt-1 block font-display text-sm sm:text-[15px] font-semibold truncate">
                    {cap.shortTitle}
                  </span>
                  {isActive && (
                    <motion.div
                      layoutId="activeDisciplineBar"
                      transition={{ duration: 0.25, ease: EASE_ARCHITECTURAL }}
                      className="absolute inset-x-0 bottom-0 h-[2.5px] bg-[#1E40AF]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Animated Selected Discipline Showcase */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCap.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: EASE_ARCHITECTURAL }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch bg-white border border-slate-200 rounded-lg overflow-hidden"
            >
              <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between">
                <div>
                  <p className="font-mono text-xs text-[#1E40AF] tabular-nums">
                    Discipline {activeCap.index} / 04
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-bold text-[#0B2545]">
                    {activeCap.title}
                  </h3>
                  <p className="mt-4 text-[15px] lg:text-base text-slate-600 leading-relaxed">
                    {activeCap.description}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {activeCap.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check className="w-4 h-4 text-[#1E40AF] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-sm font-medium text-[#0B2545]">{activeCap.outcome}</p>
                  <button
                    type="button"
                    onClick={onBookConsultation}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E40AF] hover:text-[#0B2545] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Discuss This Stage</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6 min-h-[280px] lg:min-h-[380px] bg-slate-100">
                <ArchitecturalVisual
                  src={activeCap.imageUrl}
                  alt={activeCap.title}
                  title={activeCap.shortTitle}
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
