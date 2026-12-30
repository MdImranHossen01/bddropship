'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Play,
  Users,
  Package,
  Truck,
  Headphones,
  ShoppingBag,
  Layers,
  Printer,
  Store,
  TrendingUp,
  Briefcase,
  CheckCircle2,
  Smartphone,
  Megaphone,
  Rocket,
  Globe,
  Monitor,
  Wallet,
  Banknote,
  ShieldCheck,
  Camera,
  Zap,
  Video,
  Clock,
  Star,
  Bell,
  Lock,
  Grid2x2,
  UserPlus,
  ClipboardCheck,
  Gift,
  BarChart3,
} from 'lucide-react';

export interface DropbazarCategoryItem {
  _id: string;
  name: string;
  slug: string;
  image?: string;
}

interface DropbazarHomePageProps {
  brandName: string;
  categories: DropbazarCategoryItem[];
  totalProducts?: number;
}

const HERO_MINI_FEATURES = [
  { icon: Gift, color: '#e11d48', bg: '#ffe4e6', lines: ['হাজারো', 'প্রোডাক্টস'] },
  { icon: Truck, color: '#ea580c', bg: '#ffedd5', lines: ['লাভ &', 'ডেলিভারি'] },
  { icon: BarChart3, color: '#16a34a', bg: '#dcfce7', lines: ['সহজ', 'ব্যবস্থাপনা'] },
  { icon: Headphones, color: '#475569', bg: '#f1f5f9', lines: ['সকাল ৯টা – রাত', '১০টা সাপোর্ট'] },
];

const SERVICES_PART_1 = [
  {
    title: 'রিসেলিং / ড্রপশিপিং',
    desc: 'কোনো ইনভেস্ট ছাড়াই হাজারো প্রোডাক্ট সেল করুন',
    icon: ShoppingBag,
    bg: '#e6f9ef',
    color: '#16a34a',
    href: '/reseller/register',
  },
  {
    title: 'হোলসেল প্রোডাক্ট',
    desc: 'সরাসরি পাইকারি মূল্যে বাল্ক অর্ডার সুবিধা',
    icon: Package,
    bg: '#fdece4',
    color: '#ea580c',
    href: '/shop',
  },
  {
    title: 'কাস্টমাইজ প্রিন্ট',
    desc: 'টি-শার্ট, মগ ও গিফট আইটেম কাস্টম প্রিন্ট',
    icon: Printer,
    bg: '#e8f0fe',
    color: '#2563eb',
    href: '/contact',
  },
  {
    title: 'সাপ্লায়ার / ভেন্ডরশিপ',
    desc: 'আপনার পণ্য আমাদের প্ল্যাটফর্মে লিস্ট করুন',
    icon: Store,
    bg: '#f0e9ff',
    color: '#7c3aed',
    href: '/reseller-program',
  },
  {
    title: 'লিডারশিপ ইনকাম',
    desc: 'টিম তৈরি করে বাড়তি রেফারেল ও বোনাস আয়',
    icon: TrendingUp,
    bg: '#ffeaf2',
    color: '#db2777',
    href: '/reseller-program',
  },
  {
    title: 'ফ্রিল্যান্সিং মার্কেটপ্লেস',
    desc: 'দক্ষতা অনুযায়ী ডিজিটাল সার্ভিস প্রদান করুন',
    icon: Briefcase,
    bg: '#fff5d6',
    color: '#d97706',
    href: '/reseller-program',
  },
  {
    title: 'মাইক্রো জবস',
    desc: 'ছোট ছোট অনলাইন কাজ করে নিয়মিত আয় করুন',
    icon: CheckCircle2,
    bg: '#e0f2fe',
    color: '#0284c7',
    href: '/reseller-program',
  },
  {
    title: 'মোবাইল রিচার্জ',
    desc: 'দ্রুত ও সহজ রিচার্জ ও ইউটিলিটি সাপোর্ট',
    icon: Smartphone,
    bg: '#ecfdf5',
    color: '#059669',
    href: '/reseller-program',
  },
  {
    title: 'ডিজিটাল মার্কেটিং',
    desc: 'ফেসবুক ও গুগল মার্কেটিং গাইড ও সাপোর্ট',
    icon: Megaphone,
    bg: '#fef3c7',
    color: '#d97706',
    href: '/contact',
  },
  {
    title: 'বুস্টিং সার্ভিস',
    desc: 'সেলস বাড়াতে টার্গেটেড অ্যাড ও বুস্টিং সেবা',
    icon: Rocket,
    bg: '#fee2e2',
    color: '#dc2626',
    href: '/contact',
  },
  {
    title: 'ই-কমার্স ওয়েবসাইট',
    desc: 'নিজের ব্র্যান্ডের জন্য রেডি ই-কমার্স সাইট',
    icon: Globe,
    bg: '#ede9fe',
    color: '#6d28d9',
    href: '/reseller-program',
  },
  {
    title: 'ড্রপশিপিং ওয়েবসাইট',
    desc: 'অটো প্রোডাক্ট সিঙ্কসহ নিজস্ব ড্রপশিপ স্টোর',
    icon: Monitor,
    bg: '#ffedd5',
    color: '#ea580c',
    href: '/reseller/register',
  },
];

