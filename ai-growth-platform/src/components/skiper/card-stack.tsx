"use client";

/**
 * Adapted from Skiper UI, Skiper 48 card swiper (https://skiper-ui.com), free version, attribution required.
 * Author: @gurvinder-singh02. Changes: slides take any content (our ad posters) instead of images, RTL.
 * Per the ui-ux-pro-max carousel rules: pause/play and previous/next controls (44px), autoplay stops on
 * hover, focus and reduced motion.
 */
import { useState, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
import { EffectCards, Autoplay, A11y, Keyboard } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/effect-cards";

export type CardStackLabels = { prev: string; next: string; pause: string; play: string };

export function CardStack({ slides, label, labels, dark = false }: { slides: ReactNode[]; label: string; labels: CardStackLabels; dark?: boolean }) {
  const reduce = useReducedMotion();
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [playing, setPlaying] = useState(false);

  const toggle = () => {
    if (!swiper) return;
    if (playing) swiper.autoplay.stop();
    else swiper.autoplay.start();
    setPlaying(!playing);
  };
  const stopOnFocus = () => {
    if (swiper && playing) {
      swiper.autoplay.stop();
      setPlaying(false);
    }
  };

  const btn = dark
    ? "grid size-11 place-items-center rounded-lg border-2 border-white text-white transition hover:bg-white hover:text-night"
    : "grid size-11 place-items-center rounded-lg border-2 border-night text-night transition hover:bg-night hover:text-white";
  return (
    <div role="region" aria-roledescription="carousel" aria-label={label} className="flex w-full flex-col items-center">
      <div className="flex w-full justify-center overflow-hidden px-8 py-6" onFocusCapture={stopOnFocus}>
        <Swiper
          effect="cards"
          grabCursor
          loop
          autoplay={{ delay: 2800, disableOnInteraction: true, pauseOnMouseEnter: true }}
          keyboard={{ enabled: true, onlyInViewport: true }}
          modules={[EffectCards, Autoplay, A11y, Keyboard]}
          onSwiper={(s) => {
            // Autoplay only when the visitor has not asked for reduced motion.
            if (reduce) s.autoplay.stop();
            else s.autoplay.start();
            setPlaying(!reduce);
            setSwiper(s);
          }}
          className="h-[430px] w-[280px] sm:h-[480px] sm:w-[340px]"
        >
          {slides.map((s, i) => (
            <SwiperSlide key={i} className="overflow-hidden rounded-[2rem]">
              {s}
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <div className="flex items-center gap-2">
        <button type="button" className={btn} aria-label={labels.prev} onClick={() => swiper?.slidePrev()}>
          <svg viewBox="0 0 24 24" className="size-5 rtl:-scale-x-100" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="M15 6l-6 6 6 6" />
          </svg>
        </button>
        <button type="button" className={btn} aria-label={playing ? labels.pause : labels.play} aria-pressed={!playing} onClick={toggle}>
          {playing ? (
            <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden>
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="size-5 rtl:-scale-x-100" fill="currentColor" aria-hidden>
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>
        <button type="button" className={btn} aria-label={labels.next} onClick={() => swiper?.slideNext()}>
          <svg viewBox="0 0 24 24" className="size-5 rtl:-scale-x-100" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="M9 6l6 6-6 6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
