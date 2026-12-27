'use client';

import { useState, useEffect, useRef, type CSSProperties } from 'react';
import { MoveHorizontal, XCircle, CheckCircle2 } from 'lucide-react';

interface ComparePoint {
  topic: string;
  stockValue: string;
  dropshipValue: string;
}

const COMPARE_POINTS: ComparePoint[] = [
  {
    topic: 'শুরুর পুঁজি',
    stockValue: 'হাজার থেকে লাখ টাকা',
    dropshipValue: 'মাত্র ১টি প্যাকেজ (৳১,৫০০ থেকে)',
  },
  {
    topic: 'গুদাম ও স্টক',
    stockValue: 'নিজেকে ভাড়া ও মেইনটেইন করতে হয়',
    dropshipValue: 'কোনো গুদাম বা স্টক লাগে না',
  },
  {
    topic: 'প্যাকিং ও কুরিয়ার',
    stockValue: 'প্রতিদিন নিজেকে করতে হয়',
    dropshipValue: 'প্ল্যাটফর্ম অটোমেটিক করে',
  },
  {
    topic: 'পণ্য না বিক্রি হলে',
    stockValue: 'বিনিয়োগ করা টাকা আটকে যায়',
    dropshipValue: 'কোনো আর্থিক ক্ষতি নেই',
  },
  {
    topic: 'পণ্যের সংখ্যা',
    stockValue: 'যতটা কেনার সামর্থ্য শুধু ততটাই',
    dropshipValue: 'শত শত রেডি স্টক পণ্য থেকে বাছাই',
  },
  {
    topic: 'ব্যবসায়িক ঝুঁকি',
    stockValue: 'উচ্চ ঝুঁকি ও লোকসানের ভয়',
    dropshipValue: 'ঝুঁকি প্রায় শূন্য, দ্রুত স্কেলিং',
  },
];

const AUTOPLAY_DURATION = 5000; // ms per sweep (matches ssrumaintltdv2)

