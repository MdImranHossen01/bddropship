'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Search, Mic, MicOff, X, Loader2, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

interface SearchProduct {
  _id: string;
  name: string;
  slug: string;
  price?: number;
  salePrice?: number;
  images?: string[];
}

const TYPEWRITER_PHRASES = [
  'Search "Smart Watch"...',
  'Search "Solar Wall Light"...',
  'Search "Travel Backpack"...',
  'Search "Home & Kitchen Gadgets"...',
  'Search "Fashion & Lifestyle"...',
];

export function HeroSmartSearchBar() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<SearchProduct[]>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  // Typewriter placeholder state
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (query.length > 0 || isFocused) return;

    const currentPhrase = TYPEWRITER_PHRASES[phraseIdx];
    let delay = isDeleting ? 40 : 75;

    if (!isDeleting && charIdx === currentPhrase.length) {
      delay = 1600;
    } else if (isDeleting && charIdx === 0) {
      delay = 300;
    }

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (charIdx < currentPhrase.length) {
          setCharIdx((c) => c + 1);
        } else {
          setIsDeleting(true);
        }
      } else {
        if (charIdx > 0) {
          setCharIdx((c) => c - 1);
        } else {
          setIsDeleting(false);
          setPhraseIdx((p) => (p + 1) % TYPEWRITER_PHRASES.length);
        }
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [charIdx, isDeleting, phraseIdx, query, isFocused]);

  const animatedPlaceholder =
    query.length > 0 || isFocused
      ? 'Search products...'
      : `${TYPEWRITER_PHRASES[phraseIdx].slice(0, charIdx)}|`;

  const containerRef = useRef<HTMLDivElement | null>(null);
  const recognitionRef = useRef<any>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  // Cleanup speech recognition on unmount
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {}
      }
    };
  }, []);

  // Debounced live product auto-suggestions (0 calls until 2+ chars typed)
  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setSuggestions([]);
      setLoading(false);
      return;
    }

    let cancelled = false;
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/products?search=${encodeURIComponent(trimmed)}&limit=6`);
        if (!res.ok || cancelled) return;
        const data = await res.json();
        const list = Array.isArray(data) ? data : data?.products || data?.data || [];
        if (!cancelled) {
          setSuggestions(list.slice(0, 6));
          setOpen(true);
        }
      } catch {
        // Silent fail
      } finally {
        if (!cancelled) setLoading(false);
      }
    }, 350);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    setOpen(false);
    router.push(`/shop?search=${encodeURIComponent(trimmed)}`);
  };

  const handleVoiceSearch = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      toast.error('Voice search is not supported in your browser. Please use Google Chrome.');
      return;
    }

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognitionRef.current = recognition;

    recognition.onstart = () => {
      setIsListening(true);
      toast.info('Listening... speak a product name');
    };

    recognition.onresult = (event: any) => {
      const transcript = event?.results?.[0]?.[0]?.transcript || '';
      if (transcript) {
        setQuery(transcript);
        setOpen(true);
      }
    };

    recognition.onerror = () => {
      setIsListening(false);
      toast.error('Could not recognize voice. Please try again.');
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-xl mx-auto z-[35]">
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 rounded-full bg-primary/[0.10] dark:bg-primary/20 backdrop-blur-xl backdrop-saturate-150 border border-primary/40 hover:border-primary/65 shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_12px_32px_-10px_color-mix(in_oklab,var(--primary)_28%,transparent)] pl-4 pr-2 py-1.5 focus-within:bg-primary/[0.14] focus-within:border-primary focus-within:shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_14px_38px_-10px_color-mix(in_oklab,var(--primary)_36%,transparent)] transition-all duration-300"
      >
        <Search className="h-4.5 w-4.5 text-primary/80 shrink-0" />
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            if (e.target.value.trim().length >= 2) setOpen(true);
          }}
          onFocus={() => {
            setIsFocused(true);
            if (suggestions.length > 0) setOpen(true);
          }}
          onBlur={() => setIsFocused(false)}
          placeholder={animatedPlaceholder}
          className="w-full bg-transparent text-sm sm:text-base font-medium text-foreground placeholder:text-foreground/55 focus:outline-none py-2"
        />

        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSuggestions([]);
              setOpen(false);
            }}
            aria-label="Clear search"
            className="p-1.5 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        )}

        <button
          type="button"
          onClick={handleVoiceSearch}
          aria-label="Voice Search"
          title="Voice Search"
          className={`p-2 rounded-full transition-all cursor-pointer shrink-0 ${
            isListening
              ? 'bg-destructive text-destructive-foreground animate-pulse'
              : 'text-muted-foreground hover:text-primary hover:bg-primary/10'
          }`}
        >
          {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
        </button>

        <button
          type="submit"
          className="px-4 sm:px-5 py-2 rounded-full bg-primary text-primary-foreground text-xs sm:text-sm font-bold hover:opacity-90 transition-opacity cursor-pointer shrink-0"
        >
          Search
        </button>
      </form>

      {/* Auto-Suggestion Dropdown */}
      {open && query.trim().length >= 2 && (
        <div className="absolute left-0 right-0 mt-2 rounded-2xl bg-card border border-border shadow-2xl overflow-hidden z-50">
          {loading ? (
            <div className="flex items-center justify-center gap-2 py-6 text-xs text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin text-primary" />
              <span>Searching products...</span>
            </div>
          ) : suggestions.length > 0 ? (
            <div>
              <ul className="divide-y divide-border/70 max-h-72 overflow-y-auto">
                {suggestions.map((item) => {
                  const img = item.images?.[0] || '/placeholder.png';
                  const displayPrice = Number(item.salePrice || item.price || 0);
                  return (
                    <li key={item._id}>
                      <Link
                        href={`/product/${item.slug}`}
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 hover:bg-muted/60 transition-colors"
                      >
                        <div className="relative h-10 w-10 rounded-lg overflow-hidden border border-border bg-muted shrink-0">
                          <Image
                            src={img}
                            alt={item.name}
                            fill
                            unoptimized
                            sizes="40px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1 text-left">
                          <div className="text-xs sm:text-sm font-semibold text-foreground truncate">
                            {item.name}
                          </div>
                          {displayPrice > 0 && (
                            <div className="text-xs font-bold text-primary">
                              ৳{displayPrice.toLocaleString('en-US')}
                            </div>
                          )}
                        </div>
                        <ArrowRight className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <Link
                href={`/shop?search=${encodeURIComponent(query.trim())}`}
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-1.5 py-2.5 bg-muted/50 border-t border-border text-xs font-bold text-primary hover:underline"
              >
                <span>View all results for &ldquo;{query.trim()}&rdquo;</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <div className="py-5 px-4 text-center text-xs text-muted-foreground">
              No products found for &ldquo;{query.trim()}&rdquo;
            </div>
          )}
        </div>
      )}
    </div>
  );
}
