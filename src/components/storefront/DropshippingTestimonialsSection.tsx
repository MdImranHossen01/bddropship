'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TestimonialItem {
  quote: string;
  name: string;
  designation: string;
  src: string;
  rating: number;
}

const RESELLER_TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      'আগে নিজের টাকায় স্টক কিনে অনেক টাকা আটকে থাকত। এখন কোনো গুদাম বা প্যাকিংয়ের ঝামেলা ছাড়াই আমার নিজের ব্র্যান্ডের ওয়েবসাইট থেকে প্রতিদিন ২০-২৫টি অর্ডার ডেলিভারি হচ্ছে!',
    name: 'আব্দুর রহমান',
    designation: 'স্বত্বাধিকারী, ঢাকা ফ্যাশন হাব',
    src: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=800&auto=format&fit=crop',
    rating: 5,
  },
  {
    quote:
      'মাদার ক্যাটালগ থেকে ১ ক্লিকে প্রোডাক্ট নিয়ে নিজের মতো দাম সেট করতে পারি। ডেলিভারি কনফার্ম হলেই লাভ সরাসরি ওয়ালেটে জমা হয়ে যায় — বিকাশে তুলতে কোনো ঝামেলা নেই।',
    name: 'সাদিয়া আফরিন',
    designation: 'প্রতিষ্ঠাতা, গ্ল্যামার কর্নার বিডি',
    src: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=800&auto=format&fit=crop',
    rating: 5,
  },
  {
    quote:
      'Steadfast, Pathao আর RedX-এর লাইভ ট্র্যাকিং ও ফ্রড গার্ড থাকার কারণে ফেক অর্ডার অনেক কমে গেছে। তাছাড়া Facebook CAPI ফ্রি পাওয়ায় অ্যাডের রেজাল্টও দারুণ আসছে।',
    name: 'তারিকুল ইসলাম',
    designation: 'উদ্যোক্তা, স্মার্ট গ্যাজেট জোন',
    src: 'https://images.unsplash.com/photo-1636041293178-808a6762ab39?q=80&w=800&auto=format&fit=crop',
    rating: 5,
  },
  {
    quote:
      'কাস্টমারের কাছে পার্সেল ও ইনভয়েস আমার নিজের শপের নামেই যায়। সাথে নিজের কাস্টম ডোমেইন কানেক্ট করে পুরোদস্তুর একটি ব্র্যান্ড দাঁড় করাতে পেরেছি।',
    name: 'নুসরাত জাহান',
    designation: 'মালিক, অর্গানিক লাইফস্টাইল',
    src: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop',
    rating: 5,
  },
  {
    quote:
      'শুধুমাত্র মোবাইল ফোন দিয়েই পুরো ড্যাশবোর্ড, অর্ডার, একাউন্টিং ও প্রফিট রিপোর্ট দেখতে পারি। বাংলা সাপোর্ট টিমের সহযোগিতা সত্যিই প্রশংসনীয়।',
    name: 'মাহমুদুল হাসান',
    designation: 'ড্রপশিপার, ট্রেন্ডি শপ বিডি',
    src: 'https://images.unsplash.com/photo-1624561172888-ac93c696e10c?q=80&w=800&auto=format&fit=crop',
    rating: 5,
  },
];

