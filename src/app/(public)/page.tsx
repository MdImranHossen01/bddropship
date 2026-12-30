/* eslint-disable @typescript-eslint/no-explicit-any */
import { Metadata } from 'next';
import Script from 'next/script';

import {
  DropbazarHomePage,
  type DropbazarCategoryItem,
} from '@/components/dropbazar/DropbazarHomePage';
import {
  getCachedBanners,
  getCachedSettings,
  getCachedCategories,
} from '@/lib/data-fetching';
import { generateOrganizationSchema } from '@/lib/seo';

const sanitizeForScript = (json: any) => {
  return JSON.stringify(json).replace(/</g, '\\u003c').replace(/>/g, '\\u003e');
};

export const revalidate = 31536000;

export async function generateMetadata(): Promise<Metadata> {
  const [settings, banners] = await Promise.all([
    getCachedSettings(),
    getCachedBanners(),
  ]);

  const brandName = settings?.brandName || process.env.NEXT_PUBLIC_STORE_NAME || 'BD Dropship';
  const metaTitle = settings?.metaTitle || `${brandName} — বাংলাদেশের বিশ্বস্ত ড্রপশিপিং প্ল্যাটফর্ম`;
  const description =
    settings?.metaDescription ||
    settings?.siteDescription ||
    `কোন প্রকার পুঁজি বা ইনভেস্ট ছাড়াই ফ্রি'তে রেজিস্ট্রেশন করে ঘরে বসে বিজনেস করুন ${brandName}-এর মাধ্যমে।`;
  const ogImage = banners?.[0]?.image || settings?.logoUrl || '';

  const rawSiteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.NEXT_PUBLIC_APP_URL ||
    process.env.NEXT_PUBLIC_ROOT_DOMAIN ||
    process.env.NEXTAUTH_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : 'http://localhost:3000');
  const baseUrl = rawSiteUrl.startsWith('http') ? rawSiteUrl : `https://${rawSiteUrl}`;

  return {
    title: {
      default: metaTitle,
      template: `%s | ${brandName}`,
    },
    description,
    openGraph: {
      title: brandName,
      description,
      url: baseUrl,
      siteName: brandName,
      images: ogImage ? [ogImage] : [],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: brandName,
      description,
      images: ogImage ? [ogImage] : [],
    },
    metadataBase: new URL(baseUrl),
  };
}

export default async function Home() {
  const [settings, categories] = await Promise.all([
    getCachedSettings(),
    getCachedCategories(),
  ]);

  const brandName = settings?.brandName || process.env.NEXT_PUBLIC_STORE_NAME || 'BD Dropship';

  const mappedCategories: DropbazarCategoryItem[] = (Array.isArray(categories) ? categories : [])
    .filter((c: any) => !c.parentCategory && c.isActive !== false)
    .map((c: any) => ({
      _id: String(c._id),
      name: c.name || '',
      slug: c.slug || '',
      image: c.image || '',
    }));

  const orgSchema = settings ? await generateOrganizationSchema(settings) : null;

  return (
    <>
      {orgSchema && (
        <Script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: sanitizeForScript(orgSchema) }}
        />
      )}
      <DropbazarHomePage
        brandName={brandName}
        categories={mappedCategories}
      />
    </>
  );
}
