import React from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';

const PAGE_GROUPS = [
  {
    group: 'Core Ecosystem (8 Pages)',
    pages: [
      { path: '/home', name: 'Home', source: 'home/code.html' },
      { path: '/login', name: 'Login & Role Selection', source: 'login_role_selection/code.html' },
      { path: '/farmer-passbook', name: 'Farmer Digital Passbook', source: 'farmer_digital_passbook/code.html' },
      { path: '/ngo-portal', name: 'NGO Microfinance Portal', source: 'ngo_microfinance_portal/code.html' },
      { path: '/buyer-marketplace', name: 'Direct B2B Market', source: 'direct_b2b_market/code.html' },
      { path: '/buyer-checkout', name: 'B2B Bulk Checkout', source: 'b2b_bulk_checkout/code.html' },
      { path: '/ai-scanner', name: 'AI Crop Doctor & Grader', source: 'ai_crop_scanner/code.html' },
      { path: '/grading-hub', name: 'Rangpur Collection Hub #04', source: 'grading_collection_hub/code.html' },
    ],
  },
  {
    group: 'English Role Flow (7 Pages)',
    pages: [
      { path: '/en-home', name: 'Public Landing', source: 'en_public_landing/code.html' },
      { path: '/en-login', name: 'Role Login', source: 'en_role_login/code.html' },
      { path: '/en-farmer', name: 'Farmer Dashboard', source: 'en_farmer_dashboard/code.html' },
      { path: '/en-ngo', name: 'NGO Credit Portal', source: 'en_ngo_credit_portal/code.html' },
      { path: '/en-buyer', name: 'B2B Wholesale Hub', source: 'en_b2b_wholesale_hub/code.html' },
      { path: '/en-ai-scanner', name: 'AI Crop Doctor & Grader', source: 'en_ai_crop_scanner/code.html' },
      { path: '/en-hub', name: 'Rangpur Hub #04', source: 'en_hub_operator/code.html' },
    ],
  },
  {
    group: 'Bangla Flow — বাংলা (7 Pages)',
    pages: [
      { path: '/bn-home', name: 'হোম (Home)', source: 'bn_1/code.html' },
      { path: '/bn-login', name: 'লগইন (Login)', source: 'bn_2/code.html' },
      { path: '/bn-farmer', name: 'কৃষক ড্যাশবোর্ড (Farmer Dashboard)', source: 'bn_3/code.html' },
      { path: '/bn-ngo', name: 'এনজিও ক্ষুদ্রঋণ পোর্টাল (NGO Portal)', source: 'bn_4/code.html' },
      { path: '/bn-buyer', name: 'পাইকারি কৃষি বাজার (B2B Market)', source: 'bn_5/code.html' },
      { path: '/bn-ai-scanner', name: 'এআই ফসল ডাক্তার ও গ্রেডার (AI Scanner)', source: 'bn_6/code.html' },
      { path: '/bn-hub', name: 'রংপুর কালেকশন হাব #০৪ (Hub Operator)', source: 'bn_7/code.html' },
    ],
  },
];

export default function SitemapPage() {
  usePageMeta({ title: 'KrishiLink AI — All 22 Pages', lang: 'en', isBangla: false });

  return (
    <div className="min-h-screen max-w-[390px] mx-auto bg-surface px-lg py-xl flex flex-col gap-lg">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="font-headline text-headline-md text-primary">KrishiLink AI Directory</h1>
          <p className="font-body text-body-sm text-on-surface-variant">All 22 Stitch Pages</p>
        </div>
        <Link
          to="/home"
          className="px-md py-xs rounded-full bg-primary text-on-primary font-label text-label-sm"
        >
          Open App
        </Link>
      </header>

      <main className="flex flex-col gap-lg">
        {PAGE_GROUPS.map((section) => (
          <section key={section.group} className="flex flex-col gap-sm">
            <h2 className="font-title text-title-md text-on-surface">{section.group}</h2>
            <div className="bg-surface-container-lowest rounded-lg border border-outline-variant divide-y divide-outline-variant shadow-sm">
              {section.pages.map((page) => (
                <Link
                  key={page.path}
                  to={page.path}
                  className="p-md flex items-center justify-between hover:bg-surface-container-low transition-colors duration-state-change"
                >
                  <div className="flex flex-col">
                    <span className="font-title text-title-md text-on-surface">{page.name}</span>
                    <span className="font-mono text-mono-sm text-on-surface-variant">{page.path}</span>
                  </div>
                  <span className="material-symbols-outlined text-primary text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}