export function DropshippingTestimonialsSection({
  autoplay = true,
}: {
  autoplay?: boolean;
}) {
  const [active, setActive] = useState(0);

  const handleNext = useCallback(() => {
    setActive((prev) => (prev + 1) % RESELLER_TESTIMONIALS.length);
  }, []);

  const handlePrev = useCallback(() => {
    setActive(
      (prev) => (prev - 1 + RESELLER_TESTIMONIALS.length) % RESELLER_TESTIMONIALS.length
    );
  }, []);

  const isActive = (index: number) => index === active;

  useEffect(() => {
    if (!autoplay) return;
    const interval = setInterval(handleNext, 5000);
    return () => clearInterval(interval);
  }, [autoplay, handleNext]);

  const randomRotateY = (index: number) => {
    const seed = (index * 7) % 21;
    return seed - 10;
  };

  return (
    <section id="testimonials" className="py-12 md:py-20">
      <div className="container mx-auto px-4 max-w-6xl space-y-6">
        {/* Heading — exact ssrumaintltdv2 style */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-foreground">
            আমাদের রিসেলাররা কী বলছেন
          </h2>
          <div className="h-1 w-12 bg-primary mx-auto rounded-full" />
        </div>

        {/* Exact AnimatedTestimonials 3D Photo Stack + Word-by-Word Blur Reveal */}
        <div className="mx-auto max-w-sm px-4 py-8 md:py-14 antialiased md:max-w-4xl md:px-8 lg:px-12">
          <div className="relative grid grid-cols-1 gap-12 md:gap-20 md:grid-cols-2">
            {/* Left: 3D Stacked Rotating Photo Deck */}
            <div>
              <div className="relative h-80 w-full">
                <AnimatePresence>
                  {RESELLER_TESTIMONIALS.map((testimonial, index) => (
                    <motion.div
                      key={testimonial.src}
                      initial={{
                        opacity: 0,
                        scale: 0.9,
                        z: -100,
                        rotate: randomRotateY(index),
                      }}
                      animate={{
                        opacity: isActive(index) ? 1 : 0.7,
                        scale: isActive(index) ? 1 : 0.95,
                        z: isActive(index) ? 0 : -100,
                        rotate: isActive(index) ? 0 : randomRotateY(index),
                        zIndex: isActive(index)
                          ? 40
                          : RESELLER_TESTIMONIALS.length + 2 - index,
                        y: isActive(index) ? [0, -80, 0] : 0,
                      }}
                      exit={{
                        opacity: 0,
                        scale: 0.9,
                        z: 100,
                        rotate: randomRotateY(index),
                      }}
                      transition={{
                        duration: 0.4,
                        ease: 'easeInOut',
                      }}
                      className="absolute inset-0 origin-bottom"
                    >
                      <Image
                        src={testimonial.src}
                        alt={testimonial.name}
                        draggable={false}
                        fill
                        unoptimized
                        sizes="(max-width: 768px) 100vw, 400px"
                        className="rounded-3xl object-cover object-center shadow-lg"
                      />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>

            {/* Right: Name, Designation, Stars, Blur-Reveal Quote & Prev/Next */}
            <div className="flex flex-col justify-between py-4">
              <motion.div
                key={active}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.2, ease: 'easeInOut' }}
              >
                <h3 className="text-2xl font-bold text-foreground">
                  {RESELLER_TESTIMONIALS[active].name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {RESELLER_TESTIMONIALS[active].designation}
                </p>

                {/* 5-Star Rating */}
                <div className="flex gap-1 mt-2">
                  {Array.from({ length: 5 }).map((_, i) => {
                    const isFilled = i < (RESELLER_TESTIMONIALS[active].rating ?? 5);
                    return (
                      <Star
                        key={i}
                        className={cn(
                          'h-4 w-4',
                          isFilled
                            ? 'text-primary fill-primary'
                            : 'text-muted-foreground/30'
                        )}
                      />
                    );
                  })}
                </div>

                {/* Word-by-Word Blur Reveal Quote */}
                <motion.p className="mt-6 text-base sm:text-lg text-muted-foreground leading-relaxed">
                  {RESELLER_TESTIMONIALS[active].quote.split(' ').map((word, index) => (
                    <motion.span
                      key={index}
                      initial={{ filter: 'blur(10px)', opacity: 0, y: 5 }}
                      animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.2,
                        ease: 'easeInOut',
                        delay: 0.02 * index,
                      }}
                      className="inline-block"
                    >
                      {word}&nbsp;
                    </motion.span>
                  ))}
                </motion.p>
              </motion.div>

              {/* Prev / Next Rotating Arrow Buttons */}
              <div className="flex gap-4 pt-10 md:pt-0">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="পূর্ববর্তী মতামত"
                  className="group/button flex h-8 w-8 items-center justify-center rounded-full bg-muted border border-border hover:border-primary/50 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4 text-foreground transition-transform duration-300 group-hover/button:rotate-12" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="পরবর্তী মতামত"
                  className="group/button flex h-8 w-8 items-center justify-center rounded-full bg-muted border border-border hover:border-primary/50 transition-colors cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4 text-foreground transition-transform duration-300 group-hover/button:-rotate-12" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
