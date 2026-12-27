'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { HeroSmartSearchBar } from '@/components/storefront/HeroSmartSearchBar';

export interface HeroCardItem {
  _id: string;
  name: string;
  slug: string;
  image: string;
  href?: string;
}

interface CardSlotConfig {
  rot: number;
  depth: number;
  desktopClass: string;
  mobileClass: string;
}

const CARD_SLOTS: CardSlotConfig[] = [
  {
    rot: -9,
    depth: 14,
    desktopClass: 'md:w-[130px] md:h-[180px] md:left-[4%] md:top-[30px] z-[1]',
    mobileClass: 'w-[76px] h-[106px] left-[0%] top-[24px] z-[1]',
  },
  {
    rot: -5,
    depth: 10,
    desktopClass: 'md:w-[160px] md:h-[220px] md:left-[12%] md:top-[50px] z-[2]',
    mobileClass: 'w-[86px] h-[122px] left-[10%] top-[36px] z-[2]',
  },
  {
    rot: -2,
    depth: 8,
    desktopClass: 'md:w-[200px] md:h-[270px] md:left-[22%] md:top-[20px] z-[4]',
    mobileClass: 'w-[104px] h-[142px] left-[22%] top-[16px] z-[4]',
  },
  {
    rot: 3,
    depth: 12,
    desktopClass: 'md:w-[150px] md:h-[200px] md:left-[36%] md:top-[70px] z-[3]',
    mobileClass: 'w-[86px] h-[116px] left-[36%] top-[48px] z-[3]',
  },
  {
    rot: 0,
    depth: 6,
    desktopClass: 'md:w-[230px] md:h-[310px] md:left-[44%] md:top-[0px] z-[5]',
    mobileClass: 'w-[122px] h-[168px] left-[45%] top-[0px] z-[5]',
  },
  {
    rot: 4,
    depth: 11,
    desktopClass: 'md:w-[160px] md:h-[215px] md:left-[59%] md:top-[55px] z-[3]',
    mobileClass: 'w-[90px] h-[124px] left-[61%] top-[38px] z-[3]',
  },
  {
    rot: 7,
    depth: 9,
    desktopClass: 'md:w-[175px] md:h-[240px] md:left-[70%] md:top-[30px] z-[4]',
    mobileClass: 'w-[96px] h-[134px] left-[73%] top-[20px] z-[4]',
  },
  {
    rot: -4,
    depth: 13,
    desktopClass: 'md:w-[130px] md:h-[175px] md:left-[84%] md:top-[50px] z-[2]',
    mobileClass: 'w-[76px] h-[106px] left-[86%] top-[34px] z-[2]',
  },
];

const BIG_WORD = 'bddropship';

const HERO_TITLES: Array<{ prefix: string; highlight: string }> = [
  { prefix: 'Zero', highlight: 'Inventory' },
  { prefix: 'Your Own', highlight: 'Brand' },
  { prefix: 'Zero', highlight: 'Stock Risk' },
  { prefix: 'Auto', highlight: 'Fulfillment' },
  { prefix: 'Scale', highlight: 'Faster' },
];

function AnimatedCounter({ value }: { value: string }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLSpanElement>(null);
  const target = parseInt(value.replace(/[^0-9]/g, ''), 10);
  const suffix = value.replace(/[0-9]/g, '');

  useEffect(() => {
    let observer: IntersectionObserver;
    let animationFrameId: number;

    const startAnimation = () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      const duration = 1500;
      const startTime = performance.now();

      const updateCount = (now: number) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const easeProgress = progress * (2 - progress);
        setCount(Math.floor(easeProgress * target));

        if (progress < 1) {
          animationFrameId = requestAnimationFrame(updateCount);
        } else {
          setCount(target);
        }
      };

      animationFrameId = requestAnimationFrame(updateCount);
    };

    if (elementRef.current) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            startAnimation();
          } else {
            setCount(0);
            if (animationFrameId) cancelAnimationFrame(animationFrameId);
          }
        },
        { threshold: 0.1 }
      );
      observer.observe(elementRef.current);
    }

    return () => {
      if (observer) observer.disconnect();
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [target]);

  return (
    <span ref={elementRef}>
      {count}
      {suffix}
    </span>
  );
}

