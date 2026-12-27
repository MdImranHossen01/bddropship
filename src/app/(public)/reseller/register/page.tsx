'use client';

import React, { Suspense, useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { EmbeddedResellerRegisterForm } from '@/components/reseller-program/EmbeddedResellerRegisterForm';

const VALID_PLANS = new Set(['1-month', '6-months', '1-year']);

function ResellerRegisterContent() {
  const searchParams = useSearchParams();
  const planParam = searchParams.get('plan');
  const initialPlan = planParam && VALID_PLANS.has(planParam) ? planParam : '1-year';
  const [selectedPlanId, setSelectedPlanId] = useState<string>(initialPlan);

  useEffect(() => {
    if (planParam && VALID_PLANS.has(planParam)) {
      setSelectedPlanId(planParam);
    }
  }, [planParam]);

  return (
    <EmbeddedResellerRegisterForm
      selectedPlanId={selectedPlanId}
      onSelectPlanId={setSelectedPlanId}
    />
  );
}

export default function ResellerRegisterPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a0033] via-[#2d0052] to-[#0f001f] text-slate-100 pt-24 pb-12 sm:pt-28 sm:pb-16 px-4 relative overflow-hidden">
      {/* Subtle Ambient Background Glows */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-pink-600/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <Suspense
          fallback={
            <div className="py-24 text-center text-sm text-purple-200/80">
              রেজিস্ট্রেশন ফর্ম লোড হচ্ছে...
            </div>
          }
        >
          <ResellerRegisterContent />
        </Suspense>
      </div>
    </div>
  );
}