export function DropshippingCompareSection() {
  const [value, setValue] = useState<number>(50);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isVisible, setIsVisible] = useState<boolean>(true);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const valueRef = useRef<number>(50);
  const directionRef = useRef<1 | -1>(1);

  // Pause animation when off-screen for zero wasted CPU
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Smooth ping-pong autoplay (0% -> 100% -> 0%), pauses on hover/drag
  useEffect(() => {
    if (isPaused || !isVisible) return;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(now - lastTime, 50);
      lastTime = now;

      const delta = (dt / AUTOPLAY_DURATION) * 100 * directionRef.current;
      let next = valueRef.current + delta;

      if (next >= 100) {
        next = 100;
        directionRef.current = -1;
      } else if (next <= 0) {
        next = 0;
        directionRef.current = 1;
      }

      valueRef.current = next;
      setValue(next);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPaused, isVisible]);

  const handleMove = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = clientX - rect.left;
    const percent = Math.max(0, Math.min(100, (x / rect.width) * 100));
    valueRef.current = percent;
    setValue(percent);
  };

  const handleManualChange = (nextVal: number) => {
    valueRef.current = nextVal;
    setValue(nextVal);
  };

  return (
    <section id="compare" className="py-14 md:py-20">
      <div className="container mx-auto max-w-5xl px-4">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-8 md:mb-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground">
            নিজে স্টক রেখে ব্যবসা বনাম ড্রপশিপিং
          </h2>
        </div>

        {/* Exact c-compare Clip-Path Comparison Container (hover follows cursor + autoplays when idle, like ssrumaintltdv2) */}
        <div
          ref={containerRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onMouseMove={(e) => handleMove(e.clientX)}
          onTouchStart={(e) => {
            setIsPaused(true);
            if (e.touches[0]) handleMove(e.touches[0].clientX);
          }}
          onTouchMove={(e) => {
            if (e.touches[0]) handleMove(e.touches[0].clientX);
          }}
          onTouchEnd={() => setIsPaused(false)}
          className="c-compare relative w-full rounded-2xl overflow-hidden border border-border shadow-md select-none min-h-[460px] sm:min-h-[420px] cursor-ew-resize"
          style={{ '--value': `${value}%` } as CSSProperties}
        >
          {/* LEFT SLIDE: Stock E-Commerce Business
              Left half (0..50%) = Title (visible at center)
              Right half (50..100%) = Disadvantages (opens as bar moves RIGHT) */}
          <div
            className="c-compare__left absolute inset-0 w-full h-full bg-muted text-foreground grid grid-cols-2"
            style={{
              clipPath: `polygon(0% 0%, ${value}% 0%, ${value}% 100%, 0% 100%)`,
            }}
          >
            {/* Left Half: Title Showcase */}
            <div className="flex flex-col items-center justify-center text-center p-4 sm:p-8 md:p-10 space-y-3">
              <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold px-3 py-1 rounded-full bg-card border border-border text-muted-foreground">
                <XCircle className="h-3.5 w-3.5" />
                প্রচলিত পদ্ধতি
              </span>
              <h3 className="text-lg sm:text-2xl md:text-3xl font-extrabold text-foreground leading-tight">
                নিজে স্টক রেখে
                <span className="block mt-1">ই-কমার্স ব্যবসা</span>
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-xs">
                বেশি পুঁজি, গুদাম খরচ ও অবিক্রিত পণ্যের ঝুঁকি
              </p>
              <span className="pt-2 text-[11px] font-bold text-muted-foreground">
                অসুবিধা দেখতে স্লাইডার ডানে টানুন →
              </span>
            </div>

            {/* Right Half: Disadvantages (Revealed when bar moves RIGHT) */}
            <div className="flex flex-col justify-center p-3 sm:p-6 md:p-8 border-l border-border/60">
              <div className="text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-destructive mb-2.5">
                স্টক ব্যবসার অসুবিধাসমূহ
              </div>
              <div className="space-y-2">
                {COMPARE_POINTS.map((item) => (
                  <div
                    key={item.topic}
                    className="rounded-lg bg-card/85 border border-border px-2.5 py-2 sm:px-3.5 sm:py-2.5 flex items-start gap-2"
                  >
                    <XCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-destructive shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <span className="text-[10px] sm:text-[11px] font-bold text-destructive block leading-tight">
                        {item.topic}
                      </span>
                      <span className="text-[11px] sm:text-xs font-semibold text-foreground/90 leading-snug block">
                        {item.stockValue}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT SLIDE: Dropshipping Business
              Left half (0..50%) = Advantages (opens as bar moves LEFT)
              Right half (50..100%) = Title (visible at center) */}
          <div
            className="c-compare__right absolute inset-0 w-full h-full bg-primary text-primary-foreground grid grid-cols-2"
            style={{
              clipPath: `polygon(100% 0%, ${value}% 0%, ${value}% 100%, 100% 100%)`,
            }}
          >
            {/* Left Half: Advantages (Revealed when bar moves LEFT) */}
            <div className="flex flex-col justify-center p-3 sm:p-6 md:p-8 border-r border-primary-foreground/20">
              <div className="text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-[var(--success,#4ade80)] mb-2.5">
                ড্রপশিপিং ব্যবসার সুবিধাসমূহ
              </div>
              <div className="space-y-2">
                {COMPARE_POINTS.map((item) => (
                  <div
                    key={item.topic}
                    className="rounded-lg bg-primary-foreground/12 border border-primary-foreground/20 px-2.5 py-2 sm:px-3.5 sm:py-2.5 flex items-start gap-2"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[var(--success,#4ade80)] shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <span className="text-[10px] sm:text-[11px] font-bold text-[var(--success,#4ade80)] block leading-tight">
                        {item.topic}
                      </span>
                      <span className="text-[11px] sm:text-xs font-bold text-primary-foreground leading-snug block">
                        {item.dropshipValue}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Half: Title Showcase */}
            <div className="flex flex-col items-center justify-center text-center p-4 sm:p-8 md:p-10 space-y-3">
              <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold px-3 py-1 rounded-full bg-primary-foreground/15 border border-primary-foreground/25 text-primary-foreground">
                <CheckCircle2 className="h-3.5 w-3.5" />
                আধুনিক পদ্ধতি
              </span>
              <h3 className="text-lg sm:text-2xl md:text-3xl font-extrabold text-primary-foreground leading-tight">
                ড্রপশিপিং
                <span className="block mt-1">ই-কমার্স ব্যবসা</span>
              </h3>
              <p className="text-xs sm:text-sm text-primary-foreground/85 max-w-xs">
                কম খরচ, শূন্য স্টক ঝুঁকি ও অটোমেটেড ডেলিভারি
              </p>
              <span className="pt-2 text-[11px] font-bold text-primary-foreground/85">
                ← সুবিধা দেখতে স্লাইডার বামে টানুন
              </span>
            </div>
          </div>

          {/* Visual Vertical Divider Bar + Perfect Circular Handle synced to --value */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 z-10 w-1 -translate-x-1/2 bg-destructive shadow-lg flex items-center justify-center"
            style={{ left: `${value}%` }}
          >
            <div className="h-10 w-10 shrink-0 rounded-full bg-destructive text-destructive-foreground shadow-lg border-2 border-background flex items-center justify-center">
              <MoveHorizontal className="h-5 w-5" />
            </div>
          </div>

          {/* Full-Area Range Input (c-compare__range) */}
          <input
            type="range"
            min={0}
            max={100}
            step={0.1}
            value={value}
            onChange={(e) => handleManualChange(Number(e.target.value))}
            onPointerDown={() => setIsPaused(true)}
            onPointerUp={() => setIsPaused(false)}
            aria-label="নিজে স্টক রেখে ব্যবসা বনাম ড্রপশিপিং তুলনা স্লাইডার"
            className="c-compare__range absolute inset-0 z-20 w-full h-full m-0 opacity-0 cursor-ew-resize"
          />
        </div>
      </div>
    </section>
  );
}
