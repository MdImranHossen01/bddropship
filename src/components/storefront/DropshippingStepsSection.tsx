'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface StartingStep {
  id: string;
  counter: string;
  title: string;
  body: string;
  headline: string;
  ctaLabel?: string;
  ctaHref?: string;
}

const STARTING_STEPS: StartingStep[] = [
  {
    id: 'step-section-1',
    counter: '01',
    title: 'প্যাকেজ বেছে রেজিস্টার করুন',
    body: 'মাত্র ১ মিনিটে আপনার পছন্দের মাসিক, ষাণ্মাসিক বা বাৎসরিক প্যাকেজ নির্বাচন করে নাম, মোবাইল নম্বর ও ইমেইল দিয়ে রিসেলার অ্যাকাউন্ট খুলুন।',
    headline: 'পছন্দের প্যাকেজ বেছে রিসেলার অ্যাকাউন্ট খুলুন',
    ctaLabel: 'প্যাকেজ বেছে নিন',
    ctaHref: '#packages',
  },
  {
    id: 'step-section-2',
    counter: '02',
    title: 'নিজস্ব শপ সাজান',
    body: 'কোডিং ছাড়াই ফ্রি সাবডোমেইন বা নিজের কাস্টম ডোমেইন, লোগো, ব্যানার ও Facebook/TikTok Pixel সেটআপ করুন।',
    headline: 'আপনার নিজস্ব ব্র্যান্ডে অনলাইন স্টোর',
  },
  {
    id: 'step-section-3',
    counter: '03',
    title: 'পণ্য বাছাই ও দাম সেট',
    body: 'মাদার ক্যাটালগ থেকে ১ ক্লিকে পছন্দের পণ্য নিজের শপে নিন এবং হোলসেল দামের উপর নিজের লাভ নির্ধারণ করুন।',
    headline: '১ ক্লিকে ক্যাটালগ ইম্পোর্ট, নিজের লাভ সেট',
    ctaLabel: 'ক্যাটালগ দেখুন',
    ctaHref: '/shop',
  },
  {
    id: 'step-section-4',
    counter: '04',
    title: 'প্রচার ও অর্ডার সংগ্রহ',
    body: 'ফেসবুক পেজ, টিকটক, হোয়াটসঅ্যাপ বা নিজের ওয়েবসাইটে প্রচার চালিয়ে কাস্টমারের অর্ডার সংগ্রহ করুন।',
    headline: 'ফ্রড গার্ডসহ স্মার্ট অর্ডার ম্যানেজমেন্ট',
  },
  {
    id: 'step-section-5',
    counter: '05',
    title: 'প্যাকিং ও অটো কুরিয়ার',
    body: 'আপনার ব্র্যান্ড নামে পার্সেল প্যাকিং এবং Steadfast, Pathao V2.0 ও RedX-এর মাধ্যমে ৬৪ জেলায় হোম ডেলিভারি।',
    headline: 'আপনার ব্র্যান্ডে প্যাকিং ও ৬৪ জেলায় ডেলিভারি',
  },
  {
    id: 'step-section-6',
    counter: '06',
    title: 'লাভ ওয়ালেটে ও উত্তোলন',
    body: 'ডেলিভারি কনফার্ম হওয়া মাত্রই নিট লাভ অটোমেটিক ওয়ালেটে জমা হবে — বিকাশ, নগদ, রকেট বা ব্যাংকে সহজেই তুলুন।',
    headline: 'ডেলিভারি হলেই লাভ ওয়ালেটে — সাথে সাথে উত্তোলন',
    ctaLabel: 'প্যাকেজ বেছে নিন',
    ctaHref: '#packages',
  },
];

// Theme-variable surface steps so each scroll panel has clear visual separation while respecting dynamic theme.css
const PANEL_STYLES = [
  'bg-primary text-primary-foreground',
  'bg-foreground text-background',
  'bg-primary/90 text-primary-foreground',
  'bg-foreground/90 text-background',
  'bg-primary/85 text-primary-foreground',
  'bg-foreground text-background',
];

