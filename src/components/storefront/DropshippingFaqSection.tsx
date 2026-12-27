'use client';

import { useState, useRef } from 'react';
import {
  Rocket,
  Package,
  Truck,
  Wallet,
  Store,
  ChevronDown,
  Phone,
  MessageCircle,
  type LucideIcon,
} from 'lucide-react';
import { getWhatsAppLink } from '@/lib/utils';

export interface DropshippingFaqItem {
  q: string;
  a: string;
}

export interface DropshippingFaqTab {
  id: string;
  label: string;
  icon: LucideIcon;
  items: DropshippingFaqItem[];
}

export const DROPSHIPPING_FAQ_TABS: DropshippingFaqTab[] = [
  {
    id: 'getting-started',
    label: 'শুরু করা',
    icon: Rocket,
    items: [
      {
        q: 'ড্রপশিপিং কী এবং এটি কীভাবে কাজ করে?',
        a: 'ড্রপশিপিং হলো এমন একটি আধুনিক অনলাইন ব্যবসা যেখানে আপনাকে নিজের টাকায় পণ্য কিনে স্টক করতে হয় না। আপনি শুধু অর্ডার আনবেন — আর পণ্য স্টক রাখা, প্যাকিং করা এবং কাস্টমারের ঠিকানায় কুরিয়ার ডেলিভারি করার সম্পূর্ণ দায়িত্ব আমাদের প্ল্যাটফর্ম সামলাবে।',
      },
      {
        q: 'ড্রপশিপিং শুরু করতে কি বড় পুঁজি বা পণ্য স্টক করতে হয়?',
        a: 'না, পণ্য কেনার জন্য কোনো বড় পুঁজি বা স্টক লাগে না। শুধুমাত্র আমাদের যেকোনো একটি সাশ্রয়ী রিসেলার প্যাকেজ (মাসিক ৳১,৫০০, ষাণ্মাসিক ৳৫,০০০ অথবা বাৎসরিক ৳৮,০০০) নিয়ে রেজিস্ট্রেশন করলেই আপনার নিজস্ব ব্র্যান্ডেড স্টোর ও ড্যাশবোর্ড চালু হয়ে যাবে।',
      },
      {
        q: 'অ্যাকাউন্ট খুলতে কী কী তথ্য প্রয়োজন?',
        a: 'শুধুমাত্র আপনার নাম, সচল মোবাইল নম্বর, ইমেইল এবং আপনার শপের পছন্দের নাম দিয়ে মাত্র ১ মিনিটেই রিসেলার অ্যাকাউন্টের জন্য রেজিস্ট্রেশন করতে পারবেন।',
      },
      {
        q: 'আগের কোনো অভিজ্ঞতা না থাকলে কি আমি শুরু করতে পারব?',
        a: 'অবশ্যই পারবেন! আমাদের স্টেপ-বাই-স্টেপ গাইডলাইন ও ডেডিকেটেড বাংলা সাপোর্ট টিম রয়েছে, যাতে একদম নতুনরাও খুব সহজে অর্ডার আনা ও শপ পরিচালনা শিখে নিতে পারেন।',
      },
      {
        q: 'শুধুমাত্র মোবাইল ফোন দিয়েই কি পুরো ব্যবসা চালানো যাবে?',
        a: 'হ্যাঁ, আমাদের সম্পূর্ণ রিসেলার ড্যাশবোর্ড ও অনলাইন স্টোরফ্রন্ট ১০০% মোবাইল-ফ্রেন্ডলি এবং PWA অ্যাপ হিসেবে আপনার স্মার্টফোন থেকেই সব কাজ পরিচালনা করতে পারবেন।',
      },
    ],
  },
  {
    id: 'products-pricing',
    label: 'পণ্য ও দাম',
    icon: Package,
    items: [
      {
        q: 'পণ্যের বিক্রয়মূল্য ও লাভ কি আমি নিজে ঠিক করতে পারব?',
        a: 'হ্যাঁ! মাদার ক্যাটালগের প্রতিটি পণ্যের হোলসেল দামের উপর আপনি নিজের ইচ্ছামতো প্রফিট মার্জিন যোগ করে বিক্রয়মূল্য নির্ধারণ করতে পারবেন।',
      },
      {
        q: 'ক্যাটালগ থেকে পণ্য নিজের শপে কীভাবে যুক্ত করব?',
        a: 'আপনার রিসেলার ড্যাশবোর্ডের মাদার ক্যাটালগ থেকে পছন্দের পণ্য বাছাই করে মাত্র ১ ক্লিকেই ছবি, ভ্যারিয়েন্ট ও বিবরণসহ নিজের শপে ইম্পোর্ট করতে পারবেন।',
      },
      {
        q: 'মাদার ক্যাটালগের পাশাপাশি কি নিজের পণ্যও বিক্রি করা যাবে?',
        a: 'জ্বী, মাদার ক্যাটালগের পণ্যের পাশাপাশি আপনি চাইলে আপনার নিজের সংগ্রহ করা পণ্যও নিজের রিসেলার স্টোরে আপলোড করে বিক্রি করতে পারবেন।',
      },
      {
        q: 'পণ্যের ছবি ও বিবরণ কি ফেসবুক বা বিজ্ঞাপনে ব্যবহার করা যাবে?',
        a: 'হ্যাঁ, আমাদের ক্যাটালগে থাকা সব পণ্যের হাই-রেজোলিউশন ছবি ও বিবরণ আপনি সম্পূর্ণ ফ্রিতে ফেসবুক পেজ, বুস্টিং ও নিজের অনলাইন শপে ব্যবহার করতে পারবেন।',
      },
      {
        q: 'স্টক শেষ হয়ে গেলে কীভাবে বুঝতে পারব?',
        a: 'আমাদের সিস্টেমে রিয়েল-টাইম স্টক সিঙ্ক ও লো-স্টক অ্যালার্ট রয়েছে। কোনো পণ্যের স্টক কমে গেলে বা শেষ হলে তা ড্যাশবোর্ডে সাথে সাথেই আপডেট হয়ে যায়।',
      },
    ],
  },
  {
    id: 'order-delivery',
    label: 'অর্ডার ও ডেলিভারি',
    icon: Truck,
    items: [
      {
        q: 'সারা বাংলাদেশে ডেলিভারি হতে কত সময় লাগে?',
        a: 'ঢাকা সিটির ভেতরে সাধারণত ২৪–৪৮ ঘণ্টার মধ্যে এবং ঢাকার বাইরে সারা দেশের ৬৪ জেলায় ২–৩ কর্মদিবসের মধ্যে হোম ডেলিভারি সম্পন্ন হয়।',
      },
      {
        q: 'কোন কোন কুরিয়ার সার্ভিস যুক্ত আছে?',
        a: 'আমাদের প্ল্যাটফর্মে Steadfast, Pathao (API V2.0) এবং RedX — তিনটি জনপ্রিয় কুরিয়ারের সাথে সরাসরি API ও রিয়েল-টাইম ওয়েবহুক ইন্টিগ্রেশন রয়েছে।',
      },
      {
        q: 'পার্সেল কোথায় আছে তা কি লাইভ ট্র্যাক করা যাবে?',
        a: 'হ্যাঁ, কুরিয়ার ওয়েবহুক অটো-সিঙ্কের মাধ্যমে পার্সেলের প্রতিটি ধাপ, রাইডার আপডেট ও ডেলিভারি নোট সরাসরি আপনার ড্যাশবোর্ড এবং কাস্টমার ট্র্যাকিং পেজে দেখা যায়।',
      },
      {
        q: 'কাস্টমার পার্সেল রিটার্ন করলে বা রিসিভ না করলে কী হবে?',
        a: 'কাস্টমার পার্সেল রিটার্ন করলে তা স্বয়ংক্রিয়ভাবে সিস্টেমে আপডেট হয়ে যাবে এবং রিটার্নের কারণ ও ডেলিভারি নোটসহ বিস্তারিত আপনার ড্যাশবোর্ডে দেখতে পাবেন।',
      },
      {
        q: 'ফেক বা ভুয়া অর্ডার কীভাবে শনাক্ত করব?',
        a: 'প্রতিটি অর্ডারের পাশে কাস্টমারের পূর্বের ডেলিভারি সাকসেস রেট (%) ফ্রড চেকার এবং ডুপ্লিকেট অর্ডার এলার্ট দেখানো হয়, যা ভুয়া অর্ডার কমাতে সাহায্য করে।',
      },
    ],
  },
  {
    id: 'payments-wallet',
    label: 'পেমেন্ট ও ওয়ালেট',
    icon: Wallet,
    items: [
      {
        q: 'অর্ডার ডেলিভারি হলে লাভের টাকা কখন ওয়ালেটে জমা হয়?',
        a: 'কুরিয়ার থেকে অর্ডারটি ডেলিভারি কনফার্ম হওয়া মাত্রই মাদার শপের পাইকারি মূল্য বাদ দিয়ে আপনার নিট লাভ স্বয়ংক্রিয়ভাবে আপনার রিসেলার ওয়ালেটে জমা হয়ে যায়।',
      },
      {
        q: 'ওয়ালেট থেকে টাকা উত্তোলন (Withdraw) করার মাধ্যম কী কী?',
        a: 'আপনি আপনার রিসেলার ওয়ালেট থেকে সরাসরি বিকাশ, নগদ, রকেট অথবা যেকোনো ব্যাংক একাউন্টে পে-আউট রিকোয়েস্ট পাঠিয়ে টাকা তুলতে পারবেন।',
      },
      {
        q: 'পেন্ডিং ইন-ট্রানজিট প্রফিট বলতে কী বোঝায়?',
        a: 'যেসব অর্ডার বর্তমানে কুরিয়ারে ডেলিভারির পথে রয়েছে, সেগুলোর সম্ভাব্য লাভ "Pending Profit" হিসেবে আলাদা দেখানো হয়; ডেলিভারি হলেই তা মূল ব্যালেন্সে যোগ হয়।',
      },
      {
        q: 'কাস্টমাররা আমার শপে কীভাবে পেমেন্ট করতে পারবেন?',
        a: 'ক্যাশ অন ডেলিভারি (COD)-এর পাশাপাশি বিকাশ, নগদ, রকেট, Bangla QR এবং অনলাইন পেমেন্ট গেটওয়ের মাধ্যমে কাস্টমাররা সহজেই অর্ডার করতে পারবেন।',
      },
      {
        q: 'আমার শপের দৈনিক ও মাসিক লাভ-ক্ষতির হিসাব কীভাবে দেখব?',
        a: 'প্রতিটি রিসেলারের ড্যাশবোর্ডে নিজস্ব ডাবল-এন্ট্রি একাউন্টিং লেজার এবং ৮টি পূর্ণাঙ্গ প্রফিট-সেলস রিপোর্ট (ডেইলি, মান্থলি, অর্ডার ও আইটেম প্রফিট) রয়েছে।',
      },
    ],
  },
  {
    id: 'shop-brand',
    label: 'শপ ও ব্র্যান্ডিং',
    icon: Store,
    items: [
      {
        q: 'কাস্টমার কি পার্সেল বা ইনভয়েসে আমার ব্র্যান্ডের নাম দেখবে?',
        a: 'হ্যাঁ! আপনার অনলাইন শপ, ইনভয়েস এবং ডেলিভারি পার্সেলে শুধু আপনার ব্র্যান্ডের নাম ও লোগোই থাকবে — কাস্টমার কখনোই মাদার সাপ্লায়ারের তথ্য দেখবে না।',
      },
      {
        q: 'আমি কি ফ্রি সাবডোমেইনের পাশাপাশি নিজস্ব কাস্টম ডোমেইন যুক্ত করতে পারব?',
        a: 'অবশ্যই! অ্যাকাউন্ট খুললেই একটি ফ্রি সাবডোমেইন স্টোরফ্রন্ট পাবেন, আর চাইলে যেকোনো সময় আপনার নিজস্ব `.com` বা `.com.bd` ডোমেইন কানেক্ট করতে পারবেন।',
      },
      {
        q: 'আমার শপে কি Facebook Pixel, CAPI ও TikTok Pixel বসানো যাবে?',
        a: 'হ্যাঁ, প্রতিটি রিসেলার নিজের মার্কেটিং সেটিংস থেকেই নিজস্ব Facebook Pixel, Server-Side CAPI এবং TikTok Pixel বসিয়ে হাই-কনভার্টিং অ্যাড চালাতে পারবেন।',
      },
      {
        q: 'সিঙ্গেল প্রোডাক্ট ল্যান্ডিং পেজ ও কুপন কি তৈরি করা যাবে?',
        a: 'জ্বী, ফেসবুক বা টিকটক অ্যাডের সেলস বাড়াতে আপনার রিসেলার ড্যাশবোর্ডেই বিল্ট-ইন ল্যান্ডিং পেজ বিল্ডার ও ডিসকাউন্ট কুপন সিস্টেম রয়েছে।',
      },
      {
        q: 'অর্ডার ম্যানেজমেন্টের জন্য কি আলাদা স্টাফ বা মডারেটর যুক্ত করা যাবে?',
        a: 'হ্যাঁ, আপনার ব্যবসা বড় হলে ড্যাশবোর্ড থেকেই টিম মেম্বার বা ইউজার ম্যানেজ করে নিরাপদভাবে অর্ডার ও কাস্টমার সাপোর্ট পরিচালনা করতে পারবেন।',
      },
    ],
  },
];

