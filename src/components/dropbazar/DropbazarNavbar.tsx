'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, usePathname } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { toast } from 'sonner';
import {
  Search,
  Mic,
  MicOff,
  Loader2,
  ArrowRight,
  Menu,
  X,
  Plus,
  LogIn,
  ChevronRight,
  LayoutDashboard,
  Truck,
  Settings,
  LogOut,
  User,
  ShoppingBag,
  Heart,
} from 'lucide-react';
import { Logo } from '@/components/ui/logo';
import { handleSignOut } from '@/lib/logout';
import { getFirstAllowedAdminRoute } from '@/lib/admin-permissions';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface DropbazarNavbarProps {
  brandName?: string;
}

interface SearchProduct {
  _id: string;
  name: string;
  slug: string;
  price?: number;
  salePrice?: number;
  images?: string[];
}

const NAV_LINKS = [
  { label: 'হোম', href: '/#home', hash: '#home' },
  { label: 'আমাদের সম্পর্কে', href: '/#about', hash: '#about' },
  { label: 'সার্ভিস', href: '/#services', hash: '#services' },
  { label: 'প্রোডাক্টস', href: '/shop', hash: '/shop' },
  { label: 'যোগাযোগ', href: '/#contact', hash: '#contact' },
];

function DropbazarSearchInput({
  className = '',
  onNavigate,
}: {
  className?: string;
  onNavigate?: () => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<SearchProduct[]>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {}
      }
    };
  }, []);

  // Debounced auto-suggestions (0 API calls until 2+ chars typed)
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
    setOpen(false);
    onNavigate?.();
    if (trimmed) {
      router.push(`/shop?search=${encodeURIComponent(trimmed)}`);
    } else {
      router.push('/shop');
    }
  };

  const handleVoiceSearch = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      toast.error('আপনার ব্রাউজারে ভয়েস সার্চ সাপোর্ট করে না। অনুগ্রহ করে Google Chrome ব্যবহার করুন।');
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
      toast.info('শুনছি... প্রোডাক্টের নাম বলুন');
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
      toast.error('ভয়েস বোঝা যায়নি। আবার চেষ্টা করুন।');
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-1.5 rounded-[12px] bg-[var(--db-search-bg)] pl-3.5 pr-2 py-2 border border-transparent focus-within:border-[var(--db-o)]/50 focus-within:bg-white transition-all"
      >
        <Search className="h-4 w-4 text-[#8a92a3] shrink-0" />
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            if (e.target.value.trim().length >= 2) setOpen(true);
          }}
          onFocus={() => {
            if (suggestions.length > 0 && query.trim().length >= 2) setOpen(true);
          }}
          placeholder="প্রোডাক্ট খুঁজুন.."
          className="w-full min-w-0 bg-transparent text-[14px] text-[var(--db-ink)] placeholder:text-[#8a92a3] outline-none"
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
            className="p-1 rounded-full text-[#8a92a3] hover:text-[var(--db-ink)] hover:bg-black/5 transition-colors cursor-pointer shrink-0"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}

        <button
          type="button"
          onClick={handleVoiceSearch}
          aria-label="Voice Search"
          title="ভয়েস সার্চ"
          className={`p-1.5 rounded-full transition-all cursor-pointer shrink-0 ${
            isListening
              ? 'bg-destructive text-white animate-pulse'
              : 'text-[#8a92a3] hover:text-[var(--db-o)] hover:bg-[#fff3e6]'
          }`}
        >
          {isListening ? <MicOff className="h-3.5 w-3.5" /> : <Mic className="h-3.5 w-3.5" />}
        </button>
      </form>

      {/* Auto-Suggestion Dropdown */}
      {open && query.trim().length >= 2 && (
        <div className="absolute left-0 right-0 lg:right-0 lg:w-[340px] lg:left-auto mt-2 rounded-2xl bg-white border border-[var(--db-border-soft)] shadow-[0_14px_34px_rgba(0,0,0,0.12)] overflow-hidden z-[60]">
          {loading ? (
            <div className="flex items-center justify-center gap-2 py-5 text-[13px] text-[var(--db-mut)]">
              <Loader2 className="h-4 w-4 animate-spin text-[var(--db-o)]" />
              <span>প্রোডাক্ট খোঁজা হচ্ছে...</span>
            </div>
          ) : suggestions.length > 0 ? (
            <div>
              <ul className="divide-y divide-[#f3ede4] max-h-72 overflow-y-auto">
                {suggestions.map((item) => {
                  const img = item.images?.[0] || '/placeholder.png';
                  const displayPrice = Number(item.salePrice || item.price || 0);
                  return (
                    <li key={item._id}>
                      <Link
                        href={`/product/${item.slug}`}
                        onClick={() => {
                          setOpen(false);
                          onNavigate?.();
                        }}
                        className="flex items-center gap-3 px-3.5 py-2.5 hover:bg-[#fff7ec] transition-colors"
                      >
                        <div className="relative h-10 w-10 rounded-lg overflow-hidden border border-[#f0e6d8] bg-[#fff7ec] shrink-0">
                          <Image
                            src={img}
                            alt={item.name}
                            fill
                            unoptimized
                            sizes="40px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[13px] font-semibold text-[var(--db-ink)] truncate">
                            {item.name}
                          </p>
                          {displayPrice > 0 && (
                            <p className="text-[12px] font-bold text-[var(--db-o)]">
                              ৳{displayPrice.toLocaleString()}
                            </p>
                          )}
                        </div>
                        <ArrowRight className="h-3.5 w-3.5 text-[var(--db-o)] shrink-0" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <button
                type="button"
                onClick={handleSubmit}
                className="flex w-full items-center justify-center gap-1.5 border-t border-[#f3ede4] bg-[#fff7ec] py-2.5 text-[13px] font-bold text-[var(--db-o)] hover:bg-[#ffedd5] transition-colors cursor-pointer"
              >
                <span>&ldquo;{query.trim()}&rdquo; এর সব ফলাফল দেখুন</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <div className="py-5 px-4 text-center text-[13px] text-[var(--db-mut)]">
              কোনো প্রোডাক্ট পাওয়া যায়নি
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function DropbazarNavbar({ brandName }: DropbazarNavbarProps) {
  const pathname = usePathname();
  const { data: session } = useSession();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('#home');

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const userRole = (session?.user as any)?.role as string | undefined;
  const adminPermissions = (session?.user as any)?.adminPermissions as string[] | undefined;

  const renderProfileMenu = () => {
    if (!session?.user) return null;
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            className="flex items-center gap-2 rounded-[12px] border-[1.5px] border-[var(--db-border-warm)] bg-white px-2.5 py-1.5 text-sm font-semibold text-[var(--db-ink)] hover:border-[var(--db-o)] transition-colors cursor-pointer"
          >
            <Avatar className="h-6 w-6">
              <AvatarImage src={session.user.image || ''} alt={session.user.name || 'User'} />
              <AvatarFallback className="bg-[var(--db-o)] text-white text-[11px] font-bold">
                {(session.user.name || 'U').slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <span className="max-w-[90px] truncate hidden xl:inline text-[14px]">
              {session.user.name?.split(' ')[0] || 'Account'}
            </span>
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56 rounded-2xl p-1.5">
          <DropdownMenuLabel className="px-2.5 py-2">
            <p className="text-sm font-bold text-foreground truncate">{session.user.name}</p>
            <p className="text-xs text-muted-foreground truncate">{session.user.email}</p>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          {userRole === 'super_admin' ? (
            <>
              <DropdownMenuItem asChild>
                <Link prefetch={false} href="/admin/dashboard" className="cursor-pointer">
                  <LayoutDashboard className="mr-2 h-4 w-4" /> Admin Dashboard
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link prefetch={false} href="/admin/system-design" className="cursor-pointer">
                  <Settings className="mr-2 h-4 w-4" /> Infrastructure &amp; Marketing
                </Link>
              </DropdownMenuItem>
            </>
          ) : userRole === 'admin' ? (
            <>
              <DropdownMenuItem asChild>
                <Link prefetch={false} href="/admin/dashboard" className="cursor-pointer">
                  <LayoutDashboard className="mr-2 h-4 w-4" /> Admin Dashboard
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link prefetch={false} href="/admin/orders" className="cursor-pointer">
                  <Truck className="mr-2 h-4 w-4" /> Manage Orders
                </Link>
              </DropdownMenuItem>
            </>
          ) : userRole === 'manager' || userRole === 'moderator' ? (
            <DropdownMenuItem asChild>
              <Link
                prefetch={false}
                href={getFirstAllowedAdminRoute(userRole, adminPermissions)}
                className="cursor-pointer"
              >
                <LayoutDashboard className="mr-2 h-4 w-4" />
                {userRole === 'manager' ? 'Manager Panel' : 'Moderator Panel'}
              </Link>
            </DropdownMenuItem>
          ) : userRole === 'store_manager' ? (
            <DropdownMenuItem asChild>
              <Link prefetch={false} href="/admin/orders" className="cursor-pointer">
                <Truck className="mr-2 h-4 w-4" /> Manage Orders
              </Link>
            </DropdownMenuItem>
          ) : userRole === 'reseller' ? (
            <DropdownMenuItem asChild>
              <Link prefetch={false} href="/reseller/dashboard" className="cursor-pointer">
                <LayoutDashboard className="mr-2 h-4 w-4" /> Reseller Dashboard
              </Link>
            </DropdownMenuItem>
          ) : (
            <>
              <DropdownMenuItem asChild>
                <Link prefetch={false} href="/dashboard" className="cursor-pointer">
                  <User className="mr-2 h-4 w-4" /> My Dashboard
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link prefetch={false} href="/dashboard/orders" className="cursor-pointer">
                  <ShoppingBag className="mr-2 h-4 w-4" /> My Orders
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link prefetch={false} href="/dashboard/wishlist" className="cursor-pointer">
                  <Heart className="mr-2 h-4 w-4" /> Wishlist
                </Link>
              </DropdownMenuItem>
            </>
          )}
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={() => handleSignOut('/login')}
            className="cursor-pointer text-destructive focus:text-destructive"
          >
            <LogOut className="mr-2 h-4 w-4" /> Log Out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  };

  return (
    <header className="dropbazar-shell sticky top-0 z-50 w-full px-2.5 py-2 md:px-5 md:py-2.5 bg-transparent">
      <div className="mx-auto max-w-[1280px] rounded-[18px] bg-white shadow-[0_4px_18px_rgba(0,0,0,0.067)] transition-all">
        {/* Main Floating Bar */}
        <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 lg:px-[22px] lg:py-[10px]">
          {/* Left: Brand Logo */}
          <div className="flex items-center shrink-0">
            <Logo
              href="/"
              className="flex items-center gap-2.5"
              imageClassName="!size-9 md:!size-10 shrink-0"
              textClassName="!font-sans !normal-case !text-[19px] md:!text-[22px] !font-extrabold !tracking-tight text-[var(--db-ink)]"
            >
              <span>{brandName || 'BD Dropship'}</span>
            </Logo>
          </div>

          {/* Center: Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-[26px] mx-auto">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === '/shop'
                  ? pathname === '/shop' || pathname.startsWith('/shop/')
                  : pathname === '/' && activeHash === item.hash;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setActiveHash(item.hash)}
                  className={`py-[6px] text-[16px] font-medium border-b-2 transition-colors whitespace-nowrap ${
                    isActive
                      ? 'border-[var(--db-o)] text-[var(--db-o)]'
                      : 'border-transparent text-[var(--db-ink)] hover:text-[var(--db-o)] hover:border-[var(--db-o)]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Cluster (Desktop) */}
          <div className="hidden lg:flex items-center gap-[10px] shrink-0">
            <DropbazarSearchInput className="w-[240px] xl:w-[265px]" />

            {session?.user ? (
              renderProfileMenu()
            ) : (
              <>
                <Link
                  href="/reseller/register"
                  className="inline-flex items-center gap-1.5 rounded-[12px] border-[1.5px] border-[var(--db-o)] px-[18px] py-[9px] text-[15px] font-semibold text-white shadow-[0_8px_18px_rgba(255,90,0,0.25)] transition-transform hover:-translate-y-0.5 whitespace-nowrap"
                  style={{ background: 'var(--db-cta-grad)' }}
                >
                  <span>রেজিস্ট্রেশন করুন</span>
                  <Plus className="h-4 w-4 stroke-[2.5]" />
                </Link>
                <Link
                  href="/login"
                  className="inline-flex items-center gap-1.5 rounded-[12px] border-[1.5px] border-[var(--db-o)] bg-white px-[18px] py-[9px] text-[15px] font-semibold text-[var(--db-o)] hover:bg-[#fff7ec] transition-colors whitespace-nowrap"
                >
                  <span>লগইন</span>
                  <LogIn className="h-4 w-4" />
                </Link>
              </>
            )}
          </div>

          {/* Mobile Right Cluster: Login Button + Hamburger */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            {session?.user ? (
              renderProfileMenu()
            ) : (
              <Link
                href="/login"
                className="inline-flex items-center gap-1 rounded-[10px] border-[1.5px] border-[var(--db-o)] bg-white px-[14px] py-[7px] text-[14px] font-semibold text-[var(--db-o)]"
              >
                <span>লগইন</span>
                <LogIn className="h-3.5 w-3.5" />
              </Link>
            )}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="flex h-9 w-9 items-center justify-center rounded-[10px] text-[var(--db-ink)] hover:bg-[#f1f3f6] transition-colors"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Expandable Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#f1f3f6] px-4 pt-3.5 pb-5 space-y-3">
            <DropbazarSearchInput onNavigate={() => setMobileOpen(false)} />

            <nav className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const isActive =
                  item.href === '/shop'
                    ? pathname === '/shop' || pathname.startsWith('/shop/')
                    : pathname === '/' && activeHash === item.hash;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      setActiveHash(item.hash);
                      setMobileOpen(false);
                    }}
                    className={`flex items-center justify-between rounded-[12px] px-3.5 py-2.5 text-[15px] font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#fff3e6] text-[var(--db-o)]'
                        : 'text-[var(--db-ink)] hover:bg-[#fff7ec]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="h-4 w-4 text-[var(--db-o)]" />
                  </Link>
                );
              })}
            </nav>

            {!session?.user && (
              <div className="flex flex-col gap-2.5 pt-1">
                <Link
                  href="/reseller/register"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-1.5 rounded-[12px] py-2.5 text-[15px] font-semibold text-white shadow-[0_8px_18px_rgba(255,90,0,0.25)]"
                  style={{ background: 'var(--db-cta-grad)' }}
                >
                  <span>রেজিস্ট্রেশন করুন</span>
                  <Plus className="h-4 w-4 stroke-[2.5]" />
                </Link>
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-1.5 rounded-[12px] border-[1.5px] border-[var(--db-o)] bg-white py-2.5 text-[15px] font-semibold text-[var(--db-o)]"
                >
                  <span>লগইন</span>
                  <LogIn className="h-4 w-4" />
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
