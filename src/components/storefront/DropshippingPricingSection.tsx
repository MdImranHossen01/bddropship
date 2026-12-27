import Link from 'next/link';
import { Sparkles } from 'lucide-react';

interface PricingPlan {
  id: '1-month' | '6-months' | '1-year';
  title: string;
  subtitle: string;
  price: string;
  badge?: string;
  mostPopular?: boolean;
  ctaText: string;
  features: Array<{ bold: string; text: string }>;
}

const PRICING_PLANS: PricingPlan[] = [
  {
    id: '1-month',
    title: 'মাসিক প্ল্যান',
    subtitle: '১ মাস মেয়াদ • নিয়মিত প্ল্যান',
    price: '৳১,৫০০',
    ctaText: 'প্যাকেজ নিন',
    features: [
      { bold: '১,০০০', text: 'প্রোডাক্ট আপলোড লিমিট' },
      { bold: '৩০০', text: 'অটো মাদার ক্যাটালগ প্রোডাক্ট' },
      { bold: '৫০০', text: 'মাসিক অর্ডার ম্যানেজমেন্ট' },
      { bold: 'ফ্রি', text: 'নিজস্ব সাবডোমেইন ও কাস্টম ডোমেইন' },
      { bold: 'ফ্রি', text: 'FB CAPI, Pixel & GA4 ট্র্যাকিং' },
      { bold: '৩টি', text: 'কুরিয়ার API (Steadfast, Pathao, RedX)' },
      { bold: 'ফ্রি', text: 'Fraud Guard ও Incomplete Order রিকভারি' },
      { bold: 'সম্পূর্ণ', text: 'Next.js স্টোর ও অ্যাডমিন প্যানেল' },
    ],
  },
  {
    id: '1-year',
    title: 'বাৎসরিক প্ল্যান',
    subtitle: '১ বছর মেয়াদ • মাসে মাত্র ৳৬৬৭',
    price: '৳৮,০০০',
    badge: '৫৬% ছাড় • সবচেয়ে জনপ্রিয়',
    mostPopular: true,
    ctaText: 'প্যাকেজ নিন',
    features: [
      { bold: '৫৬% ছাড়', text: '(৳১০,০০০ সরাসরি সাশ্রয়)' },
      { bold: '১,০০০', text: 'প্রোডাক্ট আপলোড লিমিট' },
      { bold: '৩০০', text: 'অটো মাদার ক্যাটালগ প্রোডাক্ট' },
      { bold: '৫০০', text: 'মাসিক অর্ডার ম্যানেজমেন্ট' },
      { bold: 'ফ্রি', text: 'নিজস্ব সাবডোমেইন ও কাস্টম ডোমেইন' },
      { bold: 'ফ্রি', text: 'FB CAPI, Pixel, TikTok & GA4' },
      { bold: '১টি লোগো', text: '+ ৩টি কভার ফটো ডিজাইন ফ্রি' },
      { bold: 'আনলিমিটেড', text: 'ল্যান্ডিং পেজ বিল্ডার ও ব্যান্ডউইথ' },
    ],
  },
  {
    id: '6-months',
    title: 'ষাণ্মাসিক প্ল্যান',
    subtitle: '৬ মাস মেয়াদ • মাসে মাত্র ৳৮৩৩',
    price: '৳৫,০০০',
    badge: '৪৪% ছাড়',
    ctaText: 'প্যাকেজ নিন',
    features: [
      { bold: '৪৪% ছাড়', text: '(৳৪,০০০ সরাসরি সাশ্রয়)' },
      { bold: '১,০০০', text: 'প্রোডাক্ট আপলোড লিমিট' },
      { bold: '৩০০', text: 'অটো মাদার ক্যাটালগ প্রোডাক্ট' },
      { bold: '৫০০', text: 'মাসিক অর্ডার ম্যানেজমেন্ট' },
      { bold: 'ফ্রি', text: 'নিজস্ব সাবডোমেইন ও কাস্টম ডোমেইন' },
      { bold: 'ফ্রি', text: 'FB CAPI, Pixel & GA4 ট্র্যাকিং' },
      { bold: 'বিকাশ/নগদ', text: 'ও রকেট পেমেন্ট গেটওয়ে' },
      { bold: 'ভিডিও', text: 'টিউটোরিয়াল ও ডেডিকেটেড সাপোর্ট' },
    ],
  },
];

