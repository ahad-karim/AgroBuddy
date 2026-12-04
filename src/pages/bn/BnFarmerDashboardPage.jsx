import React from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../../hooks/usePageMeta';

export default function BnFarmerDashboardPage() {
  usePageMeta({ title: 'কৃষিলিংক এআই — কৃষক ড্যাশবোর্ড', lang: 'bn', isBangla: true });

  return (
    <div
      className="min-h-[884px] max-w-[390px] mx-auto bg-surface flex flex-col relative"
      data-stitch-vh="min-h-[884px]===min-h-screen"
    >
      {/* Top Bar */}
      <header className="px-lg pt-xl pb-md flex items-center justify-between gap-sm">
        <div className="flex items-center gap-sm">
          <img
            src="https://lh3.googleusercontent.com/aida/ALJJyrDyJapcT_FejDAeMzoSzOpe0h0gamkfcRdOiKbFz34eyGzRtMRTpsoDEZ0kOS7Llg5iMpYCQoAQD3dbbXb5rZe4aa1TazmuS21VWmFv07Fi4bAbCtgWEl5tvYnFoUcJkiWLF4xOyDbm4YTEHPHjkBysngkYfzAPJMWOXnHf-dn1aQzi3G42eBA6Zmw9FfKFnjT26suwsctaZXJaSR0HIm9NgriS_sIKwPs0KDLsq5yvxM7nwMqAWCTzGVvgNw"
            alt="আব্দুল করিম"
            className="w-11 h-11 rounded-full object-cover border border-outline-variant"
          />
          <div className="flex flex-col">
            <h1 className="font-headline text-title-md text-on-surface" data-design-text-token="title-md">
              স্বাগতম, আব্দুল করিম
            </h1>
            <span className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
              কৃষক আইডি #৪০৯ • বগুড়া
            </span>
          </div>
        </div>
        <button
          type="button"
          aria-label="বিজ্ঞপ্তি"
          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface shadow-sm"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            notifications
          </span>
        </button>
      </header>

      {/* Main */}
      <main className="flex-1 px-lg pb-nav-clearance flex flex-col gap-lg">
        {/* Financial & Credit Summary Card */}
        <section className="bg-primary text-on-primary rounded-2xl p-lg shadow-sm flex items-center justify-between gap-md">
          <div className="flex flex-col gap-sm">
            <div className="flex flex-col">
              <span className="font-label text-label-sm text-primary-container" data-design-text-token="label-sm">
                মোট ফসল বিক্রি আয়
              </span>
              <span className="font-headline text-headline-lg text-on-primary" data-design-text-token="headline-lg">
                ৳১,৪২,৫০০
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-body text-body-sm text-primary-container" data-design-text-token="body-sm">
                পরবর্তী বিকাশ পেমেন্ট
              </span>
              <span className="font-label text-label-md text-accent" data-design-text-token="label-md">
                ৳১৫,৩০০ (প্রক্রিয়াধীন)
              </span>
            </div>
          </div>

          <div className="flex flex-col items-center gap-xs shrink-0">
            <div className="relative w-20 h-20 flex items-center justify-center">
              <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80" aria-hidden="true">
                <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="7" />
                <circle
                  cx="40"
                  cy="40"
                  r="34"
                  fill="none"
                  stroke="#F4A261"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray="213.6"
                  strokeDashoffset="21.3"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-headline text-title-md text-on-primary leading-none" data-design-text-token="title-md">
                  ৮১০
                </span>
                <span className="font-label text-label-sm text-primary-container" data-design-text-token="label-sm">
                  /৯০০
                </span>
              </div>
            </div>
            <span className="font-label text-label-sm text-primary-container text-center" data-design-text-token="label-sm">
              ৳৩০,০০০ যোগ্য
            </span>
          </div>
        </section>

        {/* Quick Action Row */}
        <section className="grid grid-cols-2 gap-md items-stretch">
          <Link to="/bn-ai-scanner" className="h-full bg-accent text-on-accent rounded-lg p-md shadow-sm flex flex-col justify-between gap-sm">
            <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
              photo_camera
            </span>
            <div className="flex flex-col">
              <span className="font-title text-title-md" data-design-text-token="title-md">
                এআই দিয়ে ফসল স্ক্যান
              </span>
              <span className="font-body text-body-sm" data-design-text-token="body-sm">
                রোগ বা মান যাচাই করুন
              </span>
            </div>
          </Link>

          <Link
            to="/bn-ngo"
            className="h-full bg-secondary-container text-on-secondary-container rounded-lg p-md border border-secondary/30 shadow-sm flex flex-col justify-between gap-sm"
          >
            <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
              account_balance_wallet
            </span>
            <div className="flex flex-col">
              <span className="font-title text-title-md" data-design-text-token="title-md">
                ক্ষুদ্রঋণের আবেদন
              </span>
              <span className="font-body text-body-sm" data-design-text-token="body-sm">
                সহজ শর্তে এনজিও ঋণ
              </span>
            </div>
          </Link>
        </section>

        {/* Active Micro-Loan Status Card */}
        <section className="bg-surface-container-lowest rounded-lg p-lg border border-outline-variant shadow-sm flex flex-col gap-sm">
          <div className="flex items-center justify-between">
            <h2 className="font-title text-title-md text-on-surface" data-design-text-token="title-md">
              চলমান ঋণ: ৳১৫,০০০
            </h2>
            <span
              className="font-label text-label-sm text-on-secondary-container bg-secondary-container px-sm py-xs rounded-full"
              data-design-text-token="label-sm"
            >
              ব্র্যাক পার্টনার
            </span>
          </div>
          <div className="flex items-center justify-between font-label text-label-sm text-on-surface-variant">
            <span data-design-text-token="label-sm">পরিশোধের অগ্রগতি</span>
            <span className="text-primary" data-design-text-token="label-sm">
              ৬০% পরিশোধিত
            </span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-surface-container-high overflow-hidden">
            <div className="h-full w-[60%] rounded-full bg-secondary" />
          </div>
          <span className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
            পরবর্তী কিস্তি: ৳১,৫০০ (১৫ ডিসেম্বর)
          </span>
        </section>

        {/* Recent Hub Deliveries List */}
        <section className="flex flex-col gap-sm">
          <h2 className="font-title text-title-md text-on-surface" data-design-text-token="title-md">
            সাম্প্রতিক হাব জমা
          </h2>
          <div className="bg-surface-container-lowest rounded-lg p-md border border-outline-variant shadow-sm flex items-center justify-between gap-sm">
            <div className="flex flex-col">
              <span className="font-title text-title-md text-on-surface" data-design-text-token="title-md">
                ৪৫০ কেজি লাল আলু • গ্রেড এ
              </span>
              <span className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
                রংপুর হাব থেকে যাচাইকৃত
              </span>
            </div>
            <span className="font-label text-label-lg text-on-secondary-container shrink-0" data-design-text-token="label-lg">
              +৳১৫,৩০০
            </span>
          </div>
        </section>
      </main>

      {/* Floating Bottom Nav (Farmer Role Bangla) */}
      <nav
        aria-label="কৃষক মেনু"
        className="fixed bottom-lg left-lg right-lg z-50 mx-auto max-w-[358px] rounded-full bg-surface-container-lowest/90 backdrop-blur-md border border-outline-variant shadow-lg px-sm py-xs"
      >
        <ul className="grid grid-cols-5 items-center">
          <li>
            <Link
              to="/bn-farmer"
              aria-current="page"
              className="flex flex-col items-center justify-center gap-0.5 py-xs rounded-full bg-primary-container text-primary"
            >
              <span
                className="material-symbols-outlined text-title-lg"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                agriculture
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                খামার
              </span>
            </Link>
          </li>
          <li>
            <Link to="/bn-ai-scanner" className="flex flex-col items-center justify-center gap-0.5 py-xs rounded-full text-on-surface-variant">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                qr_code_scanner
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                স্ক্যান
              </span>
            </Link>
          </li>
          <li>
            <Link to="/bn-ngo" className="flex flex-col items-center justify-center gap-0.5 py-xs rounded-full text-on-surface-variant">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                account_balance
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                ঋণ
              </span>
            </Link>
          </li>
          <li>
            <Link to="/bn-hub" className="flex flex-col items-center justify-center gap-0.5 py-xs rounded-full text-on-surface-variant">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                warehouse
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                হাব
              </span>
            </Link>
          </li>
          <li>
            <Link to="/bn-login" className="flex flex-col items-center justify-center gap-0.5 py-xs rounded-full text-on-surface-variant">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                person
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                প্রোফাইল
              </span>
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
