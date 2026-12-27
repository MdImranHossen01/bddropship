import Footer from '@/components/layout/Footer';
import { FloatingPillNavbar, type FloatingNavCategory } from '@/components/layout/FloatingPillNavbar';
import { getCachedSettings, getCachedCategories } from '@/lib/data-fetching';
import { ScrollToTop } from '@/components/layout/ScrollToTop';
import { MobileBottomNavbar } from '@/components/layout/MobileBottomNavbar';
import { FloatingActions } from '@/components/layout/FloatingActions';
import { StorefrontLiveChatWidget } from '@/components/chat/StorefrontLiveChatWidget';
import SubscriptionBlocker from '../components/SubscriptionBlocker';

export default async function PublicLayout({ children }: { children: React.ReactNode }) {

  let settings = null;
  let navCategories: FloatingNavCategory[] = [];
  try {
    const [fetchedSettings, fetchedCats] = await Promise.all([
      getCachedSettings(),
      getCachedCategories(),
    ]);
    settings = fetchedSettings;
    navCategories = (Array.isArray(fetchedCats) ? fetchedCats : []).map((c: any) => ({
      _id: String(c._id),
      name: c.name || '',
      slug: c.slug || '',
      image: c.image || '',
      parentId: c.parentCategory
        ? typeof c.parentCategory === 'object'
          ? String(c.parentCategory._id || '')
          : String(c.parentCategory)
        : null,
    }));
  } catch (error) {
    console.error('Failed to fetch settings/categories:', error);
  }

  const sub = settings?.saasSubscription;
  const isExpired = sub ? (sub.status !== 'Active' || (sub.expiryDate && new Date(sub.expiryDate).getTime() < Date.now())) : false;
  const storeName = settings?.brandName || process.env.NEXT_PUBLIC_STORE_NAME || 'BD Dropship';

  const ui = {
    layout: settings?.uiTemplates?.layout || 'v1',
    footer: settings?.uiTemplates?.footer || 'v1',
  };

  return (
    <>
      {isExpired && <SubscriptionBlocker brandName={storeName} />}
      <FloatingPillNavbar brandName={storeName} categories={navCategories} />
      <main className="flex-1">{children}</main>
      <div className="pb-16 md:pb-0">
        <Footer style={ui.footer} />
      </div>
      <ScrollToTop />
      {settings?.messagingConfig?.enabled && settings?.messagingConfig?.websiteLiveChat && (
        <StorefrontLiveChatWidget
          brandName={storeName}
          welcomeMessage={settings?.messagingConfig?.welcomeMessage}
          pusherKey={settings?.messagingConfig?.pusherKey}
          pusherCluster={settings?.messagingConfig?.pusherCluster}
          supportOnline={settings?.messagingConfig?.supportOnline}
          side="right"
        />
      )}
      <MobileBottomNavbar />
      <FloatingActions />
    </>
  );
}