export function DropshippingPricingSection() {
  return (
    <section id="packages" className="py-16 md:py-24">
      <div className="container mx-auto max-w-5xl px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16 space-y-2.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold">
            <Sparkles className="h-3.5 w-3.5" />
            রিসেলার ও ড্রপশিপিং প্যাকেজ
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground">
            আপনার জন্য সঠিক প্যাকেজ বেছে নিন
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            কোনো হিডেন চার্জ নেই — পছন্দের প্যাকেজ সিলেক্ট করে রেজিস্ট্রেশন ও পেমেন্ট সম্পন্ন করলেই আপনার রিসেলার স্টোর চালু হয়ে যাবে।
          </p>
        </div>

        {/* Classic CSS3 Pricing Table Layout — Faithful to User's Reference CSS */}
        <div className="grid grid-cols-1 md:grid-cols-3 items-stretch md:items-start gap-8 md:gap-0 max-w-4xl mx-auto text-center">
          {PRICING_PLANS.map((plan, index) => {
            const isPopular = Boolean(plan.mostPopular);
            const isFirst = index === 0;
            const isLast = index === PRICING_PLANS.length - 1;

            return (
              <div
                key={plan.id}
                className={`relative bg-card text-card-foreground flex flex-col ${
                  isPopular
                    ? 'z-10 md:-top-[13px] border-[3px] border-border rounded-[5px] px-5 py-[30px] shadow-[20px_0_10px_-10px_rgba(0,0,0,0.18),-20px_0_10px_-10px_rgba(0,0,0,0.18)]'
                    : `border border-border p-5 rounded-[5px] ${
                        isFirst ? 'md:rounded-r-none md:border-r-0' : ''
                      } ${isLast ? 'md:rounded-l-none md:border-l-0' : ''}`
                }`}
              >
                {/* Header + Signature 100px Circular Price Badge */}
                <div
                  className={`border-b border-border/60 ${
                    isPopular
                      ? '-mx-5 -mt-[30px] mb-[50px] px-5 pt-[30px] pb-5 rounded-t-[5px] bg-gradient-to-b from-muted/60 to-muted'
                      : `-mx-5 -mt-5 mb-[50px] p-5 bg-gradient-to-b from-card to-muted/70 ${
                          isFirst ? 'rounded-t-[5px] md:rounded-tr-none' : ''
                        } ${isLast ? 'rounded-t-[5px] md:rounded-tl-none' : ''}`
                  }`}
                >
                  <h3 className="text-xl font-bold text-foreground">
                    {plan.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    {plan.subtitle}
                  </p>

                  {/* 100x100 Circular Overlapping Price Badge with Inset Shadow */}
                  <span className="flex items-center justify-center mx-auto mt-[10px] -mb-[65px] h-[100px] w-[100px] rounded-full bg-card border-[5px] border-card text-xl font-extrabold text-foreground/80 shadow-[inset_0_5px_20px_rgba(0,0,0,0.14),inset_0_3px_0_rgba(0,0,0,0.22)]">
                    {plan.price}
                  </span>
                </div>

                {/* Tactile Sign-up CTA Button — Direct Redirect to /reseller/register with Pre-Selected Plan */}
                <div className="mt-5 mb-2">
                  <Link
                    href={`/reseller/register?plan=${plan.id}`}
                    className="relative inline-block px-5 py-2 rounded-[3px] bg-primary text-primary-foreground font-bold text-sm tracking-wide shadow-[0_1px_0_rgba(255,255,255,0.45),0_2px_0_rgba(0,0,0,0.55)] hover:opacity-90 active:top-[2px] active:shadow-[inset_0_0_3px_rgba(0,0,0,0.6)] transition-all"
                  >
                    {plan.ctaText}
                  </Link>
                </div>

                {/* Centered Divided Feature List */}
                <ul className="mt-5 text-xs sm:text-[13px] text-muted-foreground text-center">
                  {plan.features.map((feat) => (
                    <li
                      key={`${feat.bold}-${feat.text}`}
                      className="border-t border-border py-2.5 px-1"
                    >
                      <strong className="text-foreground font-bold">{feat.bold}</strong>{' '}
                      {feat.text}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
