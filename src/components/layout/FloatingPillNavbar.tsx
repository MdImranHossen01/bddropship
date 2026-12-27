'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import { useSession } from 'next-auth/react';
import {
  Menu,
  X,
  User,
  ChevronRight,
  ChevronDown,
  ArrowRight,
  LayoutGrid,
  LayoutDashboard,
  Settings,
  Truck,
  Store,
  Package,
  LogOut,
} from 'lucide-react';
import { handleSignOut } from '@/lib/logout';
import { UserAvatar } from '@/components/ui/user-avatar';
import { ImpersonationDropdownCard } from '@/components/admin/ImpersonationDropdownCard';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export interface FloatingNavCategory {
  _id: string;
  name: string;
  slug: string;
  image?: string;
  parentId: string | null;
}

interface FloatingPillNavbarProps {
  brandName?: string;
  categories?: FloatingNavCategory[];
}

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Categories', href: '/#categories-grid', isCategories: true },
  { label: 'Shop', href: '/shop' },
  { label: 'Become a Reseller', href: '/reseller/register', mobileOnly: true },
  { label: 'Contact', href: '/contact' },
];

export function FloatingPillNavbar({
  brandName = 'BD DROPSHIP',
  categories = [],
}: FloatingPillNavbarProps) {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const { data: session, status } = useSession();

  const [mounted, setMounted] = useState(false);
  const [profile, setProfile] = useState<{ image?: string; walletBalance?: number } | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCatsOpen, setMobileCatsOpen] = useState(false);
  const [mobileExpandedMain, setMobileExpandedMain] = useState<string | null>(null);
  const [mobileExpandedSub, setMobileExpandedSub] = useState<string | null>(null);

  // Desktop 3-level Category Hover Drawer state
  const [catDrawerOpen, setCatDrawerOpen] = useState(false);
  const [hoveredMainId, setHoveredMainId] = useState<string | null>(null);
  const [hoveredSubId, setHoveredSubId] = useState<string | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (status !== 'authenticated') {
      setProfile(null);
      return;
    }
    let cancelled = false;
    fetch('/api/user/profile')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data) setProfile(data);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [status]);

  useEffect(() => {
    setMobileOpen(false);
    setCatDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  // Build 3-level category lookup maps (Main -> Sub -> Child)
  const { mainCategories, childrenByParent } = useMemo(() => {
    const mains: FloatingNavCategory[] = [];
    const byParent = new Map<string, FloatingNavCategory[]>();

    for (const cat of categories) {
      if (!cat.parentId) {
        mains.push(cat);
      } else {
        const list = byParent.get(cat.parentId) || [];
        list.push(cat);
        byParent.set(cat.parentId, list);
      }
    }

    return { mainCategories: mains, childrenByParent: byParent };
  }, [categories]);

  const activeMainId = hoveredMainId || mainCategories[0]?._id || null;
  const activeMain = mainCategories.find((c) => c._id === activeMainId) || null;
  const subCategories = activeMainId ? childrenByParent.get(activeMainId) || [] : [];

  const activeSubId =
    hoveredSubId && subCategories.some((s) => s._id === hoveredSubId)
      ? hoveredSubId
      : subCategories[0]?._id || null;
  const activeSub = subCategories.find((s) => s._id === activeSubId) || null;
  const childCategories = activeSubId ? childrenByParent.get(activeSubId) || [] : [];

  const openCatDrawer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (!hoveredMainId && mainCategories[0]) {
      setHoveredMainId(mainCategories[0]._id);
    }
    setCatDrawerOpen(true);
  };

  const scheduleCloseCatDrawer = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setCatDrawerOpen(false);
    }, 150);
  };

  const isDark = mounted && resolvedTheme === 'dark';
  const isFullBleedTopPage = pathname === '/' || pathname === '/reseller/register';

  const userRole = (session?.user as any)?.role;
  const accountHref = session?.user
    ? userRole === 'reseller'
      ? '/reseller-dashboard'
      : ['admin', 'super_admin', 'manager', 'store_manager'].includes(userRole)
      ? '/admin/dashboard'
      : '/dashboard'
    : '/login';

  return (
    <>
      <div className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 pointer-events-none">
        <nav
          aria-label="Primary navigation"
          className="max-w-[920px] mx-auto bg-background/85 dark:bg-card/80 backdrop-blur-md border border-border rounded-full shadow-[0_4px_24px_rgba(0,0,0,0.08)] px-4 sm:px-5 py-2.5 flex items-center justify-between gap-3 pointer-events-auto transition-colors duration-300"
        >
          {/* Brand (.nav-brand) */}
          <Link
            href="/"
            className="group flex items-center gap-2 font-black tracking-tight text-sm sm:text-base text-foreground shrink-0"
          >
            <span className="relative flex h-4 w-4 sm:h-5 sm:w-5 shrink-0 items-center justify-center">
              <span className="absolute inline-flex h-full w-full rounded-full bg-primary/45 animate-[ping_2.4s_cubic-bezier(0,0,0.2,1)_infinite]" />
              <span className="relative inline-flex h-4 w-4 sm:h-5 sm:w-5 rounded-full bg-gradient-to-tr from-primary via-primary/85 to-primary/40 shadow-[0_4px_12px_-2px_var(--primary)] animate-[spin_5s_linear_infinite] transition-transform duration-300 group-hover:scale-110">
                <span className="absolute top-0.5 left-1 h-1.5 w-1.5 rounded-full bg-primary-foreground/75 blur-[0.5px]" />
              </span>
            </span>
            <span className="uppercase">{brandName}</span>
          </Link>

          {/* Center Nav Links (.nav-links) — Desktop hides mobileOnly links like Become a Reseller, MAGPIE NavbarV6 centered gradient underline */}
          <div className="hidden md:flex items-center space-x-1">
            {NAV_LINKS.filter((link) => !link.mobileOnly).map((link) => {
              if (link.isCategories) {
                const isCatActive = catDrawerOpen;
                return (
                  <div
                    key={link.label}
                    onMouseEnter={openCatDrawer}
                    onMouseLeave={scheduleCloseCatDrawer}
                    className="relative"
                  >
                    <Link
                      href={link.href}
                      onClick={() => setCatDrawerOpen(false)}
                      className={`relative inline-flex items-center gap-1 px-3 py-1.5 rounded-md text-[13.5px] font-bold transition-colors duration-200 overflow-hidden whitespace-nowrap after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:h-[2px] after:bg-gradient-to-r after:from-primary after:to-accent after:transition-all after:duration-300 ${
                        isCatActive
                          ? 'text-primary after:w-4/5'
                          : 'text-foreground/85 hover:text-primary after:w-0 hover:after:w-4/5'
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          isCatActive ? 'rotate-180 text-primary' : ''
                        }`}
                      />
                    </Link>
                  </div>
                );
              }

              const isActive =
                !catDrawerOpen &&
                (link.href === '/'
                  ? pathname === '/'
                  : !link.href.includes('#') && Boolean(pathname?.startsWith(link.href)));

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`relative px-3 py-1.5 rounded-md text-[13.5px] font-bold transition-colors duration-200 overflow-hidden whitespace-nowrap after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:h-[2px] after:bg-gradient-to-r after:from-primary after:to-accent after:transition-all after:duration-300 ${
                    isActive
                      ? 'text-primary after:w-4/5'
                      : 'text-foreground/85 hover:text-primary after:w-0 hover:after:w-4/5'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Right Actions (.nav-actions) */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Exact Theme Switch Slider (☀️ Light left / 🌙 Dark right, primary ring framing active icon) */}
            <label
              className="relative inline-block w-[58px] h-[30px] cursor-pointer shrink-0"
              aria-label="Toggle Theme"
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              <input
                type="checkbox"
                checked={isDark}
                onChange={(e) => setTheme(e.target.checked ? 'dark' : 'light')}
                className="sr-only"
              />
              <span className="absolute inset-0 rounded-full bg-foreground/[0.06] dark:bg-foreground/[0.08] border border-border flex items-center justify-between px-[6px] transition-colors duration-300">
                {/* Sliding Active Ring */}
                <span
                  aria-hidden="true"
                  className={`absolute left-[2px] bottom-[2px] h-[24px] w-[24px] rounded-full border-2 border-primary bg-transparent shadow-[0_0_8px_var(--primary)] z-[2] transition-transform duration-300 ease-out ${
                    isDark ? 'translate-x-[28px]' : 'translate-x-0'
                  }`}
                />
                <span className="z-[1] w-[20px] h-[20px] flex items-center justify-center text-[13px] leading-none select-none">
                  ☀️
                </span>
                <span className="z-[1] w-[20px] h-[20px] flex items-center justify-center text-[13px] leading-none select-none">
                  🌙
                </span>
              </span>
            </label>

            {/* Role-Based Profile Avatar Dropdown (desktop only — mobile uses bottom navbar) or Login Button */}
            {status === 'authenticated' && session?.user ? (
              <div className="hidden md:block">
                <DropdownMenu>
                  <div className="relative group/avatar">
                    <DropdownMenuTrigger asChild>
                      <button
                        type="button"
                        aria-label="Account menu"
                        className="flex items-center p-0.5 rounded-full transition-all cursor-pointer outline-none hover:scale-105"
                      >
                        <div className="h-8 w-8 rounded-full border-2 border-primary/30 overflow-hidden group-hover/avatar:border-primary transition-all">
                          <UserAvatar
                            src={profile?.image || session.user?.image}
                            name={session.user?.name}
                            size={32}
                          />
                        </div>
                      </button>
                    </DropdownMenuTrigger>
                    {/* Hover Name Tooltip */}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2.5 py-1 bg-foreground text-background text-[11px] font-semibold rounded-md whitespace-nowrap opacity-0 group-hover/avatar:opacity-100 transition-opacity duration-200 pointer-events-none z-50 shadow-md">
                      {session.user?.name}
                      <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-foreground rotate-45" />
                    </div>
                  </div>
                  <DropdownMenuContent align="end" className="w-64 mt-2 p-2">
                    <ImpersonationDropdownCard />
                    <DropdownMenuGroup>
                      <DropdownMenuLabel className="font-serif">
                        <div className="flex flex-col">
                          <span>{session.user?.name}</span>
                          <span className="text-xs font-normal text-muted-foreground truncate">
                            {session.user?.email}
                          </span>
                          {profile && (
                            <div className="mt-1.5 flex items-center gap-1.5 bg-primary/10 px-2 py-0.5 rounded-full w-fit border border-primary/20">
                              <Package className="h-3 w-3 text-primary" />
                              <span className="text-[10px] font-bold text-primary">
                                ৳{profile.walletBalance || 0} Tokens
                              </span>
                            </div>
                          )}
                        </div>
                      </DropdownMenuLabel>
                      <DropdownMenuSeparator />

                      {/* Role-Based Navigation */}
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
                      ) : ['admin', 'manager', 'store_manager'].includes(userRole) ? (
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
                      ) : userRole === 'reseller' ? (
                        <>
                          <DropdownMenuItem asChild>
                            <Link prefetch={false} href="/reseller-dashboard" className="cursor-pointer">
                              <LayoutDashboard className="mr-2 h-4 w-4" /> Reseller Dashboard
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem asChild>
                            <Link prefetch={false} href="/reseller/products" className="cursor-pointer">
                              <Store className="mr-2 h-4 w-4" /> My Products
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem asChild>
                            <Link prefetch={false} href="/reseller/orders" className="cursor-pointer">
                              <Truck className="mr-2 h-4 w-4" /> Store Orders
                            </Link>
                          </DropdownMenuItem>
                        </>
                      ) : (
                        <>
                          <DropdownMenuItem asChild>
                            <Link prefetch={false} href="/dashboard" className="cursor-pointer">
                              <LayoutDashboard className="mr-2 h-4 w-4" /> Dashboard
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem asChild>
                            <Link href="/track-order" className="cursor-pointer">
                              <Truck className="mr-2 h-4 w-4" /> Track Order
                            </Link>
                          </DropdownMenuItem>
                        </>
                      )}
                    </DropdownMenuGroup>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={() => handleSignOut()}
                      className="text-destructive cursor-pointer"
                    >
                      <LogOut className="mr-2 h-4 w-4" /> Sign Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ) : (
              <Link
                href="/login"
                className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary text-primary-foreground font-bold text-xs sm:text-sm hover:opacity-90 transition-opacity"
              >
                <User className="h-3.5 w-3.5" />
                <span>Login</span>
              </Link>
            )}

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className="md:hidden inline-flex items-center justify-center h-8 w-8 rounded-full border border-border bg-card/80 text-foreground hover:text-primary transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Desktop 3-Level Cascading Category Hover Drawer (Main -> Sub -> Child) */}
        {catDrawerOpen && mainCategories.length > 0 && (
          <div
            onMouseEnter={openCatDrawer}
            onMouseLeave={scheduleCloseCatDrawer}
            className="hidden md:block max-w-[920px] mx-auto mt-2.5 bg-background/95 dark:bg-card/95 backdrop-blur-xl border border-border rounded-2xl shadow-2xl overflow-hidden pointer-events-auto"
          >
            <div className="grid grid-cols-3 min-h-[300px] max-h-[420px] divide-x divide-border">
              {/* Column 1: Main Categories */}
              <div className="p-3 overflow-y-auto">
                <div className="flex items-center gap-1.5 px-2.5 pb-2 mb-1.5 border-b border-border/60 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                  <LayoutGrid className="h-3.5 w-3.5 text-primary" />
                  <span>Main Categories</span>
                </div>
                <div className="space-y-0.5">
                  {mainCategories.map((cat) => {
                    const hasSubs = (childrenByParent.get(cat._id) || []).length > 0;
                    const isSelected = activeMainId === cat._id;
                    return (
                      <Link
                        key={cat._id}
                        href={`/shop?category=${encodeURIComponent(cat.slug || cat.name)}`}
                        onMouseEnter={() => {
                          setHoveredMainId(cat._id);
                          setHoveredSubId(null);
                        }}
                        onClick={() => setCatDrawerOpen(false)}
                        className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-xs font-semibold transition-colors ${
                          isSelected
                            ? 'bg-primary/10 text-primary'
                            : 'text-foreground/85 hover:bg-muted hover:text-foreground'
                        }`}
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          {cat.image ? (
                            <span className="relative h-6 w-6 rounded-md overflow-hidden shrink-0 bg-muted border border-border/60">
                              <Image
                                src={cat.image}
                                alt={cat.name}
                                fill
                                unoptimized
                                sizes="24px"
                                className="object-cover"
                              />
                            </span>
                          ) : (
                            <span className="h-6 w-6 rounded-md bg-primary/10 text-primary flex items-center justify-center text-[10px] font-bold uppercase shrink-0">
                              {cat.name.slice(0, 2)}
                            </span>
                          )}
                          <span className="truncate">{cat.name}</span>
                        </span>
                        {hasSubs && (
                          <ChevronRight
                            className={`h-3.5 w-3.5 shrink-0 transition-transform ${
                              isSelected ? 'translate-x-0.5 text-primary' : 'text-muted-foreground'
                            }`}
                          />
                        )}
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Column 2: Sub Categories */}
              <div className="p-3 overflow-y-auto bg-muted/20">
                <div className="flex items-center justify-between px-2.5 pb-2 mb-1.5 border-b border-border/60">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground truncate">
                    {activeMain ? activeMain.name : 'Sub Categories'}
                  </span>
                  {activeMain && (
                    <Link
                      href={`/shop?category=${encodeURIComponent(activeMain.slug || activeMain.name)}`}
                      onClick={() => setCatDrawerOpen(false)}
                      className="inline-flex items-center gap-0.5 text-[11px] font-bold text-primary hover:underline shrink-0"
                    >
                      <span>All</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  )}
                </div>

                {subCategories.length > 0 ? (
                  <div className="space-y-0.5">
                    {subCategories.map((sub) => {
                      const hasChildren = (childrenByParent.get(sub._id) || []).length > 0;
                      const isSelected = activeSubId === sub._id;
                      return (
                        <Link
                          key={sub._id}
                          href={`/shop?category=${encodeURIComponent(sub.slug || sub.name)}`}
                          onMouseEnter={() => setHoveredSubId(sub._id)}
                          onClick={() => setCatDrawerOpen(false)}
                          className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-xs font-semibold transition-colors ${
                            isSelected
                              ? 'bg-primary/10 text-primary'
                              : 'text-foreground/85 hover:bg-muted hover:text-foreground'
                          }`}
                        >
                          <span className="truncate">{sub.name}</span>
                          {hasChildren && (
                            <ChevronRight
                              className={`h-3.5 w-3.5 shrink-0 transition-transform ${
                                isSelected ? 'translate-x-0.5 text-primary' : 'text-muted-foreground'
                              }`}
                            />
                          )}
                        </Link>
                      );
                    })}
                  </div>
                ) : (
                  <div className="h-[220px] flex flex-col items-center justify-center text-center px-4 text-xs text-muted-foreground gap-2">
                    <p>No sub-categories under {activeMain?.name}</p>
                    {activeMain && (
                      <Link
                        href={`/shop?category=${encodeURIComponent(activeMain.slug || activeMain.name)}`}
                        onClick={() => setCatDrawerOpen(false)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-primary text-primary-foreground text-[11px] font-bold hover:opacity-90"
                      >
                        <span>Browse {activeMain.name}</span>
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    )}
                  </div>
                )}
              </div>

              {/* Column 3: Child Categories */}
              <div className="p-3 overflow-y-auto bg-muted/35">
                <div className="flex items-center justify-between px-2.5 pb-2 mb-1.5 border-b border-border/60">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground truncate">
                    {activeSub ? activeSub.name : 'Child Categories'}
                  </span>
                  {activeSub && (
                    <Link
                      href={`/shop?category=${encodeURIComponent(activeSub.slug || activeSub.name)}`}
                      onClick={() => setCatDrawerOpen(false)}
                      className="inline-flex items-center gap-0.5 text-[11px] font-bold text-primary hover:underline shrink-0"
                    >
                      <span>All</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  )}
                </div>

                {childCategories.length > 0 ? (
                  <div className="space-y-0.5">
                    {childCategories.map((child) => (
                      <Link
                        key={child._id}
                        href={`/shop?category=${encodeURIComponent(child.slug || child.name)}`}
                        onClick={() => setCatDrawerOpen(false)}
                        className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-xs font-semibold text-foreground/85 hover:bg-primary/10 hover:text-primary transition-colors"
                      >
                        <span className="truncate">{child.name}</span>
                        <ArrowRight className="h-3 w-3 opacity-60 shrink-0" />
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="h-[220px] flex flex-col items-center justify-center text-center px-4 text-xs text-muted-foreground gap-2">
                    <p>
                      {activeSub
                        ? `Explore all products in ${activeSub.name}`
                        : 'Hover a sub-category to view child categories'}
                    </p>
                    {activeSub && (
                      <Link
                        href={`/shop?category=${encodeURIComponent(activeSub.slug || activeSub.name)}`}
                        onClick={() => setCatDrawerOpen(false)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-primary text-primary-foreground text-[11px] font-bold hover:opacity-90"
                      >
                        <span>View Products</span>
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Mobile Floating Dropdown */}
        {mobileOpen && (
          <div className="md:hidden max-w-[920px] mx-auto mt-2 bg-background/95 dark:bg-card/95 backdrop-blur-md border border-border rounded-2xl shadow-xl p-3 flex flex-col gap-1 pointer-events-auto max-h-[75vh] overflow-y-auto">
            {NAV_LINKS.map((link) => {
              if (link.isCategories) {
                return (
                  <div key={link.label} className="rounded-xl">
                    <button
                      type="button"
                      onClick={() => setMobileCatsOpen((prev) => !prev)}
                      className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-bold text-foreground hover:bg-muted hover:text-primary transition-colors cursor-pointer"
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          mobileCatsOpen ? 'rotate-180 text-primary' : ''
                        }`}
                      />
                    </button>

                    {mobileCatsOpen && mainCategories.length > 0 && (
                      <div className="pl-3 pr-1 pb-2 space-y-1">
                        {mainCategories.map((main) => {
                          const subs = childrenByParent.get(main._id) || [];
                          const isMainOpen = mobileExpandedMain === main._id;
                          return (
                            <div key={main._id}>
                              <div className="flex items-center justify-between rounded-lg hover:bg-muted/70">
                                <Link
                                  href={`/shop?category=${encodeURIComponent(main.slug || main.name)}`}
                                  onClick={() => setMobileOpen(false)}
                                  className="flex-1 px-2.5 py-2 text-xs font-semibold text-foreground/90"
                                >
                                  {main.name}
                                </Link>
                                {subs.length > 0 && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setMobileExpandedMain(isMainOpen ? null : main._id)
                                    }
                                    className="p-2 text-muted-foreground hover:text-primary cursor-pointer"
                                    aria-label={`Expand ${main.name}`}
                                  >
                                    <ChevronDown
                                      className={`h-3.5 w-3.5 transition-transform ${
                                        isMainOpen ? 'rotate-180 text-primary' : ''
                                      }`}
                                    />
                                  </button>
                                )}
                              </div>

                              {isMainOpen && subs.length > 0 && (
                                <div className="pl-3 border-l border-border ml-2.5 space-y-0.5">
                                  {subs.map((sub) => {
                                    const childs = childrenByParent.get(sub._id) || [];
                                    const isSubOpen = mobileExpandedSub === sub._id;
                                    return (
                                      <div key={sub._id}>
                                        <div className="flex items-center justify-between rounded-lg hover:bg-muted/70">
                                          <Link
                                            href={`/shop?category=${encodeURIComponent(sub.slug || sub.name)}`}
                                            onClick={() => setMobileOpen(false)}
                                            className="flex-1 px-2 py-1.5 text-xs font-medium text-muted-foreground hover:text-primary"
                                          >
                                            {sub.name}
                                          </Link>
                                          {childs.length > 0 && (
                                            <button
                                              type="button"
                                              onClick={() =>
                                                setMobileExpandedSub(isSubOpen ? null : sub._id)
                                              }
                                              className="p-1.5 text-muted-foreground hover:text-primary cursor-pointer"
                                              aria-label={`Expand ${sub.name}`}
                                            >
                                              <ChevronDown
                                                className={`h-3 w-3 transition-transform ${
                                                  isSubOpen ? 'rotate-180 text-primary' : ''
                                                }`}
                                              />
                                            </button>
                                          )}
                                        </div>

                                        {isSubOpen && childs.length > 0 && (
                                          <div className="pl-3 border-l border-border/70 ml-2 space-y-0.5">
                                            {childs.map((child) => (
                                              <Link
                                                key={child._id}
                                                href={`/shop?category=${encodeURIComponent(child.slug || child.name)}`}
                                                onClick={() => setMobileOpen(false)}
                                                className="block px-2 py-1.5 text-[11px] text-muted-foreground hover:text-primary"
                                              >
                                                {child.name}
                                              </Link>
                                            ))}
                                          </div>
                                        )}
                                      </div>
                                    );
                                  })}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3.5 py-2.5 rounded-xl text-sm font-bold text-foreground hover:bg-muted hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="border-t border-border mt-1 pt-1">
              <Link
                href={accountHref}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-sm font-bold text-primary hover:bg-muted transition-colors"
              >
                <User className="h-4 w-4" />
                <span>{session?.user ? 'Dashboard' : 'Login'}</span>
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Top spacer for standard inner pages so content doesn't sit behind the fixed floating pill */}
      {!isFullBleedTopPage && <div className="h-20" aria-hidden="true" />}
    </>
  );
}
