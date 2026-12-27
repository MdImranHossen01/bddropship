'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';

interface OrderFlowSlide {
  id: 'promote' | 'order' | 'fulfill' | 'profit';
  code: string;
  title: string;
  text: string;
  image: string;
  buttonLabel: string;
  buttonHref?: string;
}

const ORDER_FLOW_SLIDES: OrderFlowSlide[] = [
  {
    id: 'promote',
    code: 'ধাপ ০১ • আপনি',
    title: 'পণ্য প্রচার করেন',
    text: 'আমাদের হাই-রেজোলিউশন ছবি ও বিবরণ দিয়ে আপনার ফেসবুক পেজ, টিকটক বা নিজের অনলাইন শপে নিজের পছন্দমতো দাম লিখে পোস্ট ও প্রচার চালান।',
    image: 'https://cdn.bddropship.com/bddropship/order-flow/step-1-promote.webp',
    buttonLabel: 'পরবর্তী ধাপ',
  },
  {
    id: 'order',
    code: 'ধাপ ০২ • কাস্টমার',
    title: 'অর্ডার দেন',
    text: 'আপনার ঠিক করা বিক্রয়মূল্যে কাস্টমার অর্ডার কনফার্ম করেন। অর্ডারটি সরাসরি আপনার রিসেলার প্যানেলে চলে আসে এবং ফ্রড গার্ড দিয়ে যাচাই করতে পারেন।',
    image: 'https://cdn.bddropship.com/bddropship/order-flow/step-2-order.webp',
    buttonLabel: 'পরবর্তী ধাপ',
  },
  {
    id: 'fulfill',
    code: 'ধাপ ০৩ • প্ল্যাটফর্ম',
    title: 'প্যাক করে পাঠায়',
    text: 'কাস্টমারের পার্সেল ও ইনভয়েসে শুধু আপনার ব্র্যান্ডের নাম দিয়ে প্যাকিং ও কুরিয়ার ডেলিভারি করা হয়। ঢাকায় ২৪–৪৮ ঘণ্টায়, সারা দেশে ২–৩ দিনে।',
    image: 'https://cdn.bddropship.com/bddropship/order-flow/step-3-fulfill.webp',
    buttonLabel: 'পরবর্তী ধাপ',
  },
  {
    id: 'profit',
    code: 'ধাপ ০৪ • আপনি',
    title: 'লাভ পান',
    text: 'পার্সেল ডেলিভারি হওয়া মাত্রই মাদার শপের দাম বাদ দিয়ে আপনার নিট লাভ অটোমেটিক ওয়ালেটে জমা হয়ে যায় — বিকাশ, নগদ, রকেট বা ব্যাংকে সহজেই তুলুন।',
    image: 'https://cdn.bddropship.com/bddropship/order-flow/step-4-profit.webp',
    buttonLabel: 'প্যাকেজ দেখুন',
    buttonHref: '#packages',
  },
];

