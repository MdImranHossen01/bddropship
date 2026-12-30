'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin, ChevronRight, Landmark } from 'lucide-react';
import { Logo } from '@/components/ui/logo';
import { useSettings } from '@/components/SettingsProvider';

interface DropbazarFooterProps {
  brandName?: string;
}

export function DropbazarFooter({ brandName: propBrand }: DropbazarFooterProps) {
  const settings = useSettings();
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const rect = el.getBoundingClientRect();
    if (rect.top <= (window.innerHeight || 800) * 0.95) return;

    el.classList.add('db-pending');
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          el.classList.remove('db-pending');
          observer.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      el.classList.remove('db-pending');
    };
  }, []);
  const brandName = propBrand || settings?.brandName || process.env.NEXT_PUBLIC_STORE_NAME || 'BD Dropship';
  const phone = settings?.contact?.phone || process.env.NEXT_PUBLIC_SUPPORT_PHONE || '01919011101';
  const email = settings?.contact?.email || process.env.NEXT_PUBLIC_SUPPORT_EMAIL || 'support@bddropship.com';
  const address = settings?.contact?.address || 'Mirpur, Dhaka, Bangladesh';
  const facebookUrl = settings?.socialLinks?.facebook || 'https://facebook.com';

  const legalLinks = [
    { label: 'শর্তাবলি ও নিয়মাবলি', href: '/terms' },
    { label: 'রিটার্ন ও রিফান্ড নীতি', href: '/terms' },
    { label: 'গোপনীয়তা নীতি', href: '/privacy' },
    { label: 'সাধারণ প্রশ্নাবলি (FAQ)', href: '/faq' },
    { label: 'অর্ডার ট্র্যাকিং', href: '/track-order' },
    { label: 'রিসেলার প্রোগ্রাম', href: '/reseller-program' },
  ];

  const quickLinks = [
    { label: 'আমাদের সম্পর্কে', href: '/#about' },
    { label: 'আমাদের সার্ভিস', href: '/#services' },
    { label: 'প্রোডাক্টস', href: '/shop' },
    { label: 'কম্বো অফার', href: '/combo-offer' },
    { label: 'ব্লগ', href: '/blog' },
    { label: 'যোগাযোগ করুন', href: '/contact' },
  ];

  const paymentMethods = ['বিকাশ', 'নগদ', 'রকেট', 'ব্যাংক', 'ভিসা'];

  return (
    <footer
      id="contact"
      className="dropbazar-shell w-full pt-12 pb-8 md:pt-[70px] md:pb-10 px-4 md:px-5"
      style={{ background: 'var(--db-footer-grad)' }}
    >
      <div
        ref={cardRef}
        data-fade-up=""
        className="mx-auto max-w-[1240px] rounded-[28px] bg-[#fffdf9] px-[22px] py-8 md:px-12 md:pt-12 md:pb-7 shadow-[0_12px_36px_rgba(0,0,0,0.08)]"
      >
        {/* Top 4-Column Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-[1.25fr_0.9fr_0.9fr_1fr] lg:gap-10">
          {/* Col 1: Brand & Contact Info */}
          <div className="space-y-4">
            <div className="space-y-1.5">
              <Logo
                href="/"
                className="inline-flex items-center gap-2.5"
                imageClassName="!size-9 md:!size-10 shrink-0"
                textClassName="!font-sans !normal-case !text-[21px] md:!text-[23px] !font-extrabold !tracking-tight text-[var(--db-ink)]"
              >
                <span>{brandName}</span>
              </Logo>
              <p className="text-[14px] text-[var(--db-mut)]">
                Reseller Platform in Bangladesh
              </p>
            </div>

            <div className="space-y-3.5 pt-1">
              <a href={`tel:${phone.replace(/[^0-9+]/g, '')}`} className="flex items-center gap-3.5 group">
                <span className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full bg-[var(--db-o)] text-white shadow-sm group-hover:scale-105 transition-transform">
                  <Phone className="h-[18px] w-[18px]" />
                </span>
                <div className="leading-tight">
                  <span className="block text-[12px] text-[var(--db-mut)]">কল</span>
                  <span className="text-[15px] font-semibold text-[var(--db-ink)] group-hover:text-[var(--db-o)] transition-colors">
                    {phone}
                  </span>
                </div>
              </a>

              <a href={`mailto:${email}`} className="flex items-center gap-3.5 group">
                <span className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full bg-[var(--db-o)] text-white shadow-sm group-hover:scale-105 transition-transform">
                  <Mail className="h-[18px] w-[18px]" />
                </span>
                <div className="leading-tight min-w-0">
                  <span className="block text-[12px] text-[var(--db-mut)]">ইমেইল</span>
                  <span className="block truncate text-[15px] font-semibold text-[var(--db-ink)] group-hover:text-[var(--db-o)] transition-colors">
                    {email}
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-3.5">
                <span className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full bg-[var(--db-o)] text-white shadow-sm">
                  <MapPin className="h-[18px] w-[18px]" />
                </span>
                <div className="leading-tight">
                  <span className="block text-[12px] text-[var(--db-mut)]">ঠিকানা</span>
                  <span className="text-[15px] font-semibold text-[var(--db-ink)]">{address}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Col 2: Legal Links */}
          <div>
            <h4 className="text-[19px] font-bold text-[var(--db-ink)]">আইনি তথ্য</h4>
            <div className="mt-1.5 mb-4 h-[3px] w-[48px] rounded-full bg-[var(--db-o)]" />
            <ul className="space-y-2.5">
              {legalLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[var(--db-ink)] hover:text-[var(--db-o)] transition-colors"
                  >
                    <ChevronRight className="h-3.5 w-3.5 text-[var(--db-o)] shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Quick Links */}
          <div>
            <h4 className="text-[19px] font-bold text-[var(--db-ink)]">দ্রুত লিংক</h4>
            <div className="mt-1.5 mb-4 h-[3px] w-[48px] rounded-full bg-[var(--db-o)]" />
            <ul className="space-y-2.5">
              {quickLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[var(--db-ink)] hover:text-[var(--db-o)] transition-colors"
                  >
                    <ChevronRight className="h-3.5 w-3.5 text-[var(--db-o)] shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Social & Payment Methods */}
          <div className="space-y-6">
            <div>
              <h4 className="text-[19px] font-bold text-[var(--db-ink)]">আমাদের সাথে যুক্ত থাকুন</h4>
              <div className="mt-1.5 mb-4 h-[3px] w-[48px] rounded-full bg-[var(--db-o)]" />
              <div className="flex items-center gap-3">
                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1877f2] text-white shadow-md hover:scale-105 transition-transform"
                >
                  <svg className="h-5 w-5 fill-white" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M13.5 21v-8.2h2.76l.41-3.2H13.5V7.55c0-.93.26-1.56 1.59-1.56h1.7V3.13c-.3-.04-1.3-.13-2.48-.13-2.45 0-4.13 1.5-4.13 4.24v2.36H7.4v3.2h2.78V21h3.32Z" />
                  </svg>
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-[19px] font-bold text-[var(--db-ink)]">পেমেন্ট পদ্ধতি</h4>
              <div className="mt-1.5 mb-4 h-[3px] w-[48px] rounded-full bg-[var(--db-o)]" />
              <div className="flex flex-wrap gap-2">
                {paymentMethods.map((method) => (
                  <span
                    key={method}
                    className="inline-flex items-center gap-1 rounded-[10px] border border-[#f0e6d8] bg-white px-3 py-1.5 text-[13px] font-bold text-[var(--db-ink)] shadow-[0_2px_8px_rgba(0,0,0,0.04)]"
                  >
                    {method === 'ব্যাংক' ? <Landmark className="h-3.5 w-3.5 text-[var(--db-ink)]" /> : null}
                    <span
                      className={
                        method === 'বিকাশ'
                          ? 'text-[#e2136e]'
                          : method === 'নগদ'
                            ? 'text-[#f6921e]'
                            : method === 'রকেট'
                              ? 'text-[#8c3494]'
                              : method === 'ভিসা'
                                ? 'text-[#1a1f71]'
                                : 'text-[var(--db-ink)]'
                      }
                    >
                      {method}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-8 pt-5 border-t border-[#f0e6d8] flex flex-col sm:flex-row items-center justify-between gap-2 text-[14px] text-[var(--db-mut)]">
          <p>© {new Date().getFullYear()} {brandName}. All rights reserved.</p>
          <p className="font-medium text-[var(--db-ink)]">
            বাংলাদেশের বিশ্বস্ত ড্রপশিপিং কমিউনিটি <span className="text-[var(--db-o)]">♥</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