const PLATFORM_BENEFITS = [
  {
    title: 'জিরো ইনভেস্টমেন্ট',
    desc: 'এক টাকাও বিনিয়োগ না করেই আপনার নিজের অনলাইন বিজনেস শুরু করুন। প্রোডাক্ট কেনা বা স্টক করার কোনো ঝামেলা নেই।',
    icon: Wallet,
    bg: '#e6f9ef',
    color: '#16a34a',
  },
  {
    title: 'দ্রুত প্রফিট পেমেন্ট',
    desc: 'অর্ডার ডেলিভারি হওয়ার সাথে সাথেই আপনার নির্ধারিত প্রফিট অটোমেটিক ওয়ালেটে যুক্ত হবে — বিকাশ, নগদ বা ব্যাংকে উত্তোলন করুন।',
    icon: Banknote,
    bg: '#fff5d6',
    color: '#d97706',
  },
  {
    title: 'ক্যাশ অন ডেলিভারি',
    desc: 'সারা বাংলাদেশের ৬৪ জেলা ও ৪৯৫ উপজেলায় কাস্টমারের হাতে পণ্য পৌঁছে ক্যাশ অন ডেলিভারি সুবিধা।',
    icon: Truck,
    bg: '#fdece4',
    color: '#ea580c',
  },
  {
    title: 'ভেরিফায়েড প্রোডাক্ট',
    desc: 'প্রতিটি পণ্য কোয়ালিটি চেক করে প্যাকিং করা হয়, যাতে কাস্টমার সন্তুষ্ট থাকে এবং রিটার্ন রেট সর্বনিম্ন হয়।',
    icon: ShieldCheck,
    bg: '#e8f0fe',
    color: '#2563eb',
  },
  {
    title: 'ছবি দিয়ে সার্চ',
    desc: 'যেকোনো ট্রেন্ডিং প্রোডাক্ট সহজে খুঁজে পেতে স্মার্ট ক্যাটালগ ও দ্রুত ফিল্টারিং সুবিধা।',
    icon: Camera,
    bg: '#f0e9ff',
    color: '#7c3aed',
  },
  {
    title: 'ফাস্ট ডেলিভারি',
    desc: 'ঢাকার ভেতরে ২৪–৪৮ ঘণ্টায় এবং ঢাকার বাইরে ২–৩ দিনের মধ্যে নির্ভরযোগ্য কুরিয়ার পার্টনারে ডেলিভারি।',
    icon: Zap,
    bg: '#ffeaf2',
    color: '#db2777',
  },
  {
    title: 'অরিজিনাল ভিডিও',
    desc: 'মার্কেটিং সহজ করতে প্রোডাক্টের হাই-কোয়ালিটি ছবি ও রিয়েল প্রোডাক্ট ডিটেইলস ব্যবহার করুন।',
    icon: Video,
    bg: '#e0f2fe',
    color: '#0284c7',
  },
  {
    title: 'সাপোর্ট (সকাল ৯টা – রাত ১০টা)',
    desc: 'অর্ডার, ডেলিভারি বা বিজনেস গাইডলাইনের যেকোনো প্রয়োজনে প্রতিদিন ডেডিকেটেড সাপোর্ট টিম পাশে আছে।',
    icon: Clock,
    bg: '#ecfdf5',
    color: '#059669',
  },
];

const STEPS_LEFT = [
  {
    num: '১',
    title: 'রেজিস্ট্রেশন করুন',
    desc: 'আপনার পেজ বা শপ নাম দিয়ে সম্পূর্ণ বিনামূল্যে রেজিস্ট্রেশন করুন আমাদের প্ল্যাটফর্মে।',
    icon: UserPlus,
    iconColor: '#6d28d9',
  },
  {
    num: '২',
    title: 'প্রোডাক্ট সিলেক্ট করুন',
    desc: 'আমাদের হাজারো প্রোডাক্ট থেকে আপনার পছন্দের প্রোডাক্ট সিলেক্ট করে আপনার ওয়েবসাইট বা ফেসবুক পেজে অ্যাড করুন।',
    icon: ShoppingBag,
    iconColor: '#2563eb',
  },
  {
    num: '৩',
    title: 'বিক্রি শুরু করুন',
    desc: 'প্রোডাক্টগুলো ২০০–৩০০ টাকা প্রফিট রেখে সেল করুন অনলাইনে ডিজিটাল মার্কেটিং-এর মাধ্যমে।',
    icon: Megaphone,
    iconColor: '#ea580c',
  },
];

const STEPS_RIGHT = [
  {
    num: '৪',
    title: 'অর্ডার কনফার্ম করুন',
    desc: 'আপনার পাওয়া অর্ডারগুলো কনফার্ম করে দিন আমাদের ড্যাশবোর্ডের মাধ্যমে কাস্টমারের নাম, ঠিকানা ও ফোন নাম্বার দিয়ে।',
    icon: ClipboardCheck,
    iconColor: '#0284c7',
  },
  {
    num: '৫',
    title: 'ডেলিভারি প্রসেস',
    desc: 'আমাদের টিম আপনার অর্ডারটি প্যাক করে খুব দ্রুত কাস্টমারের কাছে পৌঁছে দেয়।',
    icon: Truck,
    iconColor: '#16a34a',
  },
  {
    num: '৬',
    title: 'আপনার প্রফিট বুঝে নিন',
    desc: 'ডেলিভারি সম্পন্ন হওয়ার পর আপনার নির্ধারিত প্রফিট অটোমেটিক্যালি আপনার অ্যাকাউন্টে যুক্ত হয়ে যাবে।',
    icon: Banknote,
    iconColor: '#d97706',
  },
];

const REVIEWS = [
  {
    name: 'তানভীর আহমেদ',
    initials: 'TA',
    avatar: '/reviewers/reviewer-1.webp',
    role: 'রিসেলার, ঢাকা',
    text: 'পুঁজি ছাড়াই অনলাইন ব্যবসা শুরু করেছি। অর্ডার সাবমিট করার পর প্যাকিং ও ডেলিভারির কোনো টেনশন নেই — সময়মতো বিকাশে প্রফিট পেয়ে যাই।',
  },
  {
    name: 'নুসরাত জাহান',
    initials: 'NJ',
    avatar: '/reviewers/reviewer-2.webp',
    role: 'উদ্যোক্তা, চট্টগ্রাম',
    text: 'বাসায় বসেই নিজের ফেসবুক পেজ আর ওয়েবসাইট চালাচ্ছি। প্রোডাক্টের মান খুবই ভালো, তাই কাস্টমার রিপিট অর্ডার করে।',
  },
  {
    name: 'রাফিউজ্জামান রনি',
    initials: 'RR',
    avatar: '/reviewers/reviewer-3.webp',
    role: 'ড্রপশিপার, রাজশাহী',
    text: 'আগে সাপ্লায়ার আর কুরিয়ার ম্যানেজ করতে অনেক সময় নষ্ট হতো। এখন এক ড্যাশবোর্ড থেকেই সব অর্ডার ট্র্যাক ও প্রফিট হিসাব করতে পারি।',
  },
  {
    name: 'সাদিয়া আফরিন',
    initials: 'SA',
    avatar: '/reviewers/reviewer-4.webp',
    role: 'অনলাইন সেলার, সিলেট',
    text: 'সাপোর্ট টিম খুবই হেল্পফুল। সকাল ৯টা থেকে রাত ১০টা পর্যন্ত যেকোনো সমস্যায় দ্রুত রেসপন্স পাই। নতুনদের জন্য সেরা প্ল্যাটফর্ম!',
  },
];