export function DropshippingOrderFlowSection() {
  const [active, setActive] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const sliderCardRef = useRef<HTMLDivElement | null>(null);
  const lastWheelAtRef = useRef<number>(0);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const handleNext = useCallback(() => {
    setActive((prev) => (prev + 1) % ORDER_FLOW_SLIDES.length);
  }, []);

  const handlePrev = useCallback(() => {
    setActive((prev) => (prev - 1 + ORDER_FLOW_SLIDES.length) % ORDER_FLOW_SLIDES.length);
  }, []);

  // Mousewheel rolling over the card switches slides (matches Swiper mousewheel: { invert: false }, loop: true)
  useEffect(() => {
    const el = sliderCardRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 4) return;
      e.preventDefault();
      const now = Date.now();
      if (now - lastWheelAtRef.current < 380) return;
      lastWheelAtRef.current = now;

      if (e.deltaY > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [handleNext, handlePrev]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(handleNext, 4500);
    return () => clearInterval(timer);
  }, [isPaused, handleNext]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
    setIsPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    setIsPaused(false);
    if (!start) return;
    const touch = e.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    // Trigger slide only on clear horizontal swipe (> 40px and more horizontal than vertical)
    if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  const current = ORDER_FLOW_SLIDES[active];

  return (
    <section id="order-flow" className="py-14 md:py-20">
      <div className="container mx-auto max-w-5xl px-4">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-28 md:mb-14 space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-primary">
            ড্রপশিপিং কী
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground">
            একটা অর্ডার যেভাবে পুরো হয়
          </h2>
          <p className="text-sm text-muted-foreground">
            আপনি থাকেন বিক্রির জায়গায়, বাকি সব সামলায় প্ল্যাটফর্ম। কাস্টমার পার্সেলে দেখে শুধু আপনার নাম।
          </p>
        </div>

        {/* Exact blog-slider Card Pattern */}
        <div
          ref={sliderCardRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative w-full max-w-[800px] mx-auto bg-gradient-to-br from-primary via-primary/90 to-primary/70 text-primary-foreground border border-primary-foreground/15 rounded-[25px] shadow-[0_18px_60px_-12px_rgba(0,0,0,0.28)] p-6 md:p-[25px] md:h-[380px] flex items-center transition-all duration-300 touch-pan-y select-none"
        >
          <div className="w-full flex flex-col md:flex-row items-center">
            {/* Floating Left Offset Image Box (.blog-slider__img) — stacked crossfade so there is never a blank flash */}
            <div className="relative w-[92%] sm:w-[85%] md:w-[290px] h-[250px] md:h-[290px] shrink-0 rounded-[20px] -mt-28 md:mt-0 md:-translate-x-[75px] bg-muted shadow-[4px_13px_30px_1px_rgba(0,0,0,0.22)] overflow-hidden">
              {ORDER_FLOW_SLIDES.map((slide, idx) => {
                const isActive = idx === active;
                return (
                  <div
                    key={slide.id}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 transition-all duration-500 ease-out ${
                      isActive
                        ? 'opacity-100 scale-100 z-10'
                        : 'opacity-0 scale-[1.04] z-0 pointer-events-none'
                    }`}
                  >
                    <Image
                      src={slide.image}
                      alt={slide.title}
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 90vw, 290px"
                      className="object-cover rounded-[20px]"
                    />
                  </div>
                );
              })}
            </div>

            {/* Mobile Horizontal Pagination Dots */}
            <div className="flex md:hidden items-center justify-center gap-2 mt-5 mb-3">
              {ORDER_FLOW_SLIDES.map((slide, idx) => {
                const isActive = idx === active;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActive(idx)}
                    aria-label={slide.title}
                    className={`h-[11px] rounded-[10px] transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'w-[30px] bg-primary-foreground opacity-100 shadow-sm'
                        : 'w-[11px] bg-primary-foreground/30 hover:bg-primary-foreground/55'
                    }`}
                  />
                );
              })}
            </div>

            {/* Staggered Slide-Up Content (.blog-slider__content) */}
            <div className="flex-1 text-center md:text-left md:-ml-8 md:pr-10 pt-2 md:pt-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  variants={{
                    hidden: {},
                    visible: { transition: { staggerChildren: 0.08 } },
                    exit: {},
                  }}
                >
                  <motion.span
                    variants={{
                      hidden: { opacity: 0, y: 20 },
                      visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
                      exit: { opacity: 0, y: -10, transition: { duration: 0.15 } },
                    }}
                    className="block text-xs sm:text-sm font-semibold text-primary-foreground/80 mb-2.5"
                  >
                    {current.code}
                  </motion.span>

                  <motion.h3
                    variants={{
                      hidden: { opacity: 0, y: 20 },
                      visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
                      exit: { opacity: 0, y: -10, transition: { duration: 0.15 } },
                    }}
                    className="text-2xl sm:text-[26px] font-bold text-primary-foreground mb-4 leading-snug"
                  >
                    {current.title}
                  </motion.h3>

                  <motion.p
                    variants={{
                      hidden: { opacity: 0, y: 20 },
                      visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
                      exit: { opacity: 0, y: -10, transition: { duration: 0.15 } },
                    }}
                    className="text-sm sm:text-[15px] text-primary-foreground/85 mb-7 leading-relaxed"
                  >
                    {current.text}
                  </motion.p>

                  <motion.div
                    variants={{
                      hidden: { opacity: 0, y: 20 },
                      visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
                      exit: { opacity: 0, y: -10, transition: { duration: 0.15 } },
                    }}
                  >
                    {current.buttonHref ? (
                      <Link
                        href={current.buttonHref}
                        className="inline-flex items-center justify-center w-full sm:w-auto px-9 py-3.5 rounded-full bg-primary-foreground text-primary font-bold text-sm tracking-wide shadow-[0_10px_30px_rgba(0,0,0,0.22)] hover:opacity-90 transition-opacity"
                      >
                        {current.buttonLabel}
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={handleNext}
                        className="inline-flex items-center justify-center w-full sm:w-auto px-9 py-3.5 rounded-full bg-primary-foreground text-primary font-bold text-sm tracking-wide shadow-[0_10px_30px_rgba(0,0,0,0.22)] hover:opacity-90 transition-opacity cursor-pointer"
                      >
                        {current.buttonLabel}
                      </button>
                    )}
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Desktop Vertical Pagination Bullets (.blog-slider__pagination) */}
          <div className="hidden md:flex flex-col items-center gap-2 absolute right-5 top-1/2 -translate-y-1/2 z-20">
            {ORDER_FLOW_SLIDES.map((slide, idx) => {
              const isActive = idx === active;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActive(idx)}
                  aria-label={slide.title}
                  className={`w-[11px] rounded-[10px] transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'h-[30px] bg-primary-foreground opacity-100 shadow-sm'
                      : 'h-[11px] bg-primary-foreground/30 hover:bg-primary-foreground/55'
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* Example Profit Breakdown Bar */}
        <div className="mt-8 max-w-[800px] mx-auto rounded-2xl bg-card/80 border border-dashed border-primary/40 p-5 sm:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="font-extrabold text-foreground text-sm sm:text-base">
              উদাহরণ: একটা অর্ডারের হিসাব
            </div>
            <div className="text-xs text-muted-foreground mt-0.5">
              ডেলিভারি চার্জ কাস্টমার আলাদা দেন • সংখ্যাগুলো উদাহরণ
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4 sm:gap-7 text-sm sm:text-base">
            <span className="font-medium text-foreground">
              কাস্টমার দিলেন <strong>৳১,৩৩০</strong>
            </span>
            <span className="font-medium text-muted-foreground">
              আমাদের দাম <strong className="text-foreground">৳৯৫০</strong>
            </span>
            <span className="font-extrabold text-primary">
              আপনার লাভ ৳৩৮০
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