export function DropshippingStepsSection() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const sectionRefs = useRef<Array<HTMLDivElement | null>>([]);

  // Scroll-spy: automatically highlight active step as user scrolls through panels
  useEffect(() => {
    const elements = sectionRefs.current.filter(Boolean) as HTMLDivElement[];
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-step-index'));
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        });
      },
      {
        rootMargin: '-35% 0px -35% 0px',
        threshold: 0.1,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToStep = (idx: number) => {
    const target = sectionRefs.current[idx];
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="how-it-works" className="relative w-full">
      {/* Desktop: Exact Scroll-Spy Wrapper with Sticky Left Timeline Nav overlaying stacked panels */}
      <div className="relative hidden md:block">
        {/* Sticky Left Timeline Nav (.nav__wrapper) */}
        <div className="pointer-events-none absolute inset-0 z-20">
          <nav
            aria-label="রিসেলার ব্যবসা শুরুর ধাপসমূহ"
            className="sticky top-0 h-screen flex flex-col justify-end p-8 lg:p-10 w-[380px]"
          >
            <ul className="pointer-events-auto mb-12 ml-8">
              {STARTING_STEPS.map((step, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <li
                    key={step.id}
                    className={`relative mb-3 transition-all duration-300 ease-out ${
                      isActive ? 'pl-4 pointer-events-none' : ''
                    }`}
                  >
                    {/* Signature L-shaped left connector (:after) */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute -left-[30px] block border-l-2 border-t-2 transition-all duration-300 ${
                        activeIndex % 2 === 0 ? 'border-primary-foreground/80' : 'border-background/80'
                      } ${
                        isActive ? 'w-[35px] top-[34px] h-[220px]' : 'w-[20px] top-[14px] h-[90px]'
                      }`}
                    />

                    <button
                      type="button"
                      onClick={() => scrollToStep(idx)}
                      className={`block text-left transition-all duration-150 ease-out cursor-pointer focus:outline-none ${
                        activeIndex % 2 === 0 ? 'text-primary-foreground' : 'text-background'
                      } ${
                        isActive ? '' : 'hover:pl-4 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <span
                        className={`block font-light leading-none transition-all duration-150 ease-out ${
                          isActive ? 'text-[48px] mb-1.5 font-bold' : 'text-[24px]'
                        }`}
                      >
                        {step.counter}
                      </span>

                      <h3
                        className={`w-[320px] text-[24px] font-bold leading-snug overflow-hidden transition-all duration-300 ease-out ${
                          isActive ? 'max-h-28 opacity-100 mb-1.5' : 'max-h-0 opacity-0'
                        }`}
                      >
                        {step.title}
                      </h3>

                      <p
                        className={`w-[320px] text-[15px] font-normal leading-relaxed overflow-hidden transition-all duration-300 ease-out ${
                          isActive ? 'max-h-44 opacity-90' : 'max-h-0 opacity-0'
                        }`}
                      >
                        {step.body}
                      </p>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        {/* 6 Stacked Full-Height Scroll Panels (.section1 .. .section6) */}
        <div className="relative z-10">
          {STARTING_STEPS.map((step, idx) => (
            <div
              key={step.id}
              id={step.id}
              data-step-index={idx}
              ref={(el) => {
                sectionRefs.current[idx] = el;
              }}
              className={`min-h-[80vh] flex items-center justify-center pl-[390px] pr-10 py-16 transition-colors ${PANEL_STYLES[idx % PANEL_STYLES.length]}`}
            >
              <div className="max-w-xl text-center space-y-5">
                <span className="inline-block text-xs font-bold tracking-widest uppercase opacity-75">
                  ধাপ {step.counter} / 06
                </span>
                <h2 className="text-3xl lg:text-5xl font-extralight leading-tight">
                  {step.headline}
                </h2>
                {step.ctaHref && step.ctaLabel && (
                  <div className="pt-2">
                    <Link
                      href={step.ctaHref}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-background text-foreground font-bold text-sm hover:opacity-90 transition-opacity shadow-md"
                    >
                      {step.ctaLabel}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile: Clean Compact Timeline Steps */}
      <div className="md:hidden py-12 px-4">
        <div className="text-center mb-8 space-y-1.5">
          <span className="text-xs font-bold uppercase tracking-wider text-primary">
            ধাপে ধাপে গাইডলাইন
          </span>
          <h2 className="text-2xl font-extrabold text-foreground">
            কীভাবে রিসেলার ব্যবসা শুরু করবেন?
          </h2>
        </div>

        <ul className="pl-8 space-y-5">
          {STARTING_STEPS.map((step, idx) => {
            const isActive = idx === activeIndex;
            return (
              <li
                key={step.id}
                className={`relative transition-all duration-300 ${isActive ? 'pl-3' : ''}`}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -left-[24px] top-3 block border-l-2 border-t-2 ${
                    isActive ? 'w-[28px] border-primary' : 'w-[16px] border-border'
                  }`}
                  style={{ height: idx === STARTING_STEPS.length - 1 ? '2px' : 'calc(100% + 20px)' }}
                />
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="block w-full text-left cursor-pointer"
                >
                  <span
                    className={`block font-extrabold leading-none transition-all duration-200 ${
                      isActive ? 'text-4xl text-primary mb-1.5' : 'text-xl text-muted-foreground'
                    }`}
                  >
                    {step.counter}
                  </span>
                  <h3 className="text-base font-bold text-foreground mt-1">{step.title}</h3>
                  {isActive && (
                    <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">
                      {step.body}
                    </p>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
