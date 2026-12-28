import { Metadata } from 'next';
import { getCachedResellerProgram } from '@/lib/data-fetching';
import ResellerProgramClient from './ResellerProgramClient';

// SSG / ISR configuration
export const revalidate = 31536000; // 1 year; updated instantly on-demand via revalidateTag('reseller-program')

export async function generateMetadata(): Promise<Metadata> {
  const data = await getCachedResellerProgram();
  return {
    title: data?.hero?.badgeText
      ? `${data.hero.badgeText} | BD Drop Ship রিসেলার প্রোগ্রাম`
      : 'BD Drop Ship রিসেলার প্রোগ্রাম - নিজের কোনো ইনভেস্টমেন্ট ছাড়াই শুরু করুন ই-কমার্স ব্যবসা',
    description:
      data?.hero?.subheading ||
      'কোনো ইনভেস্টমেন্ট এবং প্রোডাক্ট স্টক ছাড়া নিজের ই-কমার্স ও ড্রপশিপিং ব্যবসা শুরু করুন। রেডি স্টক প্রোডাক্ট, অটো কুরিয়ার ও ফ্রি Server-Side Tracking সহ।',
  };
}

export default async function ResellerProgramPage() {
  const initialData = await getCachedResellerProgram();

  return <ResellerProgramClient initialData={initialData} />;
}