interface DropshippingFaqSectionProps {
  phone?: string;
  whatsapp?: string;
}

export function DropshippingFaqSection({ phone, whatsapp }: DropshippingFaqSectionProps) {
  const [selectedTabId, setSelectedTabId] = useState<string>(DROPSHIPPING_FAQ_TABS[0].id);
  const [openIndices, setOpenIndices] = useState<Record<string, number | null>>({
    [DROPSHIPPING_FAQ_TABS[0].id]: 0,
  });

  // Mouse + touch drag-to-scroll for mobile single-line tab bar
  const tabsListRef = useRef<HTMLUListElement | null>(null);
  const dragStateRef = useRef({ isDown: false, startX: 0, scrollLeft: 0, dragged: false });

  const handleMouseDown = (e: React.MouseEvent<HTMLUListElement>) => {
    const el = tabsListRef.current;
    if (!el) return;
    dragStateRef.current = {
      isDown: true,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
      dragged: false,
    };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLUListElement>) => {
    const el = tabsListRef.current;
    if (!el || !dragStateRef.current.isDown) return;
    const x = e.pageX - el.offsetLeft;
    const walk = x - dragStateRef.current.startX;
    if (Math.abs(walk) > 5) {
      dragStateRef.current.dragged = true;
      e.preventDefault();
      el.scrollLeft = dragStateRef.current.scrollLeft - walk;
    }
  };

  const handleMouseUpOrLeave = () => {
    dragStateRef.current.isDown = false;
  };

  const activeTab =
    DROPSHIPPING_FAQ_TABS.find((t) => t.id === selectedTabId) || DROPSHIPPING_FAQ_TABS[0];
  const ActiveIcon = activeTab.icon;
  const openIndex = openIndices[activeTab.id] ?? null;

  const toggleItem = (idx: number) => {
    setOpenIndices((prev) => ({
      ...prev,
      [activeTab.id]: prev[activeTab.id] === idx ? null : idx,
    }));
  };

  const cleanPhone = (phone || '').trim();
  const cleanWhatsapp = (whatsapp || phone || '').trim();
  const waHref = cleanWhatsapp
    ? `${getWhatsAppLink(cleanWhatsapp)}?text=${encodeURIComponent('আসসালামু আলাইকুম, ড্রপশিপিং সম্পর্কে জানতে চাই।')}`
    : '/contact';

  return (
    <section id="faq" className="py-14 md:py-20">
      <div className="container mx-auto max-w-5xl px-4">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-14 space-y-2">
          <span className="text-xs font-bold tracking-wider uppercase text-primary">
            এক জায়গায় সব উত্তর
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground">
            সাধারণ প্রশ্ন ও উত্তর (FAQ)
          </h2>
          <p className="text-sm text-muted-foreground">
            বাম পাশ থেকে বিষয় বেছে নিন, প্রশ্নে ক্লিক করলেই বিস্তারিত উত্তর দেখতে পাবেন
          </p>
        </div>

        {/* Supahands-Style Split Layout: Left Vertical Tabs + Divider + Right Active FAQ Group */}
        <div className="flex flex-col md:flex-row gap-6 md:gap-0 items-start">
          {/* Left Category Tabs */}
          <aside className="w-full md:w-56 shrink-0 md:pr-6 md:border-r-2 md:border-primary/40">
            <ul
              ref={tabsListRef}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUpOrLeave}
              onMouseLeave={handleMouseUpOrLeave}
              className="flex flex-nowrap overflow-x-auto md:overflow-visible md:flex-col gap-1.5 md:gap-1 pb-1 md:pb-0 cursor-grab active:cursor-grabbing md:cursor-auto select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {DROPSHIPPING_FAQ_TABS.map((tab) => {
                const isSelected = tab.id === activeTab.id;
                const TabIcon = tab.icon;
                return (
                  <li key={tab.id} className="shrink-0 md:shrink">
                    <button
                      type="button"
                      onClick={(e) => {
                        if (dragStateRef.current.dragged) {
                          e.preventDefault();
                          dragStateRef.current.dragged = false;
                          return;
                        }
                        setSelectedTabId(tab.id);
                        setOpenIndices((prev) =>
                          prev[tab.id] === undefined ? { ...prev, [tab.id]: 0 } : prev
                        );
                      }}
                      className={`w-full flex items-center md:justify-end gap-1.5 md:gap-2.5 px-2.5 py-1.5 md:px-4 md:py-3 text-xs md:text-base font-bold transition-all cursor-pointer rounded-lg md:rounded-none md:rounded-l-lg whitespace-nowrap ${
                        isSelected
                          ? 'text-primary bg-primary/10 border border-primary/40 md:bg-transparent md:border-0 md:border-r-[3px] md:border-primary md:-mr-[26px] md:pr-[23px]'
                          : 'text-muted-foreground hover:text-primary bg-card md:bg-transparent border border-border md:border-0'
                      }`}
                    >
                      <TabIcon className="h-3.5 w-3.5 md:hidden shrink-0" />
                      <span>{tab.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>

          {/* Right FAQ Items (ONLY selected tab's FAQs) */}
          <div className="w-full flex-1 md:pl-10">
            {/* Active Category Title with Side-by-Side Icon */}
            <div className="flex items-center gap-4 mb-6">
              <div className="h-14 w-14 rounded-2xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center shadow-sm shrink-0">
                <ActiveIcon className="h-7 w-7" />
              </div>
              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-primary leading-tight">
                  {activeTab.label}
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  মোট {activeTab.items.length}টি গুরুত্বপূর্ণ প্রশ্নোত্তর
                </p>
              </div>
            </div>

            {/* Accordion List */}
            <ul className="space-y-2.5">
              {activeTab.items.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <li
                    key={item.q}
                    className="bg-card border border-border rounded-xl shadow-xs hover:shadow-md transition-shadow overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => toggleItem(idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left cursor-pointer group"
                    >
                      <span className="text-sm sm:text-base md:text-lg font-semibold text-foreground group-hover:text-primary transition-colors leading-snug">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-primary transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <div
                      className={`grid transition-all duration-200 ease-in-out ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-5 py-4 sm:px-8 sm:py-5 bg-muted/50 border-t border-border/70 text-sm sm:text-[15px] text-muted-foreground leading-relaxed">
                          {item.a}
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Bottom Help Bar */}
        <div className="mt-10 rounded-2xl bg-muted/50 border border-border p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm font-medium text-foreground text-center sm:text-left">
            আপনার প্রশ্নের উত্তর খুঁজে পাননি? আমাদের টিম বাংলায় সরাসরি সাহায্য করবে।
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {cleanPhone && (
              <a
                href={`tel:${cleanPhone}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground font-bold text-sm hover:opacity-90 transition-opacity"
              >
                <Phone className="h-4 w-4" />
                কল: {cleanPhone}
              </a>
            )}
            <a
              href={waHref}
              target={cleanWhatsapp ? '_blank' : undefined}
              rel={cleanWhatsapp ? 'noopener noreferrer' : undefined}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-card text-foreground border border-border font-bold text-sm hover:border-primary/50 transition-colors"
            >
              <MessageCircle className="h-4 w-4 text-primary" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
