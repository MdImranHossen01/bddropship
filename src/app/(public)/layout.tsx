import { DropbazarNavbar } from '@/components/dropbazar/DropbazarNavbar';
import { DropbazarFooter } from '@/components/dropbazar/DropbazarFooter';
import { getCachedSettings } from '@/lib/data-fetching';
import { ScrollToTop } from '@/components/layout/ScrollToTop';
import { FloatingActions } from '@/components/layout/FloatingActions';
import SubscriptionBlocker from '../components/SubscriptionBlocker';

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  let settings = null;
  try {
    settings = await getCachedSettings();
  } catch (error) {
    console.error('Failed to fetch settings:', error);
  }

  const sub = settings?.saasSubscription;
  const isExpired = sub
    ? sub.status !== 'Active' || (sub.expiryDate && new Date(sub.expiryDate).getTime() < Date.now())
    : false;
  const storeName = settings?.brandName || process.env.NEXT_PUBLIC_STORE_NAME || 'BD Dropship';

  return (
    <div
      className="dropbazar-shell flex min-h-screen flex-col"
      style={{ background: 'var(--db-bg-grad)' }}
    >
      {isExpired && <SubscriptionBlocker brandName={storeName} />}
      <DropbazarNavbar brandName={storeName} />
      <main className="flex-1">{children}</main>
      <DropbazarFooter brandName={storeName} />
      <ScrollToTop />
      <FloatingActions />
    </div>
  );
}