export function DropbazarHomePage({
  brandName,
  categories,
  totalProducts = 0,
}: DropbazarHomePageProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const reviewsRef = useRef<HTMLDivElement>(null);
  const [activeReviewDot, setActiveReviewDot] = useState(0);

  // Scroll-triggered fade-up reveal (SSR-safe: above-the-fold stays visible immediately,
  // only below-the-fold elements animate in on scroll so the page can NEVER render blank)
  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof IntersectionObserver === 'undefined') return;

    const nodes = Array.from(root.querySelectorAll<HTMLElement>('[data-fade-up]'));
    if (nodes.length === 0) return;

    const viewportH = window.innerHeight || 800;
    const toObserve: HTMLElement[] = [];

    nodes.forEach((el) => {
      const rect = el.getBoundingClientRect();
      // Only hide elements that are currently below the viewport fold
      if (rect.top > viewportH * 0.95) {
        el.classList.add('db-pending');
        toObserve.push(el);
      }
    });

    if (toObserve.length === 0) return;

    const revealNode = (el: HTMLElement) => {
      const delay = Number(el.dataset.delay || 0);
      if (delay > 0) {
        el.style.transitionDelay = `${delay}ms`;
      }
      el.classList.remove('db-pending');
      if (delay > 0) {
        window.setTimeout(() => {
          el.style.transitionDelay = '';
        }, delay + 700);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            revealNode(el);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -24px 0px' }
    );

    toObserve.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      // Cleanup: never leave any element stuck hidden on unmount/remount
      toObserve.forEach((el) => el.classList.remove('db-pending'));
    };
  }, [categories.length]);

  const handleReviewsScroll = () => {
    const el = reviewsRef.current;
    if (!el) return;
    const cardWidth = el.clientWidth * 0.85;
    if (cardWidth > 0) {
      const idx = Math.min(REVIEWS.length - 1, Math.max(0, Math.round(el.scrollLeft / cardWidth)));
      setActiveReviewDot(idx);
    }
  };

  const scrollToReview = (index: number) => {
    const el = reviewsRef.current;
    if (!el) return;
    const cardWidth = el.clientWidth * 0.85 + 14;
    el.scrollTo({ left: index * cardWidth, behavior: 'smooth' });
    setActiveReviewDot(index);
  };

  const categoryCountLabel = categories.length > 0 ? `${categories.length}+` : '83+';
  const productCountLabel = totalProducts > 100 ? `${totalProducts.toLocaleString('en-US')}+` : '3,836+';

  return (
    <div
      ref={rootRef}
      className="dropbazar-shell w-full text-[var(--db-ink)] overflow-x-clip"
      style={{ background: 'var(--db-bg-grad)' }}
    >
      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 1: HERO (#home)
      ═══════════════════════════════════════════════════════════════════════ */}
      <section id="home" className="relative overflow-hidden py-5 md:py-7 lg:py-8">
        {/* Subtle decorative background shapes */}
        <div className="pointer-events-none absolute -top-10 -left-10 h-56 w-56 rounded-full bg-[#ff8a1f]/10 blur-3xl" />
        <div className="pointer-events-none absolute top-16 left-[42%] hidden lg:block h-4 w-4 rotate-12 border-b-[14px] border-l-[8px] border-r-[8px] border-b-[#ff8a1f]/35 border-l-transparent border-r-transparent" />
        <div className="pointer-events-none absolute top-28 right-8 hidden lg:block h-9 w-9 rounded-full border-2 border-[#ff8a1f]/30" />
        <div className="pointer-events-none absolute bottom-12 right-14 hidden lg:block text-2xl font-bold text-[#ff8a1f]/40 select-none">
          +
        </div>

        <div className="mx-auto max-w-[1280px] px-4 md:px-5">
          <div className="grid grid-cols-1 lg:grid-cols-[1.08fr_1fr] items-center gap-7 lg:gap-5">
            {/* Left Column */}
            <div data-fade-up="" data-delay="0" className="relative z-10">
              {/* Eyebrow Pill */}
              <div className="inline-flex items-center gap-2 rounded-[30px] bg-white px-4 py-[6px] text-[13.5px] md:text-[14.5px] font-medium text-[var(--db-o)] shadow-[0_2px_10px_rgba(0,0,0,0.067)]">
                <span>🔥</span>
                <span>বাংলাদেশের বিশ্বস্ত ড্রপশিপিং প্ল্যাটফর্ম</span>
              </div>

              {/* H1 — strictly 2 lines on desktop so CTA buttons always fit above the fold */}
              <h1 className="mt-4 mb-2.5 text-[34px] sm:text-[42px] lg:text-[46px] xl:text-[54px] font-bold leading-[1.16] tracking-tight text-[var(--db-ink)]">
                ঘরে বসেই শুরু করুন
                <span className="block text-[var(--db-o)] lg:whitespace-nowrap">আপনার অনলাইন ব্যবসা</span>
              </h1>

              {/* Subtitle */}
              <p className="max-w-[540px] text-[15.5px] md:text-[17.5px] leading-[1.55] text-[var(--db-mut)]">
                কোন প্রকার পুঁজি বা ইনভেস্ট ছাড়াই ফ্রি&apos;তে রেজিস্ট্রেশন করে ঘরে বসে বিজনেস করুন{' '}
                <strong className="font-semibold text-[var(--db-ink)]">{brandName}</strong>-এর মাধ্যমে।
              </p>

              {/* 4 Mini Feature Cards (2x2 mobile, 4-col desktop) */}
              <div className="my-5 grid max-w-[540px] grid-cols-2 sm:grid-cols-4 gap-2.5">
                {HERO_MINI_FEATURES.map((feat) => {
                  const Icon = feat.icon;
                  return (
                    <div
                      key={feat.lines.join('-')}
                      className="flex flex-col items-center justify-center rounded-[15px] bg-white/85 px-2 py-3 text-center shadow-[0_4px_14px_rgba(0,0,0,0.05)] backdrop-blur-xs transition-transform hover:-translate-y-0.5"
                    >
                      <span
                        className="mb-1.5 flex h-9 w-9 items-center justify-center rounded-xl"
                        style={{ backgroundColor: feat.bg, color: feat.color }}
                      >
                        <Icon className="h-[18px] w-[18px]" />
                      </span>
                      <span className="text-[12.5px] font-bold leading-[1.28] text-[var(--db-ink)]">
                        {feat.lines[0]}
                        <br />
                        {feat.lines[1]}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* CTA Row */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <Link
                  href="/reseller/register"
                  className="inline-flex items-center justify-center gap-2 rounded-[14px] px-7 py-3.5 text-[16px] md:text-[17.5px] font-semibold text-white shadow-[0_8px_18px_rgba(255,90,0,0.28)] transition-transform hover:-translate-y-0.5"
                  style={{ background: 'var(--db-cta-grad)' }}
                >
                  <span>রেজিস্ট্রেশন করুন</span>
                  <ArrowRight className="h-5 w-5" />
                </Link>

                <a
                  href="#about"
                  className="inline-flex items-center justify-center sm:justify-start gap-3 rounded-[14px] bg-white py-2.5 pl-3.5 pr-5 shadow-[0_4px_14px_rgba(0,0,0,0.06)] hover:shadow-md transition-all"
                >
                  <span
                    className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full text-white shadow-sm"
                    style={{ background: 'var(--db-cta-grad)' }}
                  >
                    <Play className="h-4 w-4 fill-white ml-0.5" />
                  </span>
                  <span className="text-left leading-tight">
                    <span className="block text-[14.5px] font-bold text-[var(--db-ink)]">
                      কিভাবে কাজ করে?
                    </span>
                    <span className="block text-[11.5px] text-[var(--db-mut)]">ভিডিও দেখুন</span>
                  </span>
                </a>
              </div>
            </div>

            {/* Right Column: Live Animated Hero Visual (Photorealistic + Floating Workflow Badges) */}
            <div data-fade-up="" data-delay="140" className="relative mx-auto w-full max-w-[600px] pt-2 pb-1">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] bg-[#f6e6cf] shadow-[0_18px_44px_rgba(255,90,0,0.14)] ring-2 ring-white/80">
                {/* Base Entrepreneur Hero Photo */}
                <Image
                  src="/hero-dropship.webp"
                  alt={`${brandName} ড্রপশিপিং ওয়ার্কফ্লো`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-cover object-center"
                />

                {/* Soft warm edge blend */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#fff4e3]/25 via-transparent to-[#fff4e3]/15" />

                {/* Animated Marching Dashed Workflow Connector Arrows */}
                <svg
                  viewBox="0 0 600 450"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10 h-full w-full"
                >
                  {/* Step 1 -> Coin */}
                  <path
                    d="M 165 66 Q 210 26 248 44"
                    stroke="#ff5a00"
                    strokeWidth="2.8"
                    strokeDasharray="6 6"
                    strokeLinecap="round"
                    className="db-dash-flow"
                  />
                  {/* Coin -> Step 2 */}
                  <path
                    d="M 304 42 Q 355 24 410 52"
                    stroke="#ff5a00"
                    strokeWidth="2.8"
                    strokeDasharray="6 6"
                    strokeLinecap="round"
                    className="db-dash-flow"
                  />
                  {/* Step 2 -> Step 3 */}
                  <path
                    d="M 520 96 Q 556 135 530 184"
                    stroke="#ff5a00"
                    strokeWidth="2.8"
                    strokeDasharray="6 6"
                    strokeLinecap="round"
                    className="db-dash-flow"
                  />
                </svg>

                {/* Floating Step 1 Badge (Top-Left) */}
                <div className="db-float-1 absolute top-2.5 left-2.5 sm:top-4 sm:left-4 z-20 flex flex-col items-start gap-1.5">
                  <div className="relative flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#ff4d00] to-[#ff851b] pl-1.5 pr-3 py-1 text-white shadow-[0_8px_20px_rgba(255,90,0,0.35)] ring-2 ring-white">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-[13px] font-extrabold text-[var(--db-o)]">
                      ১
                    </span>
                    <span className="text-[11px] sm:text-[12.5px] font-bold whitespace-nowrap">
                      আপনি অর্ডার নেন
                    </span>
                  </div>
                  <div className="ml-2 hidden sm:flex items-center gap-1.5 rounded-xl bg-white/95 px-2.5 py-1.5 shadow-md backdrop-blur-xs">
                    <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#fff3e6] text-[var(--db-o)]">
                      <Store className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-[11px] font-bold text-[var(--db-ink)]">অনলাইন শপ</span>
                  </div>
                </div>

                {/* Floating Golden ৳ Coin (Top-Center-Left) */}
                <div className="db-coin-pulse absolute top-2 left-[40%] sm:top-3 sm:left-[41%] z-20 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border-2 border-[#fff3b0] bg-gradient-to-br from-[#ffe066] via-[#ffc233] to-[#f59e0b] text-[20px] sm:text-[24px] font-black text-white">
                  ৳
                </div>

                {/* Floating Step 2 Badge (Top-Right) */}
                <div className="db-float-2 absolute top-2.5 right-2.5 sm:top-4 sm:right-4 z-20 flex items-center gap-1.5 rounded-2xl bg-gradient-to-r from-[#ff4d00] to-[#ff851b] px-2.5 py-1.5 text-white shadow-[0_8px_20px_rgba(255,90,0,0.35)] ring-2 ring-white">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-[13px] font-extrabold text-[var(--db-o)]">
                    ২
                  </span>
                  <div className="leading-tight">
                    <span className="block text-[10.5px] sm:text-[12px] font-bold whitespace-nowrap">
                      আমরা প্যাক ও
                    </span>
                    <span className="block text-[10.5px] sm:text-[12px] font-bold whitespace-nowrap">
                      ডেলিভার করি
                    </span>
                  </div>
                  <Truck className="hidden sm:block h-4 w-4 text-[#ffe066] shrink-0 ml-0.5" />
                </div>

                {/* Floating Step 3 Badge (Middle-Right) */}
                <div className="db-float-3 absolute top-[41%] right-2 sm:right-3 z-20 flex items-center gap-1.5 rounded-2xl bg-gradient-to-r from-[#ea580c] to-[#ff8a1f] px-2.5 py-1.5 text-white shadow-[0_8px_22px_rgba(234,88,12,0.35)] ring-2 ring-white">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#ffe066] text-[13px] font-extrabold text-[var(--db-ink)]">
                    ৩
                  </span>
                  <div className="leading-tight">
                    <span className="block text-[10.5px] sm:text-[11.5px] font-bold whitespace-nowrap">
                      কাস্টমারের
                    </span>
                    <span className="block text-[10.5px] sm:text-[11.5px] font-bold whitespace-nowrap">
                      কাছে পৌঁছে যায়
                    </span>
                  </div>
                </div>

                {/* Floating Growth Mini-Pill (Near boxes) */}
                <div className="db-float-1 hidden sm:flex absolute bottom-[30%] left-[63%] z-20 items-center gap-1 rounded-xl bg-white/95 px-2.5 py-1.5 shadow-md">
                  <TrendingUp className="h-4 w-4 text-[var(--db-o)]" />
                  <span className="text-[11px] font-bold text-[var(--db-ink)]">অটো প্রফিট</span>
                </div>

                {/* Floating Callout Pill (Bottom-Left) */}
                <div className="db-float-2 absolute bottom-2.5 left-2.5 sm:bottom-4 sm:left-4 z-20 flex items-center gap-2 rounded-2xl bg-white/95 px-3 py-2 shadow-[0_8px_22px_rgba(0,0,0,0.12)] ring-1 ring-[#ffe0c4] backdrop-blur-xs">
                  <span className="text-lg sm:text-xl leading-none">💡</span>
                  <div className="leading-tight">
                    <span className="block text-[11px] sm:text-[12.5px] font-extrabold text-[var(--db-ink)]">
                      কম খরচে বড় ব্যবসা
                    </span>
                    <span className="block text-[10.5px] sm:text-[11.5px] font-bold text-[var(--db-o)]">
                      এখন আরও সহজ!
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 2: STATS STRIP + ABOUT (#about)
      ═══════════════════════════════════════════════════════════════════════ */}
      <section id="about" className="relative pb-[56px]">
        <div className="mx-auto max-w-[1280px] px-4 md:px-5">
          {/* 4 Stat Cards */}
          <div className="mb-[26px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
            {[
              { icon: Users, value: '18,395+', label: 'রিসেলার/ড্রপশিপার', color: '#4f46e5' },
              { icon: Package, value: productCountLabel, label: 'রেডি প্রোডাক্টস', color: '#ea580c' },
              { icon: Truck, value: '12,565+', label: 'অর্ডার ডেলিভারি', color: '#16a34a' },
              { icon: Headphones, value: 'সকাল ৯টা – রাত ১০টা', label: 'সাপোর্ট সেন্টার', color: '#0284c7', smallVal: true },
            ].map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  data-fade-up=""
                  data-delay={idx * 80}
                  className="flex items-center gap-[18px] rounded-[18px] bg-white/75 p-[22px] shadow-[0_4px_14px_rgba(0,0,0,0.05)] backdrop-blur-xs"
                >
                  <span className="flex h-[62px] w-[62px] shrink-0 items-center justify-center rounded-full bg-[#ffe6c4]">
                    <Icon className="h-7 w-7" style={{ color: stat.color }} />
                  </span>
                  <div className="min-w-0">
                    <b
                      className={`block font-bold leading-[1.15] text-[var(--db-o)] ${
                        stat.smallVal ? 'text-[21px] xl:text-[23px]' : 'text-[28px] xl:text-[30px]'
                      }`}
                    >
                      {stat.value}
                    </b>
                    <span className="mt-0.5 block text-[14px] text-[var(--db-mut)]">{stat.label}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* About 2-Column Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-[26px] items-stretch">
            {/* Left White About Card */}
            <div
              data-fade-up=""
              data-delay="0"
              className="flex flex-col justify-between rounded-[26px] bg-white p-6 md:p-[34px] shadow-[0_8px_26px_rgba(0,0,0,0.06)]"
            >
              <div>
                <h2 className="text-[30px] md:text-[38px] font-bold leading-tight text-[var(--db-ink)]">
                  আমাদের <span className="text-[var(--db-o)]">সম্পর্কে</span>
                </h2>
                <div className="mt-2 mb-5 h-[3px] w-[60px] rounded-full bg-[var(--db-o)]" />

                <div className="space-y-3.5 text-[16px] md:text-[17px] leading-[1.65] text-[var(--db-body)]">
                  <p>
                    <strong className="text-[var(--db-ink)]">{brandName}</strong> হলো বাংলাদেশের অন্যতম
                    আধুনিক ও নির্ভরযোগ্য ড্রপশিপিং ও রিসেলিং প্ল্যাটফর্ম — যেখানে যে কেউ কোনো রকম পুঁজি বা
                    স্টক ছাড়াই নিজের অনলাইন ব্যবসা শুরু করতে পারেন।
                  </p>
                  <p>
                    আমরা সরাসরি ইমপোর্টার ও ম্যানুফ্যাকচারারদের থেকে ভেরিফায়েড প্রোডাক্ট সংগ্রহ করে
                    রিসেলারদের জন্য পাইকারি দামে সরবরাহ করি। অর্ডার প্যাকিং, কুরিয়ার হ্যান্ডওভার ও ক্যাশ
                    অন ডেলিভারি — সব দায়িত্ব আমাদের।
                  </p>
                  <p>
                    আপনি শুধু মার্কেটিং ও সেলসে ফোকাস করুন, বাকি পুরো অপারেশন পরিচালনা করবে{' '}
                    <strong className="text-[var(--db-ink)]">{brandName}</strong>-এর দক্ষ টিম।
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/reseller/register"
                  className="inline-flex items-center gap-2 rounded-[12px] px-6 py-3 text-[16px] font-semibold text-white shadow-[0_8px_18px_rgba(255,90,0,0.25)] transition-transform hover:-translate-y-0.5"
                  style={{ background: 'var(--db-cta-grad)' }}
                >
                  <span>এখনই শুরু করুন</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-[12px] bg-[#fff3e6] px-5 py-3 text-[15px] font-semibold text-[var(--db-o)] hover:bg-[#ffe6cc] transition-colors"
                >
                  <Play className="h-4 w-4 fill-[var(--db-o)]" />
                  <span>আমাদের সম্পর্কে আরও জানুন</span>
                </Link>
              </div>
            </div>

            {/* Right Team / Showcase Frame with Floating Pills */}
            <div
              data-fade-up=""
              data-delay="140"
              className="relative flex flex-col justify-center rounded-[26px] bg-white p-5 md:p-6 shadow-[0_8px_26px_rgba(0,0,0,0.06)]"
            >
              {/* Top-left floating sticker pill */}
              <div className="mb-3 inline-flex self-start -rotate-1 items-center gap-1.5 rounded-full bg-[#fff3e6] px-4 py-1.5 text-[13px] font-bold text-[var(--db-o)] shadow-xs border border-[#ffe0c4]">
                ✨ আমাদের টিম
              </div>

              {/* 16:9 Showcase Box */}
              <div className="relative aspect-video w-full overflow-hidden rounded-[20px] bg-gradient-to-br from-[#0f1b3d] via-[#1c2e5a] to-[#ff5a00]/80 p-6 flex flex-col items-center justify-center text-center text-white">
                <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm ring-4 ring-white/25">
                  <Play className="h-7 w-7 fill-white text-white ml-1" />
                </div>
                <h3 className="text-[20px] md:text-[24px] font-bold">
                  {brandName} — ফুলফিলমেন্ট ও রিসেলার হাব
                </h3>
                <p className="mt-1.5 max-w-md text-[13.5px] text-white/85">
                  অর্ডার রিসিভ থেকে শুরু করে কোয়ালিটি চেক, প্যাকিং ও সারা বাংলাদেশে দ্রুত ডেলিভারি — সবকিছু এক প্ল্যাটফর্মে।
                </p>
                <Link
                  href="/reseller-program"
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[13px] font-bold text-[var(--db-o)] shadow-md hover:scale-105 transition-transform"
                >
                  <span>বিস্তারিত দেখুন</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              {/* Bottom-right floating orange pill */}
              <div className="mt-3 inline-flex self-end rotate-1 items-center gap-1.5 rounded-full bg-[var(--db-o)] px-4 py-1.5 text-[13px] font-bold text-white shadow-md">
                <Users className="h-3.5 w-3.5" />
                <span>আপনার ব্যবসার পাশে সবসময়</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 3: SERVICES GRID PART 1 (#services — 4x3 = 12 Horizontal Cards)
      ═══════════════════════════════════════════════════════════════════════ */}
      <section id="services" className="relative pb-[56px]">
        <div className="mx-auto max-w-[1280px] px-4 md:px-5">
          {/* Centered Header */}
          <div data-fade-up="" className="mx-auto mb-9 max-w-[680px] text-center">
            <span className="inline-flex items-center gap-1.5 rounded-[30px] bg-white px-4 py-[7px] text-[14px] md:text-[15px] font-medium text-[var(--db-o)] shadow-[0_2px_10px_rgba(0,0,0,0.067)]">
              <Grid2x2 className="h-4 w-4" />
              <span>আমাদের সার্ভিস</span>
            </span>
            <h2 className="mt-3.5 text-[28px] md:text-[40px] font-bold leading-tight text-[var(--db-ink)]">
              আপনার ব্যবসার <span className="text-[var(--db-o)]">সব সুবিধা</span> এক প্ল্যাটফর্মে
            </h2>
            <p className="mt-2 text-[15px] md:text-[17px] text-[var(--db-mut)]">
              ড্রপশিপিং, হোলসেল, মার্কেটিং ও ওয়েবসাইট — একটি সম্পূর্ণ অনলাইন বিজনেস ইকোসিস্টেম
            </p>
            <div className="mx-auto mt-3.5 h-[3px] w-[60px] rounded-full bg-[var(--db-o)]" />
          </div>

          {/* 4-Column Desktop / 1-Column Mobile Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 lg:gap-4">
            {SERVICES_PART_1.map((srv, idx) => {
              const Icon = srv.icon;
              return (
                <Link
                  key={srv.title}
                  href={srv.href}
                  data-fade-up=""
                  data-delay={(idx % 4) * 70}
                  className="group flex items-center gap-3.5 rounded-[18px] bg-white p-[18px] shadow-[0_4px_14px_rgba(0,0,0,0.05)] transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(255,90,0,0.1)]"
                >
                  <span
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px]"
                    style={{ backgroundColor: srv.bg, color: srv.color }}
                  >
                    <Icon className="h-6 w-6" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[16px] font-bold leading-snug text-[var(--db-ink)] group-hover:text-[var(--db-o)] transition-colors">
                      {srv.title}
                    </h3>
                    <p className="mt-0.5 text-[13px] leading-snug text-[var(--db-mut)] line-clamp-2">
                      {srv.desc}
                    </p>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#ffd0a8] text-[var(--db-o)] transition-colors group-hover:bg-[var(--db-o)] group-hover:text-white group-hover:border-[var(--db-o)]">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 4: PLATFORM BENEFITS GRID PART 2 (4x2 = 8 Vertical Cards)
      ═══════════════════════════════════════════════════════════════════════ */}
      <section className="relative pb-[56px]">
        <div className="mx-auto max-w-[1280px] px-4 md:px-5">
          <div data-fade-up="" className="mx-auto mb-9 max-w-[680px] text-center">
            <span className="inline-flex items-center gap-1.5 rounded-[30px] bg-white px-4 py-[7px] text-[14px] md:text-[15px] font-medium text-[var(--db-o)] shadow-[0_2px_10px_rgba(0,0,0,0.067)]">
              <Layers className="h-4 w-4" />
              <span>আমাদের সার্ভিস</span>
            </span>
            <h2 className="mt-3.5 text-[28px] md:text-[40px] font-bold leading-tight text-[var(--db-ink)]">
              আপনার ব্যবসার জন্য <span className="text-[var(--db-o)]">সবকিছু এক প্ল্যাটফর্মে</span>
            </h2>
            <p className="mt-2 text-[15px] md:text-[17px] text-[var(--db-mut)]">
              কেন হাজারো উদ্যোক্তা ও ড্রপশিপার প্রতিদিন {brandName}-এর সাথে কাজ করছেন
            </p>
            <div className="mx-auto mt-3.5 h-[3px] w-[60px] rounded-full bg-[var(--db-o)]" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
            {PLATFORM_BENEFITS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  data-fade-up=""
                  data-delay={(idx % 4) * 80}
                  className="group rounded-[20px] bg-white p-6 shadow-[0_6px_20px_rgba(0,0,0,0.05)] transition-all hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(255,90,0,0.1)]"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <span
                      className="flex h-[52px] w-[52px] items-center justify-center rounded-[14px]"
                      style={{ backgroundColor: item.bg, color: item.color }}
                    >
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#ffd0a8] text-[var(--db-o)] transition-colors group-hover:bg-[var(--db-o)] group-hover:text-white">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <h3 className="text-[18px] font-bold text-[var(--db-ink)]">{item.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[var(--db-mut)]">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 5: PRODUCTS / LIVE CATEGORIES GRID (#products — 11-Col Desktop / 2-Col Mobile)
      ═══════════════════════════════════════════════════════════════════════ */}
      <section id="products" className="relative pb-[56px]">
        <div className="mx-auto max-w-[1280px] px-4 md:px-5">
          <div data-fade-up="" className="mx-auto mb-9 max-w-[700px] text-center">
            <span className="inline-flex items-center gap-1.5 rounded-[30px] bg-white px-4 py-[7px] text-[14px] md:text-[15px] font-medium text-[var(--db-o)] shadow-[0_2px_10px_rgba(0,0,0,0.067)]">
              <Grid2x2 className="h-4 w-4" />
              <span>আমাদের প্রোডাক্ট সমূহ</span>
            </span>
            <h2 className="mt-3.5 text-[28px] md:text-[40px] font-bold leading-tight text-[var(--db-ink)]">
              আপনার দোকানের জন্য <span className="text-[var(--db-o)]">{categoryCountLabel}</span> প্রোডাক্ট ক্যাটাগরি
            </h2>
            <p className="mt-2 text-[15px] md:text-[17px] text-[var(--db-mut)]">
              আমাদের রয়েছে {categoryCountLabel} ক্যাটাগরির {productCountLabel} ট্রেন্ডিং ও ভেরিফায়েড প্রোডাক্ট — যেকোনো ক্যাটাগরি থেকে সেল শুরু করুন
            </p>
            <div className="mx-auto mt-3.5 h-[3px] w-[60px] rounded-full bg-[var(--db-o)]" />
          </div>

          {/* 11-Col Desktop / 2-Col Mobile Category Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-11 gap-3 xl:gap-[10px]">
            {categories.map((cat, idx) => (
              <Link
                key={cat._id}
                href={`/shop?category=${encodeURIComponent(cat.slug)}`}
                data-fade-up=""
                data-delay={(idx % 11) * 35}
                className="group flex flex-col items-center rounded-[16px] bg-white px-2.5 py-4 xl:px-2 xl:py-3 text-center shadow-[0_4px_12px_rgba(0,0,0,0.04)] transition-all hover:-translate-y-1 hover:shadow-[0_10px_22px_rgba(255,90,0,0.12)]"
              >
                <div className="relative mb-2.5 h-[68px] w-[68px] xl:h-[60px] xl:w-[60px] rounded-full p-[3px] bg-gradient-to-tr from-[var(--db-o)] via-[var(--db-y)] to-[#ffe0c4]">
                  <div className="relative h-full w-full overflow-hidden rounded-full bg-white">
                    {cat.image ? (
                      <Image
                        src={cat.image}
                        alt={cat.name}
                        fill
                        sizes="72px"
                        className="object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-[#fff3e6] text-[16px] font-bold text-[var(--db-o)]">
                        {cat.name.slice(0, 2).toUpperCase()}
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex items-center justify-center gap-1 leading-tight">
                  <span className="text-[12.5px] font-semibold text-[var(--db-ink)] group-hover:text-[var(--db-o)] transition-colors line-clamp-2">
                    {cat.name}
                  </span>
                  <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#fff3e6] text-[var(--db-o)] group-hover:bg-[var(--db-o)] group-hover:text-white transition-colors">
                    <ArrowRight className="h-2.5 w-2.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-7 text-center">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 rounded-[14px] px-7 py-3 text-[16px] font-semibold text-white shadow-[0_8px_18px_rgba(255,90,0,0.25)] transition-transform hover:-translate-y-0.5"
              style={{ background: 'var(--db-cta-grad)' }}
            >
              <span>সব প্রোডাক্ট দেখুন</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 6: HOW IT WORKS — 6 EASY STEPS (#steps)
      ═══════════════════════════════════════════════════════════════════════ */}
      <section id="steps" className="relative pb-[56px]">
        <div className="mx-auto max-w-[1280px] px-4 md:px-5">
          <div data-fade-up="" className="mx-auto mb-9 max-w-[680px] text-center">
            <span className="inline-flex items-center gap-1.5 rounded-[30px] bg-white px-4 py-[7px] text-[14px] md:text-[15px] font-medium text-[var(--db-o)] shadow-[0_2px_10px_rgba(0,0,0,0.067)]">
              <span>🛍</span>
              <span>সহজ ৬ ধাপে শুরু করুন</span>
            </span>
            <h2 className="mt-3.5 text-[28px] md:text-[40px] font-bold leading-tight text-[var(--db-ink)]">
              কিভাবে আমাদের মাধ্যমে <span className="text-[var(--db-o)]">ব্যবসা করবেন</span>
            </h2>
            <p className="mt-2 text-[15px] md:text-[17px] text-[var(--db-mut)]">
              মাত্র ৬টি সহজ ধাপ অনুসরণ করেই আজ থেকে আপনার অনলাইন আয় শুরু করুন
            </p>
            <div className="mx-auto mt-3.5 h-[3px] w-[60px] rounded-full bg-[var(--db-o)]" />
          </div>

          {/* 2 Large Yellow-to-Orange Gradient Panels */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {[STEPS_LEFT, STEPS_RIGHT].map((column, colIdx) => (
              <div
                key={colIdx}
                data-fade-up=""
                data-delay={colIdx * 130}
                className="rounded-[26px] p-4 sm:p-6 shadow-[0_12px_30px_rgba(255,90,0,0.18)] space-y-4"
                style={{ background: 'var(--db-step-grad)' }}
              >
                {column.map((step) => {
                  const Icon = step.icon;
                  return (
                    <div key={step.num} className="flex items-center gap-3 sm:gap-4">
                      {/* Yellow Bengali Numeral Circle */}
                      <span className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-full bg-[#ffd54f] text-[20px] font-bold text-[var(--db-o)] shadow-md">
                        {step.num}
                      </span>

                      {/* White Inner Card (Vertical on mobile, horizontal on sm+) */}
                      <div className="flex flex-1 flex-col sm:flex-row items-center sm:items-center gap-3 sm:gap-4 rounded-[18px] bg-white px-4 py-4 sm:px-5 sm:py-[18px] text-center sm:text-left shadow-[0_4px_14px_rgba(0,0,0,0.06)]">
                        <span className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-[#fff3e6]">
                          <Icon className="h-6 w-6" style={{ color: step.iconColor }} />
                        </span>
                        <div className="min-w-0">
                          <h3 className="text-[17px] md:text-[18px] font-bold text-[var(--db-ink)]">
                            {step.title}
                          </h3>
                          <p className="mt-1 text-[13.5px] md:text-[14px] leading-[1.55] text-[var(--db-mut)]">
                            {step.desc}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 7: DROPSHIPPER REVIEWS (#reviews)
          Desktop: 4-col grid | Mobile: Horizontal scroll-snap carousel + 4 dots
      ═══════════════════════════════════════════════════════════════════════ */}
      <section id="reviews" className="relative pb-[56px]">
        <div className="mx-auto max-w-[1280px] px-4 md:px-5">
          {/* Left-Aligned Header */}
          <div data-fade-up="" className="mb-8 max-w-[680px]">
            <span className="inline-flex items-center gap-1.5 rounded-[30px] bg-[#fff0c4] px-4 py-[7px] text-[14px] font-semibold text-[#c45b00] shadow-xs">
              <span>⭐</span>
              <span>আমাদের গ্রাহকদের মতামত</span>
            </span>
            <h2 className="mt-3 text-[30px] md:text-[42px] font-bold leading-tight text-[var(--db-ink)]">
              ড্রপশিপার <span className="text-[var(--db-o)]">রিভিউ</span>
            </h2>
            <p className="mt-2 text-[15px] md:text-[16.5px] text-[var(--db-mut)]">
              আমাদের প্ল্যাটফর্ম ব্যবহার করে হাজারো সফল ড্রপশিপার তাদের বিজনেস এগিয়ে নিয়ে যাচ্ছেন। তাদের কিছু বাস্তব অভিজ্ঞতা ও মতামত তুলে ধরা হলো।
            </p>
          </div>

          {/* Mobile Carousel + Desktop 4-Col Grid */}
          <div
            ref={reviewsRef}
            onScroll={handleReviewsScroll}
            className="flex lg:grid lg:grid-cols-4 gap-3.5 lg:gap-5 overflow-x-auto lg:overflow-visible snap-x snap-mandatory pb-2 lg:pb-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
          >
            {REVIEWS.map((rev, idx) => (
              <div
                key={rev.name}
                data-fade-up=""
                data-delay={idx * 90}
                className="w-[85%] sm:w-[48%] lg:w-auto shrink-0 snap-start rounded-[22px] border border-[var(--db-border-soft)] bg-white p-6 shadow-[0_6px_20px_rgba(0,0,0,0.05)]"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-[2.5px] border-[var(--db-o)] bg-[#fff3e6] shadow-xs">
                      <Image
                        src={rev.avatar}
                        alt={rev.name}
                        fill
                        sizes="56px"
                        className="object-cover object-top"
                      />
                    </div>
                    <div>
                      <h3 className="text-[17px] font-bold text-[var(--db-ink)] leading-snug">
                        {rev.name}
                      </h3>
                      <p className="text-[12px] text-[var(--db-mut)]">{rev.role}</p>
                      <div className="mt-0.5 flex items-center gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className="h-3.5 w-3.5 fill-[var(--db-y)] text-[var(--db-y)]"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#fff3e6] text-[22px] font-serif font-bold leading-none text-[var(--db-o)]">
                    “
                  </span>
                </div>
                <p className="mt-4 text-[14.5px] leading-[1.65] text-[var(--db-body)]">{rev.text}</p>
              </div>
            ))}
          </div>

          {/* Mobile Pagination Dots */}
          <div className="mt-4 flex lg:hidden items-center justify-center gap-2">
            {REVIEWS.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Review ${idx + 1}`}
                onClick={() => scrollToReview(idx)}
                className={`h-2.5 rounded-full transition-all ${
                  activeReviewDot === idx ? 'w-6 bg-[var(--db-o)]' : 'w-2.5 bg-[#d1d5db]'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 8: MOBILE APP PROMO BANNER (#app)
      ═══════════════════════════════════════════════════════════════════════ */}
      <section id="app" className="relative pb-6 md:pb-[40px] px-4 md:px-5">
        <div
          data-fade-up=""
          className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[30px] px-6 py-9 md:px-14 md:py-12 shadow-[0_16px_40px_rgba(255,90,0,0.22)]"
          style={{ background: 'var(--db-app-grad)' }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.9fr] items-center gap-8 lg:gap-10">
            {/* Left Text */}
            <div className="text-center lg:text-left text-white">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-4 py-1.5 text-[14px] font-semibold text-white backdrop-blur-xs">
                <span>📱</span>
                <span>আমাদের মোবাইল অ্যাপ</span>
              </span>

              <h2 className="mt-4 text-[28px] sm:text-[36px] md:text-[42px] font-bold leading-[1.22] text-white">
                ঘরে বসে ব্যবসা পরিচালনা করুন আমাদের{' '}
                <span className="relative inline-block">
                  অ্যান্ড্রয়েড অ্যাপে
                  <span className="absolute left-0 -bottom-1 h-1 w-full rounded-full bg-[var(--db-y)]" />
                </span>
              </h2>

              <p className="mt-4 max-w-[580px] mx-auto lg:mx-0 text-[15.5px] md:text-[17px] leading-[1.6] text-white/90">
                অর্ডার তৈরি, ট্র্যাকিং, ওয়ালেট, নোটিফিকেশন — সব কিছুই আপনার হাতের মুঠোয়! আমাদের Android অ্যাপ ও মোবাইল ওয়েব ড্যাশবোর্ডে আরও দ্রুত ব্যবসা পরিচালনা করুন।
              </p>

              {/* 4 Translucent Feature Chips */}
              <div className="mt-5 flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
                {[
                  { icon: CheckCircle2, label: 'সম্পূর্ণ ফ্রি' },
                  { icon: Zap, label: 'দ্রুত ও হালকা' },
                  { icon: Bell, label: 'ইনস্ট্যান্ট নোটিফিকেশন' },
                  { icon: Lock, label: 'নিরাপদ' },
                ].map((chip) => {
                  const Icon = chip.icon;
                  return (
                    <span
                      key={chip.label}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-white/18 px-3.5 py-2 text-[13.5px] font-semibold text-white border border-white/20"
                    >
                      <Icon className="h-4 w-4 text-[var(--db-y)]" />
                      <span>{chip.label}</span>
                    </span>
                  );
                })}
              </div>

              {/* White CTA Card + Helper Note */}
              <div className="mt-7 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Link
                  href="/reseller/register"
                  className="inline-flex items-center gap-3.5 rounded-[16px] bg-white px-5 py-3.5 text-left shadow-lg transition-transform hover:-translate-y-0.5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--db-o)] text-white">
                    <Play className="h-5 w-5 fill-white ml-0.5" />
                  </span>
                  <div className="leading-tight">
                    <span className="block text-[16px] font-bold text-[var(--db-ink)]">
                      শীঘ্রই Google Play-তে আসছে
                    </span>
                    <span className="block text-[12.5px] text-[var(--db-mut)]">
                      {brandName} Android অ্যাপ
                    </span>
                  </div>
                </Link>
                <p className="max-w-[240px] text-[13px] leading-snug text-white/90 text-center sm:text-left">
                  ততদিন ওয়েবসাইট ব্যবহার করুন — ব্রাউজার থেকেই সব কাজ করা যাবে।
                </p>
              </div>
            </div>

            {/* Right Phone Mockup */}
            <div className="relative mx-auto w-[230px] sm:w-[250px]">
              {/* Floating badges */}
              <span className="absolute -left-5 top-10 z-20 flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-xl shadow-lg">
                📦
              </span>
              <span className="absolute -right-5 top-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-xl shadow-lg">
                🚚
              </span>
              <span className="absolute -left-3 bottom-8 z-20 flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-xl shadow-lg">
                💰
              </span>

              {/* Smartphone Frame */}
              <div className="rounded-[34px] border-[7px] border-[#0f1b3d] bg-[#fff7ec] p-3.5 shadow-[0_24px_50px_rgba(0,0,0,0.28)]">
                <div className="mx-auto mb-3 h-1.5 w-14 rounded-full bg-[#0f1b3d]/20" />
                <div
                  className="rounded-2xl p-3 text-white mb-3"
                  style={{ background: 'var(--db-cta-grad)' }}
                >
                  <p className="text-[10px] opacity-85">মোট প্রফিট ব্যালেন্স</p>
                  <p className="text-[20px] font-bold leading-tight">৳ ২৪,৮৫০</p>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { icon: '📦', label: 'প্রোডাক্টস' },
                    { icon: '🛒', label: 'নতুন অর্ডার' },
                    { icon: '🚚', label: 'ট্র্যাকিং' },
                    { icon: '💰', label: 'ওয়ালেট' },
                  ].map((tile) => (
                    <div
                      key={tile.label}
                      className="flex flex-col items-center justify-center rounded-xl bg-white p-3 text-center shadow-xs"
                    >
                      <span className="text-xl">{tile.icon}</span>
                      <span className="mt-1 text-[11px] font-bold text-[var(--db-ink)]">
                        {tile.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
