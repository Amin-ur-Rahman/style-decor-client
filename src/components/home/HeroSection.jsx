import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HiArrowUpRight,
  HiChevronLeft,
  HiChevronRight,
  HiPause,
  HiPlay,
  HiSparkles,
} from "react-icons/hi2";

const slides = [
  {
    id: 1,
    tag: "01 / Weddings",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1920&q=80",
    title: "Transform Your Wedding Dreams",
    subtitle: "Into Magical Reality",
    description:
      "Create unforgettable moments with our exquisite wedding decoration services",
    cta: "Book Wedding Decoration",
  },
  {
    id: 2,
    tag: "02 / Interiors",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1920&q=80",
    title: "Elevate Your Living Space",
    subtitle: "With Premium Interior Design",
    description:
      "Transform your house into a stunning home with our expert interior decorators",
    cta: "Book Home Decoration",
  },
  {
    id: 3,
    tag: "03 / Corporate",
    image:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?w=1920&q=80",
    title: "Professional Event Spaces",
    subtitle: "That Inspire Success",
    description:
      "Make your corporate events memorable with our sophisticated decoration solutions",
    cta: "Book Event Decoration",
  },
];

const SLIDE_DURATION = 5500;

const HeroSection = () => {
  const [[currentSlide, direction], setSlideState] = useState([0, 1]);
  const [isPaused, setIsPaused] = useState(false);

  const paginate = useCallback((newDirection) => {
    setSlideState(([prev]) => [
      (prev + newDirection + slides.length) % slides.length,
      newDirection,
    ]);
  }, []);

  const goToSlide = (index) => {
    if (index === currentSlide) return;
    const dir = index > currentSlide ? 1 : -1;
    setSlideState([index, dir]);
  };

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => paginate(1), SLIDE_DURATION);
    return () => clearInterval(timer);
  }, [isPaused, paginate]);

  const active = slides[currentSlide];

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full h-[92vh] min-h-[640px] bg-bg-main overflow-hidden select-none"
    >
      {/* 1. FULL-BLEED CINEMATIC BACKGROUND STAGE */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={active.id}
            custom={direction}
            variants={{
              enter: (dir) => ({
                opacity: 0,
                scale: 1.14,
                y: dir > 0 ? "6%" : "-6%",
              }),
              center: {
                opacity: 1,
                scale: 1,
                y: "0%",
                transition: {
                  opacity: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
                  scale: { duration: 6.5, ease: "easeOut" },
                  y: { duration: 0.95, ease: [0.22, 1, 0.36, 1] },
                },
              },
              exit: (dir) => ({
                opacity: 0,
                scale: 0.96,
                y: dir > 0 ? "-4%" : "4%",
                transition: {
                  duration: 0.7,
                  ease: [0.22, 1, 0.36, 1],
                },
              }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            className="absolute inset-0"
          >
            <img
              src={active.image}
              alt={active.title}
              className="w-full h-full object-cover"
            />
            {/* Editorial Multi-Stop Vignette for High Contrast */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/25" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/30" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 2. ARCHITECTURAL CORNER FRAME OVERLAY */}
      <div className="pointer-events-none absolute inset-4 md:inset-8 border border-white/15 rounded-2xl z-10" />

      {/* 3. MAIN FOREGROUND CONTENT */}
      <div className="relative z-20 container mx-auto h-full px-6 md:px-14 flex flex-col justify-between py-12 md:py-16">
        {/* Top Metadata Bar */}
        <div className="flex items-center justify-between text-white/80 text-xs tracking-[0.25em] uppercase">
          <div className="flex items-center gap-3">
            <span className="inline-block w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span>Curated Decor Studio</span>
          </div>
          <span className="font-mono text-white/70">
            0{currentSlide + 1} — 0{slides.length}
          </span>
        </div>

        {/* Center-Left Staggered Masked Typography */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end my-auto">
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial="hidden"
                animate="visible"
                exit="exit"
                variants={{
                  hidden: {},
                  visible: {
                    transition: { staggerChildren: 0.09, delayChildren: 0.1 },
                  },
                  exit: {
                    transition: { staggerChildren: 0.04, staggerDirection: -1 },
                  },
                }}
              >
                {/* Eyebrow Pill */}
                <div className="overflow-hidden mb-5">
                  <motion.div
                    variants={{
                      hidden: { y: "100%", opacity: 0 },
                      visible: {
                        y: "0%",
                        opacity: 1,
                        transition: {
                          duration: 0.55,
                          ease: [0.22, 1, 0.36, 1],
                        },
                      },
                      exit: {
                        y: "-100%",
                        opacity: 0,
                        transition: { duration: 0.3 },
                      },
                    }}
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-accent-light text-xs font-semibold uppercase tracking-[0.2em]"
                  >
                    <HiSparkles className="w-3.5 h-3.5" />
                    {active.subtitle}
                  </motion.div>
                </div>

                {/* Masked Headline */}
                <div className="overflow-hidden mb-5">
                  <motion.h1
                    variants={{
                      hidden: { y: "105%", opacity: 0 },
                      visible: {
                        y: "0%",
                        opacity: 1,
                        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
                      },
                      exit: {
                        y: "-100%",
                        opacity: 0,
                        transition: { duration: 0.35 },
                      },
                    }}
                    className="text-4xl sm:text-5xl md:text-7xl font-semibold text-white leading-[1.08] tracking-tight max-w-3xl"
                  >
                    {active.title}
                  </motion.h1>
                </div>

                {/* Masked Description */}
                <div className="overflow-hidden mb-9">
                  <motion.p
                    variants={{
                      hidden: { y: "100%", opacity: 0 },
                      visible: {
                        y: "0%",
                        opacity: 1,
                        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
                      },
                      exit: {
                        y: "-100%",
                        opacity: 0,
                        transition: { duration: 0.25 },
                      },
                    }}
                    className="text-base md:text-lg text-white/80 max-w-xl leading-relaxed"
                  >
                    {active.description}
                  </motion.p>
                </div>

                {/* CTA Button */}
                <motion.div
                  variants={{
                    hidden: { y: 20, opacity: 0 },
                    visible: {
                      y: 0,
                      opacity: 1,
                      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                    },
                    exit: { opacity: 0, transition: { duration: 0.2 } },
                  }}
                >
                  <motion.a
                    href="/services"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="group inline-flex items-center gap-3 px-8 py-4 rounded-lg bg-primary hover:bg-primary-hover text-white font-medium shadow-2xl shadow-black/40 transition-colors"
                  >
                    <span>{active.cta}</span>
                    <span className="p-1.5 rounded-full bg-white/15 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                      <HiArrowUpRight className="w-4 h-4 text-accent-light" />
                    </span>
                  </motion.a>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Side: Interactive Preview Card Stack (Desktop) */}
          <div className="hidden lg:flex lg:col-span-4 flex-col gap-3 items-end">
            {slides.map((slide, idx) => {
              const isActive = idx === currentSlide;
              return (
                <button
                  key={slide.id}
                  onClick={() => goToSlide(idx)}
                  className={`relative w-72 text-left p-3.5 rounded-xl backdrop-blur-md border transition-all duration-300 flex items-center gap-3.5 ${
                    isActive
                      ? "bg-white/18 border-white/40 shadow-xl"
                      : "bg-black/35 border-white/10 hover:bg-white/10 opacity-75 hover:opacity-100"
                  }`}
                >
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="w-12 h-12 rounded-lg object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-accent-light font-semibold">
                      {slide.tag}
                    </p>
                    <p className="text-sm font-medium text-white truncate">
                      {slide.title}
                    </p>
                  </div>
                  {isActive && (
                    <motion.div
                      layoutId="activeSlideGlow"
                      className="absolute inset-0 rounded-xl ring-1 ring-accent pointer-events-none"
                      transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 30,
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* 4. BOTTOM GLASSMORPHIC CONTROL DOCK */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/15">
          {/* Segmented Progress Bars */}
          <div className="flex items-center gap-3 flex-1 max-w-md">
            {slides.map((slide, index) => {
              const isActive = index === currentSlide;
              return (
                <button
                  key={slide.id}
                  onClick={() => goToSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  className="group flex-1 py-2 text-left"
                >
                  <div className="h-1 w-full rounded-full bg-white/20 overflow-hidden">
                    {isActive ? (
                      <motion.div
                        key={`${active.id}-${isPaused}`}
                        className="h-full bg-accent"
                        initial={{ width: "0%" }}
                        animate={{ width: isPaused ? "0%" : "100%" }}
                        transition={{
                          duration: isPaused ? 0 : SLIDE_DURATION / 1000,
                          ease: "linear",
                        }}
                      />
                    ) : (
                      <div
                        className={`h-full transition-all ${
                          index < currentSlide ? "w-full bg-white/50" : "w-0"
                        }`}
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Prev / Play-Pause / Next Controls */}
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/15 rounded-lg p-1.5">
            <button
              onClick={() => paginate(-1)}
              aria-label="Previous slide"
              className="p-2.5 rounded-lg text-white hover:bg-white/15 transition-colors"
            >
              <HiChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? "Play slideshow" : "Pause slideshow"}
              className="px-3.5 py-2 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-medium flex items-center gap-1.5 transition-colors"
            >
              {isPaused ? (
                <>
                  <HiPlay className="w-3.5 h-3.5" />
                  <span>Play</span>
                </>
              ) : (
                <>
                  <HiPause className="w-3.5 h-3.5" />
                  <span>Pause</span>
                </>
              )}
            </button>
            <button
              onClick={() => paginate(1)}
              aria-label="Next slide"
              className="p-2.5 rounded-full text-white hover:bg-white/15 transition-colors"
            >
              <HiChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
