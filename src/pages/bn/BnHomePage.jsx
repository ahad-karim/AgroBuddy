import React from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../../hooks/usePageMeta';

export default function BnHomePage() {
  usePageMeta({ title: 'কৃষিলিংক এআই — হোম', lang: 'bn', isBangla: true });

  return (
    <div
      className="min-h-[884px] max-w-[390px] mx-auto bg-surface flex flex-col relative"
      data-stitch-vh="min-h-[884px]===min-h-screen"
    >
      {/* Top Header */}
      <header className="px-lg pt-xl pb-md flex items-center justify-between gap-sm">
        <div className="flex items-center gap-sm">
          <div className="w-9 h-9 rounded-md bg-primary text-on-primary flex items-center justify-center shadow-sm">
            <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
              eco
            </span>
          </div>
          <span className="font-headline text-title-lg text-primary" data-design-text-token="title-lg">
            কৃষিলিংক এআই
          </span>
        </div>
        <div className="flex items-center gap-xs">
          <Link
            to="/en-home"
            className="inline-flex items-center px-md py-xs rounded-full bg-surface-container-lowest border border-outline-variant font-label text-label-sm text-primary shadow-sm"
          >
            <span data-design-text-token="label-sm">English</span>
          </Link>
          <Link
            to="/bn-login"
            className="inline-flex items-center px-md py-xs rounded-full bg-primary text-on-primary font-label text-label-md shadow-sm"
          >
            <span data-design-text-token="label-md">লগইন</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-lg pb-nav-clearance flex flex-col gap-lg">
        {/* Hero Card */}
        <section className="bg-surface-container-lowest rounded-2xl p-xl border border-outline-variant shadow-sm flex flex-col gap-md">
          <span
            className="self-start inline-flex items-center gap-xs px-md py-xs rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm"
            data-design-text-token="label-sm"
          >
            মধ্যস্বত্বভোগী মুক্ত • সরাসরি বাজার
          </span>
          <h1 className="font-display text-display-lg-mobile text-on-surface text-balance" data-design-text-token="display-lg-mobile">
            ন্যায্য ফসল, সরাসরি বাজার, এআই প্রযুক্তিতে।
          </h1>
          <p className="font-body text-body-md text-on-surface-variant text-pretty" data-design-text-token="body-md">
            বাংলাদেশের কৃষকদের সরাসরি গ্রেডিং হাব, ক্ষুদ্রঋণ এবং পাইকারি ক্রেতাদের সাথে যুক্ত করছি।
          </p>
          <div className="grid grid-cols-2 gap-sm pt-xs">
            <Link
              to="/bn-buyer"
              className="inline-flex items-center justify-center px-sm py-md rounded-md bg-accent text-on-accent font-label text-label-md text-center shadow-sm"
            >
              <span data-design-text-token="label-md">বাজার দেখুন</span>
            </Link>
            <Link
              to="/bn-ai-scanner"
              className="inline-flex items-center justify-center px-sm py-md rounded-md bg-surface-container-lowest text-primary border border-primary font-label text-label-md text-center"
            >
              <span data-design-text-token="label-md">ফসল স্ক্যান করুন</span>
            </Link>
          </div>
        </section>

        {/* Live Impact Strip */}
        <section className="grid grid-cols-3 gap-sm items-stretch">
          <article className="h-full bg-surface-container-lowest rounded-lg p-md border border-outline-variant shadow-sm flex flex-col justify-between gap-xs">
            <span className="font-headline text-title-md text-primary" data-design-text-token="title-md">
              ৳১.৮ কোটি+
            </span>
            <span className="font-body text-body-sm text-on-surface-variant leading-tight" data-design-text-token="body-sm">
              কৃষক আয়
            </span>
          </article>
          <article className="h-full bg-surface-container-lowest rounded-lg p-md border border-outline-variant shadow-sm flex flex-col justify-between gap-xs">
            <span className="font-headline text-title-md text-primary" data-design-text-token="title-md">
              ৪২টি
            </span>
            <span className="font-body text-body-sm text-on-surface-variant leading-tight" data-design-text-token="body-sm">
              সক্রিয় হাব
            </span>
          </article>
          <article className="h-full bg-surface-container-lowest rounded-lg p-md border border-outline-variant shadow-sm flex flex-col justify-between gap-xs">
            <span className="font-headline text-title-md text-primary" data-design-text-token="title-md">
              ৯৮.৫%
            </span>
            <span className="font-body text-body-sm text-on-surface-variant leading-tight" data-design-text-token="body-sm">
              ঋণ পরিশোধ
            </span>
          </article>
        </section>

        {/* Platform Overview (2x2 Bento Grid) */}
        <section className="grid grid-cols-2 gap-md items-stretch">
          <Link to="/bn-ai-scanner" className="h-full bg-surface-container-lowest rounded-lg p-md border border-outline-variant shadow-sm flex flex-col justify-between gap-sm">
            <div className="w-9 h-9 rounded-md bg-secondary-container text-on-secondary-container flex items-center justify-center">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                qr_code_scanner
              </span>
            </div>
            <div className="flex flex-col gap-xs">
              <h2 className="font-title text-title-md text-on-surface" data-design-text-token="title-md">
                এআই ফসল ডাক্তার
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
                তাৎক্ষণিক রোগ নির্ণয় ও মান যাচাই।
              </p>
            </div>
          </Link>

          <Link to="/bn-ngo" className="h-full bg-surface-container-lowest rounded-lg p-md border border-outline-variant shadow-sm flex flex-col justify-between gap-sm">
            <div className="w-9 h-9 rounded-md bg-accent-container text-on-accent-container flex items-center justify-center">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                account_balance
              </span>
            </div>
            <div className="flex flex-col gap-xs">
              <h2 className="font-title text-title-md text-on-surface" data-design-text-token="title-md">
                এনজিও ক্ষুদ্রঋণ
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
                জামানত ছাড়াই সহজ ঋণ সুবিধা।
              </p>
            </div>
          </Link>

          <Link to="/bn-hub" className="h-full bg-surface-container-lowest rounded-lg p-md border border-outline-variant shadow-sm flex flex-col justify-between gap-sm">
            <div className="w-9 h-9 rounded-md bg-primary-container text-on-primary-container flex items-center justify-center">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                warehouse
              </span>
            </div>
            <div className="flex flex-col gap-xs">
              <h2 className="font-title text-title-md text-on-surface" data-design-text-token="title-md">
                স্মার্ট গ্রেডিং হাব
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
                ডিজিটাল ওজন ও শীতাতপ পরিবহন।
              </p>
            </div>
          </Link>

          <Link to="/bn-buyer" className="h-full bg-surface-container-lowest rounded-lg p-md border border-outline-variant shadow-sm flex flex-col justify-between gap-sm">
            <div className="w-9 h-9 rounded-md bg-secondary-container text-on-secondary-container flex items-center justify-center">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                storefront
              </span>
            </div>
            <div className="flex flex-col gap-xs">
              <h2 className="font-title text-title-md text-on-surface" data-design-text-token="title-md">
                সরাসরি পাইকারি বাজার
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
                হাব থেকে সরাসরি পাইকারি কেনাবেচা।
              </p>
            </div>
          </Link>
        </section>
      </main>

      {/* Floating Bottom Nav (Public Bangla) */}
      <nav
        aria-label="প্রধান মেনু"
        className="fixed bottom-lg left-lg right-lg z-50 mx-auto max-w-[358px] rounded-full bg-surface-container-lowest/90 backdrop-blur-md border border-outline-variant shadow-lg px-sm py-xs"
      >
        <ul className="grid grid-cols-5 items-center">
          <li>
            <Link
              to="/bn-home"
              aria-current="page"
              className="flex flex-col items-center justify-center gap-0.5 py-xs rounded-full bg-primary-container text-primary"
            >
              <span
                className="material-symbols-outlined text-title-lg"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                home
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                হোম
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
            <Link to="/bn-hub" className="flex flex-col items-center justify-center gap-0.5 py-xs rounded-full text-on-surface-variant">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                warehouse
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                হাবসমূহ
              </span>
            </Link>
          </li>
          <li>
            <Link to="/bn-buyer" className="flex flex-col items-center justify-center gap-0.5 py-xs rounded-full text-on-surface-variant">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                storefront
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                বাজার
              </span>
            </Link>
          </li>
          <li>
            <Link to="/bn-login" className="flex flex-col items-center justify-center gap-0.5 py-xs rounded-full text-on-surface-variant">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                login
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                লগইন
              </span>
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