export function DropshippingKineticHero({
  items,
  brandName = 'BD DROPSHIP',
  totalProductCount = 200,
}: {
  items: HeroCardItem[];
  brandName?: string;
  totalProductCount?: number;
}) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [navScrolled, setNavScrolled] = useState(false);
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % HERO_TITLES.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  const cards: HeroCardItem[] = CARD_SLOTS.map((_, idx) => {
    if (items.length > 0) {
      return items[idx % items.length];
    }
    return {
      _id: `placeholder-${idx}`,
      name: 'Category',
      slug: '',
      image: '/assets/images/sectionbanner/reseller-section.webp',
    };
  });

  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger);

    let rafId = 0;
    const cleanupFns: Array<() => void> = [];

    const ctx = gsap.context(() => {
      const heroEl = root.querySelector<HTMLElement>('.kinetic-hero');
      const heroCards = Array.from(root.querySelectorAll<HTMLElement>('.kinetic-card'));
      const bigWrap = root.querySelector<HTMLElement>('.big-results-wrap');

      // 1. INITIAL STATES + APPLY DATA-ROT
      gsap.set('.kinetic-nav', { opacity: 0, y: -20 });
      gsap.set('.big-results .letter', { y: 80, opacity: 0 });
      gsap.set('.kinetic-subline', { opacity: 0, y: 20 });
      gsap.set('.t-card', { opacity: 0 });

      heroCards.forEach((card) => {
        const rot = parseFloat(card.dataset.rot || '0') || 0;
        card.dataset.restRot = String(rot);
        gsap.set(card, { y: -800, rotation: rot + 25, opacity: 0, scale: 0.7 });
      });

      // 2. INTRO TIMELINE (Exact GSAP timing from reference)
      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
      intro
        .to('.kinetic-nav', { opacity: 1, y: 0, duration: 0.8 }, 0.1)
        .to(
          '.big-results .letter',
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.05, ease: 'back.out(1.6)' },
          0.55
        )
        .to(
          '.kinetic-card',
          {
            y: 0,
            opacity: 1,
            scale: 1,
            rotation: (_i, el) => parseFloat((el as HTMLElement).dataset.restRot || '0') || 0,
            duration: 1.1,
            stagger: { each: 0.08, from: 'center' },
            ease: 'back.out(1.4)',
          },
          0.8
        )
        .to('.kinetic-subline', { opacity: 1, y: 0, duration: 0.8 }, 1.6);

      // 3. CONTINUOUS FLOAT ON HERO CARDS
      heroCards.forEach((card, i) => {
        const rot = parseFloat(card.dataset.restRot || '0') || 0;
        gsap.to(card, {
          y: `+=${8 + (i % 3) * 5}`,
          rotation: rot + (i % 2 === 0 ? 1.5 : -1.5),
          duration: 3 + (i % 4) * 0.5,
          delay: 1.8 + i * 0.1,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
        });
      });

      // 4. MOUSE PARALLAX ON HERO CARDS
      let mx = 0;
      let my = 0;
      let tx = 0;
      let ty = 0;
      if (heroEl) {
        const onMove = (e: MouseEvent) => {
          const r = heroEl.getBoundingClientRect();
          mx = ((e.clientX - r.left) / r.width - 0.5) * 2;
          my = ((e.clientY - r.top) / r.height - 0.5) * 2;
        };
        const onLeave = () => {
          mx = 0;
          my = 0;
        };
        heroEl.addEventListener('mousemove', onMove);
        heroEl.addEventListener('mouseleave', onLeave);
        cleanupFns.push(() => {
          heroEl.removeEventListener('mousemove', onMove);
          heroEl.removeEventListener('mouseleave', onLeave);
        });

        const parallax = () => {
          tx += (mx - tx) * 0.05;
          ty += (my - ty) * 0.05;
          heroCards.forEach((card) => {
            const d = parseFloat(card.dataset.depth || '8') || 8;
            card.style.translate = `${tx * d}px ${ty * d * 0.5}px`;
          });
          rafId = requestAnimationFrame(parallax);
        };
        rafId = requestAnimationFrame(parallax);
      }

      // 5. CARD HOVER 3D LIFT (Exact elastic.out from reference)
      heroCards.forEach((card) => {
        const baseZ = card.style.zIndex || '';
        const onMove = (e: MouseEvent) => {
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          gsap.to(card, {
            rotateX: -py * 16,
            rotateY: px * 16,
            scale: 1.12,
            zIndex: 20,
            duration: 0.4,
            ease: 'power2.out',
            transformPerspective: 700,
            overwrite: 'auto',
          });
        };
        const onLeave = () => {
          gsap.to(card, {
            rotateX: 0,
            rotateY: 0,
            scale: 1,
            zIndex: baseZ,
            duration: 0.8,
            ease: 'elastic.out(1, 0.6)',
            overwrite: 'auto',
          });
        };
        card.addEventListener('mousemove', onMove);
        card.addEventListener('mouseleave', onLeave);
        cleanupFns.push(() => {
          card.removeEventListener('mousemove', onMove);
          card.removeEventListener('mouseleave', onLeave);
        });
      });

      // 6. SCROLL: CARDS FAN OUT, "big results" SCALES UP
      if (heroEl) {
        ScrollTrigger.create({
          trigger: heroEl,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
          onUpdate: (self) => {
            const p = self.progress;
            gsap.set('.big-results', { scale: 1 + 0.15 * p, opacity: 1 - 0.4 * p });
            gsap.set('.small-team', { y: -60 * p, opacity: 1 - p * 1.5 });
            const moves = [
              { x: -260, y: -40, rot: -25 },
              { x: -200, y: 20, rot: -18 },
              { x: -120, y: 80, rot: -10 },
              { x: -40, y: 120, rot: -4 },
              { x: 40, y: 120, rot: 4 },
              { x: 120, y: 80, rot: 12 },
              { x: 200, y: 20, rot: 22 },
              { x: 260, y: -40, rot: 28 },
            ];
            heroCards.forEach((card, i) => {
              const m = moves[i];
              if (!m) return;
              const rest = parseFloat(card.dataset.restRot || '0') || 0;
              gsap.set(card, {
                x: m.x * p,
                y: m.y * p,
                rotation: rest + m.rot * p,
              });
            });
          },
        });
      }

      // 7. CATEGORY GRID REVEAL ON SCROLL (Exact GSAP from reference!)
      gsap.from('.team-head h2, .team-head p', {
        opacity: 0,
        y: 30,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.team-head', start: 'top 80%' },
      });

      gsap.to('.t-card', {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.team-grid', start: 'top 80%' },
      });

      gsap.from('.t-card', {
        y: 80,
        scale: 0.9,
        rotation: (i: number) => (i % 2 === 0 ? -3 : 3),
        duration: 1,
        stagger: 0.08,
        ease: 'back.out(1.3)',
        scrollTrigger: { trigger: '.team-grid', start: 'top 80%' },
      });

      // 8. BIG RESULTS LETTER RISE ON HOVER
      if (bigWrap) {
        const onEnter = () => {
          gsap.to('.big-results .letter', {
            y: -8,
            duration: 0.5,
            stagger: 0.03,
            ease: 'back.out(1.6)',
          });
        };
        const onLeave = () => {
          gsap.to('.big-results .letter', {
            y: 0,
            duration: 0.6,
            stagger: 0.03,
            ease: 'elastic.out(1, 0.6)',
          });
        };
        bigWrap.addEventListener('mouseenter', onEnter);
        bigWrap.addEventListener('mouseleave', onLeave);
        cleanupFns.push(() => {
          bigWrap.removeEventListener('mouseenter', onEnter);
          bigWrap.removeEventListener('mouseleave', onLeave);
        });
      }
    }, root);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      cleanupFns.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  return (
    <div ref={rootRef} className="w-full overflow-x-clip">
      {/* ============ NAV (.nav) ============ */}
      <nav
        className={`kinetic-nav fixed top-0 left-0 right-0 z-50 px-5 sm:px-10 md:px-12 py-4 md:py-6 flex items-center justify-between transition-colors duration-300 ${
          navScrolled
            ? 'bg-background/85 backdrop-blur-md border-b border-border/60 shadow-xs !py-3.5'
            : 'bg-transparent'
        }`}
      >
        <Link
          href="/"
          className="group flex items-center gap-2.5 font-extrabold tracking-tight text-base sm:text-lg text-foreground"
        >
          <span className="relative flex h-5 w-5 shrink-0 items-center justify-center">
            <span className="absolute inline-flex h-full w-full rounded-full bg-primary/45 animate-[ping_2.4s_cubic-bezier(0,0,0.2,1)_infinite]" />
            <span className="relative inline-flex h-5 w-5 rounded-full bg-gradient-to-tr from-primary via-primary/85 to-primary/40 shadow-[0_4px_12px_-2px_var(--primary)] animate-[spin_5s_linear_infinite] transition-transform duration-300 group-hover:scale-110">
              <span className="absolute top-0.5 left-1 h-1.5 w-1.5 rounded-full bg-primary-foreground/75 blur-[0.5px]" />
            </span>
          </span>
          <span className="uppercase">{brandName}</span>
        </Link>

        <ul className="hidden md:flex items-center gap-7 text-sm font-medium text-muted-foreground">
          {[
            { label: 'Products', href: '/shop' },
            { label: 'Categories', href: '#categories-grid' },
            { label: 'How It Works', href: '#order-flow' },
            { label: 'Packages', href: '#packages' },
            { label: 'FAQ', href: '#faq' },
            { label: 'Contact', href: '/contact' },
          ].map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className="relative py-1 hover:text-foreground transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-foreground after:rounded-full after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="hidden sm:inline-block text-xs sm:text-sm font-semibold text-foreground/80 hover:text-foreground transition-colors"
          >
            Login
          </Link>
          <a
            href="#packages"
            className="inline-flex items-center gap-2 bg-foreground text-background px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-[13px] font-bold shadow-[0_12px_20px_-8px_rgba(0,0,0,0.4)] hover:-translate-y-0.5 transition-transform"
          >
            <span>Become a Reseller</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </nav>

      {/* ============ SECTION 1: HERO (.hero) ============ */}
      <section className="kinetic-hero relative min-h-[82vh] md:min-h-[92vh] pt-24 md:pt-28 pb-6 md:pb-8 px-4 flex flex-col items-center justify-center z-[5]">
        <h1 className="small-team relative z-[4] text-center font-extrabold tracking-tight text-foreground leading-[1.12] text-[clamp(34px,6.2vw,88px)] min-h-[1.2em] flex items-center justify-center overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.span
              key={`${HERO_TITLES[titleIndex].prefix}-${HERO_TITLES[titleIndex].highlight}`}
              initial={{ y: '85%', opacity: 0, filter: 'blur(6px)' }}
              animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
              exit={{ y: '-85%', opacity: 0, filter: 'blur(6px)' }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block"
            >
              {HERO_TITLES[titleIndex].prefix}{' '}
              <span className="text-primary">{HERO_TITLES[titleIndex].highlight}</span>
            </motion.span>
          </AnimatePresence>
        </h1>

        <div className="big-results-wrap relative w-full -mt-2 md:-mt-5 flex justify-center z-[1] select-none">
          <div className="big-results italic font-black tracking-[-0.045em] leading-[0.86] text-foreground/15 whitespace-nowrap text-[clamp(48px,14.5vw,220px)]">
            {BIG_WORD.split('').map((ch, ci) => (
              <span key={`${ch}-${ci}`} className="letter inline-block origin-bottom">
                {ch === ' ' ? '\u00A0' : ch}
              </span>
            ))}
          </div>
        </div>

        {/* Smart Search Bar (Product Auto-Suggestions + Voice Search) */}
        <div className="relative z-[35] w-full px-2 mt-4 md:mt-6">
          <HeroSmartSearchBar />
        </div>

        {/* Floating Tilted Main Category Cards Row (positioned cleanly below big results + search bar) */}
        <div className="relative w-full max-w-[1360px] mx-auto h-[210px] md:h-[325px] mt-8 md:mt-10 z-[3] pointer-events-none">
          {cards.map((card, idx) => {
            const slot = CARD_SLOTS[idx];
            return (
              <Link
                key={`${card._id}-${idx}`}
                href={card.href || `/shop?category=${encodeURIComponent(card.slug || card.name)}`}
                data-rot={slot.rot}
                data-depth={slot.depth}
                className={`kinetic-card group pointer-events-auto absolute block rounded-[16px] md:rounded-[18px] overflow-hidden bg-gradient-to-b from-primary via-primary/80 to-card shadow-[0_26px_45px_-16px_rgba(0,0,0,0.42),0_12px_22px_-8px_rgba(0,0,0,0.24)] hover:shadow-[0_38px_64px_-18px_rgba(0,0,0,0.52)] cursor-pointer will-change-transform ${slot.mobileClass} ${slot.desktopClass}`}
              >
                <Image
                  src={card.image}
                  alt={card.name}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 130px, 230px"
                  className="object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-black/25 z-[2]" />
                {card.name ? (
                  <div className="pointer-events-none absolute bottom-2 left-2 right-2 z-[3] text-center rounded-lg bg-foreground/75 text-background backdrop-blur-sm px-2 py-1 text-[10px] sm:text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity truncate">
                    {card.name}
                  </div>
                ) : null}
              </Link>
            );
          })}
        </div>

        <div className="kinetic-subline relative z-[4] mt-8 md:mt-10 text-center">
          <a
            href="#packages"
            className="group inline-flex items-center gap-3 bg-foreground text-background pl-6 pr-3.5 py-2.5 rounded-full text-sm font-bold shadow-[0_14px_24px_-8px_rgba(0,0,0,0.38)] hover:-translate-y-0.5 transition-transform"
          >
            <span>প্যাকেজ দেখে শুরু করুন</span>
            <span className="h-7 w-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </a>
          <p className="mt-4 text-xs sm:text-sm text-muted-foreground tracking-wide font-medium">
            ২০০+ রেডি স্টক পণ্য • ৬৪ জেলায় হোম ডেলিভারি • ৩টি অটো কুরিয়ার
          </p>
        </div>
      </section>

      {/* ============ SECTION 2: CATEGORY GRID (.team-section) ============ */}
      <section id="categories-grid" className="team-section pt-6 pb-14 md:pt-8 md:pb-16 px-4 sm:px-8 md:px-10 relative z-[5]">
        <div className="team-head text-center max-w-2xl mx-auto mb-10 md:mb-12 space-y-3">
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold tracking-tight leading-[1.3] text-foreground">
            এক ছাদের নিচে সব{' '}
            <span className="text-primary">জনপ্রিয় ক্যাটাগরি</span> ও{' '}
            <span className="text-primary">ট্রেন্ডিং কালেকশন</span>
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-muted-foreground max-w-xl mx-auto">
            আপনার কাস্টমারের চাহিদা অনুযায়ী পছন্দের ক্যাটাগরি বেছে নিন এবং ১ ক্লিকে নিজের স্টোরে যুক্ত করুন।
          </p>
        </div>

        <div className="team-grid max-w-[1280px] mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
          {cards.map((cat, idx) => (
            <Link
              key={`grid-${cat._id}-${idx}`}
              href={cat.href || `/shop?category=${encodeURIComponent(cat.slug || cat.name)}`}
              className="t-card group relative block aspect-[3/4] rounded-[22px] overflow-hidden bg-gradient-to-b from-primary/80 via-primary/50 to-card shadow-[0_24px_40px_-16px_rgba(0,0,0,0.34),0_10px_22px_-6px_rgba(0,0,0,0.2)] cursor-pointer transition-transform duration-500 hover:-translate-y-2.5 hover:-rotate-1"
            >
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                unoptimized
                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                className="object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-black/30 z-[2]" />

              <div className="t-meta absolute left-3.5 right-3.5 bottom-3.5 z-[3] rounded-[14px] bg-foreground/75 text-background backdrop-blur-md border border-background/15 px-4 py-3 transition-all duration-300 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100">
                <div className="font-bold text-xs sm:text-sm truncate">{cat.name}</div>
                <div className="text-[11px] opacity-75 mt-0.5 flex items-center justify-between">
                  <span>সব পণ্য দেখুন</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ============ SECTION 3: COUNTER SECTION (Exact ssrumaintltdv2 /services CounterSection) ============ */}
      <section className="mt-8 md:mt-14 py-12 bg-primary text-primary-foreground relative z-[5]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: `${Math.max(totalProductCount, 200)}+`, label: 'রেডি স্টক পণ্য' },
              { value: '64', label: 'জেলায় হোম ডেলিভারি' },
              { value: '200+', label: 'সক্রিয় রিসেলার' },
              { value: '100%', label: 'অটোমেটেড প্রফিট ও ট্র্যাকিং' },
            ].map((s, i) => (
              <div key={i} className="p-4 space-y-1">
                <p className="text-4xl md:text-5xl font-black">
                  <AnimatedCounter value={s.value} />
                </p>
                <p className="text-sm font-medium text-primary-foreground/90">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
