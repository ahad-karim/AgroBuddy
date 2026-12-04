import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../../hooks/usePageMeta';

const BN_NGO_FILTERS = ['অপেক্ষমাণ (৮)', 'অনুমোদিত (২৪)', 'বকেয়া (২)'];

export default function BnNgoPortalPage() {
  usePageMeta({ title: 'কৃষিলিংক এআই — এনজিও ক্ষুদ্রঋণ পোর্টাল', lang: 'bn', isBangla: true });

  const [activeFilter, setActiveFilter] = useState(0);
  const [approved, setApproved] = useState(false);

  return (
    <div
      className="min-h-[884px] max-w-[390px] mx-auto bg-surface flex flex-col relative"
      data-stitch-vh="min-h-[884px]===min-h-screen"
    >
      {/* Top Bar */}
      <header className="px-lg pt-xl pb-md flex items-center justify-between gap-sm">
        <div className="flex flex-col">
          <h1 className="font-headline text-title-lg text-on-surface" data-design-text-token="title-lg">
            এনজিও ক্ষুদ্রঋণ পোর্টাল
          </h1>
          <span className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
            কর্মকর্তা: সাদিয়া রহমান • আশা ফিল্ড ইউনিট
          </span>
        </div>
        <button
          type="button"
          aria-label="ফিল্টার"
          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface shadow-sm"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            tune
          </span>
        </button>
      </header>

      {/* Main */}
      <main className="flex-1 px-lg pb-nav-clearance flex flex-col gap-lg">
        {/* Portfolio Metrics */}
        <section className="grid grid-cols-2 gap-md items-stretch">
          <article className="h-full bg-surface-container-lowest rounded-lg p-md border border-outline-variant shadow-sm flex flex-col justify-between gap-xs">
            <span className="font-label text-label-sm text-on-surface-variant" data-design-text-token="label-sm">
              চলতি মাসে বিতরণ
            </span>
            <p className="font-headline text-headline-md text-primary" data-design-text-token="headline-md">
              ৳১৪,৫০,০০০
            </p>
          </article>
          <article className="h-full bg-surface-container-lowest rounded-lg p-md border border-outline-variant shadow-sm flex flex-col justify-between gap-xs">
            <span className="font-label text-label-sm text-on-surface-variant" data-design-text-token="label-sm">
              সময়মতো পরিশোধ হার
            </span>
            <p className="font-headline text-headline-md text-primary" data-design-text-token="headline-md">
              ৯৮.২%
            </p>
          </article>
        </section>

        {/* AI Credit Risk Search Bar */}
        <section className="bg-primary text-on-primary rounded-2xl p-md shadow-sm">
          <div className="relative flex items-center text-on-surface">
            <span className="material-symbols-outlined absolute left-md text-on-surface-variant text-title-lg" aria-hidden="true">
              search
            </span>
            <input
              type="search"
              aria-label="কৃষকের এনআইডি, মোবাইল বা হাব আইডি খুঁজুন"
              placeholder="কৃষকের এনআইডি, মোবাইল বা হাব আইডি..."
              className="w-full rounded-full border-0 bg-surface-container-lowest pl-3xl pr-md py-sm font-body text-body-sm text-on-surface placeholder:text-on-surface-variant focus:ring-2 focus:ring-accent"
            />
          </div>
        </section>

        {/* Loan Approval Queue */}
        <section className="flex flex-col gap-md">
          <div className="flex items-center gap-xs overflow-x-auto pb-xs">
            {BN_NGO_FILTERS.map((label, idx) => (
              <button
                key={label}
                type="button"
                onClick={() => setActiveFilter(idx)}
                className={
                  activeFilter === idx
                    ? 'shrink-0 px-md py-xs rounded-full bg-primary text-on-primary font-label text-label-sm'
                    : 'shrink-0 px-md py-xs rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant font-label text-label-sm'
                }
                data-design-text-token="label-sm"
              >
                {label}
              </button>
            ))}
          </div>

          {/* Card 1 */}
          <article className="bg-surface-container-lowest rounded-lg p-lg border border-outline-variant shadow-sm flex flex-col gap-md">
            <header className="flex items-start justify-between gap-sm">
              <div className="flex flex-col">
                <h2 className="font-title text-title-md text-on-surface" data-design-text-token="title-md">
                  আব্দুল করিম • বগুড়া
                </h2>
                <span className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
                  ৳২৫,০০০ (আলু বীজ ও সার)
                </span>
              </div>
              <span
                className="px-sm py-xs rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm shrink-0"
                data-design-text-token="label-sm"
              >
                এআই স্কোর: ৮১০ • কম ঝুঁকি
              </span>
            </header>
            <div className="flex items-center gap-xs">
              <span className="px-sm py-xs rounded-full bg-surface-container-low text-on-surface font-label text-label-sm" data-design-text-token="label-sm">
                ১৪টি হাব ডেলিভারি
              </span>
              <span className="px-sm py-xs rounded-full bg-surface-container-low text-on-surface font-label text-label-sm" data-design-text-token="label-sm">
                বিকাশ ভেরিফাইড
              </span>
            </div>
            <footer className="grid grid-cols-2 gap-sm">
              <Link
                to="/bn-farmer"
                className="py-sm px-sm rounded-md bg-surface-container-lowest text-primary border border-primary font-label text-label-sm text-center"
                data-design-text-token="label-sm"
              >
                পাসবুক দেখুন
              </Link>
              <button
                type="button"
                onClick={() => setApproved(true)}
                className={
                  approved
                    ? 'py-sm px-sm rounded-md bg-secondary-container text-on-secondary-container font-label text-label-sm'
                    : 'py-sm px-sm rounded-md bg-primary text-on-primary font-label text-label-sm'
                }
                data-design-text-token="label-sm"
              >
                {approved ? 'ঋণ অনুমোদিত' : 'ঋণ অনুমোদন করুন'}
              </button>
            </footer>
          </article>

          {/* Card 2 */}
          <article className="bg-surface-container-lowest rounded-lg p-lg border border-outline-variant shadow-sm flex flex-col gap-sm">
            <header className="flex items-start justify-between gap-sm">
              <div className="flex flex-col">
                <h2 className="font-title text-title-md text-on-surface" data-design-text-token="title-md">
                  রহিমা বেগম • রংপুর
                </h2>
                <span className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
                  ৳১৮,০০০
                </span>
              </div>
              <span
                className="px-sm py-xs rounded-full bg-accent-container text-on-accent-container font-label text-label-sm shrink-0"
                data-design-text-token="label-sm"
              >
                এআই স্কোর: ৬৯০ • মাঝারি
              </span>
            </header>
          </article>
        </section>
      </main>

      {/* Floating Bottom Nav (NGO Role Bangla) */}
      <nav
        aria-label="এনজিও মেনু"
        className="fixed bottom-lg left-lg right-lg z-50 mx-auto max-w-[358px] rounded-full bg-surface-container-lowest/90 backdrop-blur-md border border-outline-variant shadow-lg px-sm py-xs"
      >
        <ul className="grid grid-cols-5 items-center">
          <li>
            <Link
              to="/bn-ngo"
              aria-current="page"
              className="flex flex-col items-center justify-center gap-0.5 py-xs rounded-full bg-primary-container text-primary"
            >
              <span
                className="material-symbols-outlined text-title-lg"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                fact_check
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                অনুমোদন
              </span>
            </Link>
          </li>
          <li>
            <Link to="/bn-farmer" className="flex flex-col items-center justify-center gap-0.5 py-xs rounded-full text-on-surface-variant">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                group
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                ঋণগ্রহীতা
              </span>
            </Link>
          </li>
          <li>
            <Link to="/bn-ai-scanner" className="flex flex-col items-center justify-center gap-0.5 py-xs rounded-full text-on-surface-variant">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                psychology
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                ঝুঁকি
              </span>
            </Link>
          </li>
          <li>
            <Link to="/bn-hub" className="flex flex-col items-center justify-center gap-0.5 py-xs rounded-full text-on-surface-variant">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                payments
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                আদায়
              </span>
            </Link>
          </li>
          <li>
            <Link to="/bn-login" className="flex flex-col items-center justify-center gap-0.5 py-xs rounded-full text-on-surface-variant">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                person
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                অ্যাকাউন্ট
              </span>
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
