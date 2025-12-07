import { useState, useEffect, useCallback, useRef } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button.jsx";

import heroImage from "@assets/generated_images/hero_smokehouse_interior.png";
import eelImg from "@assets/WĘDZONE_RYBY_'WĘGORZ_'_(1)_1764878649891.png";
import troutImg from "@assets/WĘDZONE_RYBY_'PSTRĄG_DZWONKA'_1_1764878625900.png";
import salmonImg from "@assets/generated_images/smoked_salmon_product_image.png";
import aboutImg from "@assets/generated_images/about_section_smokehouse_image.png";

const slides = [
  {
    id: 1,
    background: heroImage,
    titleKey: "hero.title",
    subtitleKey: "hero.subtitle",
  },
  {
    id: 2,
    background: eelImg,
    titleKey: "hero.title",
    subtitleKey: "hero.subtitle",
  },
  {
    id: 3,
    background: aboutImg,
    titleKey: "hero.title",
    subtitleKey: "hero.subtitle",
  },
  {
    id: 4,
    background: troutImg,
    titleKey: "hero.title",
    subtitleKey: "hero.subtitle",
  },
  {
    id: 5,
    background: salmonImg,
    titleKey: "hero.title",
    subtitleKey: "hero.subtitle",
  },
];

const AUTOPLAY_INTERVAL = 5000;

export function Hero() {
  const { t } = useTranslation();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const autoplayRef = useRef(null);

  const minSwipeDistance = 50;

  const startAutoplay = useCallback(() => {
    if (autoplayRef.current) {
      clearInterval(autoplayRef.current);
    }
    autoplayRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, AUTOPLAY_INTERVAL);
  }, []);

  const stopAutoplay = useCallback(() => {
    if (autoplayRef.current) {
      clearInterval(autoplayRef.current);
      autoplayRef.current = null;
    }
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    if (!isPaused) startAutoplay();
  }, [isPaused, startAutoplay]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    if (!isPaused) startAutoplay();
  }, [isPaused, startAutoplay]);

  const goToSlide = useCallback((index) => {
    setCurrentSlide(index);
    if (!isPaused) startAutoplay();
  }, [isPaused, startAutoplay]);

  useEffect(() => {
    if (isPaused) {
      stopAutoplay();
      return;
    }
    
    startAutoplay();

    return () => stopAutoplay();
  }, [isPaused, startAutoplay, stopAutoplay]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft") {
        prevSlide();
      } else if (e.key === "ArrowRight") {
        nextSlide();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide]);

  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      nextSlide();
    } else if (isRightSwipe) {
      prevSlide();
    }
  };

  const scrollToProducts = () => {
    const element = document.querySelector("#products");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      role="region"
      aria-label="Hero carousel"
      aria-roledescription="carousel"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${slides[currentSlide].background})` }}
          role="group"
          aria-roledescription="slide"
          aria-label={`Slide ${currentSlide + 1} of ${slides.length}`}
        />
      </AnimatePresence>

      <div className="absolute inset-0 bg-black/50" />

      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />

      <div className="relative z-10 min-h-screen flex items-center">
        <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-3xl"
          >
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mb-6"
            >
              <span className="inline-block px-4 py-1.5 rounded-sm bg-amber-500/15 border border-amber-500/40 text-amber-400 text-xs font-medium tracking-[0.2em] uppercase">
                {t("hero.badge")}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-[1.1] tracking-tight"
              data-testid="text-hero-title"
            >
              {t(slides[currentSlide].titleKey)}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-base sm:text-lg md:text-xl text-white/80 mb-10 max-w-xl leading-relaxed font-light"
              data-testid="text-hero-subtitle"
            >
              {t(slides[currentSlide].subtitleKey)}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button
                size="lg"
                onClick={scrollToProducts}
                className="bg-amber-500 hover:bg-amber-400 text-black font-semibold px-8 py-6 text-base tracking-wide shadow-lg shadow-amber-500/20 transition-all duration-300"
                data-testid="button-hero-cta"
              >
                {t("hero.cta")}
              </Button>
              
              <Button
                size="lg"
                variant="outline"
                onClick={scrollToContact}
                className="border-white/25 text-white hover:bg-white/10 hover:border-white/40 px-8 py-6 text-base font-medium tracking-wide transition-all duration-300"
                data-testid="button-hero-contact"
              >
                {t("hero.contactUs")}
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <button
        onClick={prevSlide}
        className="absolute left-4 sm:left-6 lg:left-8 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/30 backdrop-blur-sm border border-white/10 text-white/70 hover:text-white hover:bg-black/50 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
        aria-label="Previous slide"
        data-testid="button-carousel-prev"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 sm:right-6 lg:right-8 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/30 backdrop-blur-sm border border-white/10 text-white/70 hover:text-white hover:bg-black/50 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
        aria-label="Next slide"
        data-testid="button-carousel-next"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      <div className="absolute bottom-24 sm:bottom-20 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-2 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-amber-500/50 ${
              index === currentSlide 
                ? "bg-amber-500 w-8" 
                : "bg-white/40 hover:bg-white/60 w-2"
            }`}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === currentSlide ? "true" : "false"}
            data-testid={`button-carousel-dot-${index}`}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.button
          onClick={scrollToProducts}
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="text-white/50 hover:text-white/80 transition-colors duration-300 focus:outline-none"
          aria-label="Scroll to products"
          data-testid="button-scroll-down"
        >
          <ChevronDown className="w-8 h-8" />
        </motion.button>
      </motion.div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  );
}
