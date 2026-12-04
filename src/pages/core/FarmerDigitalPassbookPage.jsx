import React from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../../hooks/usePageMeta';

export default function FarmerDigitalPassbookPage() {
  usePageMeta({ title: 'KrishiLink AI — Farmer Digital Passbook', lang: 'en', isBangla: false });

  return (
    <div
      className="min-h-[884px] max-w-[390px] mx-auto bg-surface flex flex-col relative"
      data-stitch-vh="min-h-[884px]===min-h-screen"
    >
      {/* Contextual Header */}
      <header className="px-lg pt-xl pb-md flex items-center justify-between gap-md">
        <div className="flex items-center gap-sm">
          <Link
            to="/ngo-portal"
            data-component-id="button-icon"
            data-component-type="button"
            data-component-variant="icon"
            aria-label="Back to NGO Portal"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant shadow-sm hover:bg-surface-container transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              arrow_back
            </span>
          </Link>
          <h1 className="font-headline text-headline-md text-on-surface" data-design-text-token="headline-md">
            Digital Passbook
          </h1>
        </div>
        <span
          data-component-id="badge-success"
          data-component-type="badge"
          data-component-variant="success"
          role="status"
          className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm"
        >
          <span className="material-symbols-outlined text-label-md" aria-hidden="true">
            verified_user
          </span>
          <span data-design-text-token="label-sm">Verified</span>
        </span>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-lg pb-nav-clearance flex flex-col gap-lg">
        {/* Profile Header Card with AI Credit Score Circular Gauge */}
        <section className="bg-primary text-on-primary rounded-2xl p-lg shadow-sm flex items-center justify-between gap-md">
          <div className="flex items-center gap-md">
            <img
              src="https://lh3.googleusercontent.com/aida/ALJJyrDyJapcT_FejDAeMzoSzOpe0h0gamkfcRdOiKbFz34eyGzRtMRTpsoDEZ0kOS7Llg5iMpYCQoAQD3dbbXb5rZe4aa1TazmuS21VWmFv07Fi4bAbCtgWEl5tvYnFoUcJkiWLF4xOyDbm4YTEHPHjkBysngkYfzAPJMWOXnHf-dn1aQzi3G42eBA6Zmw9FfKFnjT26suwsctaZXJaSR0HIm9NgriS_sIKwPs0KDLsq5yvxM7nwMqAWCTzGVvgNw"
              alt="Abdul Karim"
              className="w-16 h-16 rounded-full object-cover border-2 border-accent shrink-0"
            />
            <div className="flex flex-col gap-xs">
              <h2 className="font-headline text-title-lg text-on-primary" data-design-text-token="title-lg">
                Abdul Karim
              </h2>
              <p className="font-body text-body-sm text-primary-container" data-design-text-token="body-sm">
                Bogura Sadar
              </p>
              <span className="font-mono text-mono-sm text-accent" data-design-text-token="mono-sm">
                ID #F-409
              </span>
            </div>
          </div>

          {/* Circular AI Credit Score Gauge */}
          <div className="relative w-20 h-20 flex items-center justify-center shrink-0">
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
              <span className="font-headline text-title-lg text-on-primary tabular-nums leading-none" data-design-text-token="title-lg">
                810
              </span>
              <span className="font-label text-label-sm text-primary-container tabular-nums" data-design-text-token="label-sm">
                /900
              </span>
            </div>
          </div>
        </section>

        {/* Financial Summary Cards */}
        <section className="grid grid-cols-1 gap-md">
          <article
            data-component-id="card-elevated"
            data-component-type="card"
            data-component-variant="elevated"
            className="bg-surface-container-lowest rounded-lg p-lg border border-outline-variant shadow-sm flex items-center justify-between gap-md"
          >
            <div className="flex flex-col gap-xs">
              <span className="font-label text-label-md text-on-surface-variant" data-design-text-token="label-md">
                Total Hub Earnings
              </span>
              <p className="font-headline text-headline-lg text-primary tabular-nums" data-design-text-token="headline-lg">
                ৳1,42,500
              </p>
              <span className="font-body text-body-sm text-on-secondary-container" data-design-text-token="body-sm">
                14 verified hub deliveries
              </span>
            </div>
            <div className="w-11 h-11 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                account_balance_wallet
              </span>
            </div>
          </article>

          <article
            data-component-id="card-elevated"
            data-component-type="card"
            data-component-variant="elevated"
            className="bg-surface-container-lowest rounded-lg p-lg border border-outline-variant shadow-sm flex flex-col gap-sm"
          >
            <div className="flex items-center justify-between gap-md">
              <div className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-on-surface-variant" data-design-text-token="label-md">
                  Active Micro-Loan
                </span>
                <p className="font-headline text-headline-md text-on-surface tabular-nums" data-design-text-token="headline-md">
                  ৳15,000
                </p>
              </div>
              <span
                className="inline-flex items-center px-md py-xs rounded-full bg-accent-container text-on-accent-container font-label text-label-sm"
                data-design-text-token="label-sm"
              >
                On Track
              </span>
            </div>
            <div className="bg-surface-container-low rounded-md px-md py-sm flex items-center justify-between">
              <span className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
                Next installment
              </span>
              <span className="font-label text-label-md text-primary tabular-nums" data-design-text-token="label-md">
                ৳1,500 on Dec 15
              </span>
            </div>
          </article>
        </section>

        {/* Recent Transactions & Harvest History */}
        <section className="flex flex-col gap-md">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-title-lg text-on-surface" data-design-text-token="title-lg">
              Recent Ledger
            </h2>
            <span className="font-label text-label-sm text-on-surface-variant" data-design-text-token="label-sm">
              MFS &amp; Hub Synced
            </span>
          </div>

          <div className="bg-surface-container-lowest rounded-lg border border-outline-variant shadow-sm divide-y divide-outline-variant">
            {/* Row 1 */}
            <div className="p-md flex items-center justify-between gap-sm">
              <div className="flex items-center gap-sm">
                <div className="w-9 h-9 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    south_west
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-title text-title-md text-on-surface" data-design-text-token="title-md">
                    Sold 450kg Grade A Potato
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
                    Dec 02 • Paid via bKash
                  </span>
                </div>
              </div>
              <span className="font-label text-label-lg text-on-secondary-container tabular-nums shrink-0" data-design-text-token="label-lg">
                +৳15,300
              </span>
            </div>

            {/* Row 2 */}
            <div className="p-md flex items-center justify-between gap-sm">
              <div className="flex items-center gap-sm">
                <div className="w-9 h-9 rounded-full bg-accent-container text-on-accent-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    north_east
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-title text-title-md text-on-surface" data-design-text-token="title-md">
                    Loan Repayment
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
                    Nov 28 • Auto-deducted
                  </span>
                </div>
              </div>
              <span className="font-label text-label-lg text-on-surface tabular-nums shrink-0" data-design-text-token="label-lg">
                -৳1,500
              </span>
            </div>

            {/* Row 3 */}
            <div className="p-md flex items-center justify-between gap-sm">
              <div className="flex items-center gap-sm">
                <div className="w-9 h-9 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    south_west
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-title text-title-md text-on-surface" data-design-text-token="title-md">
                    Sold 320kg Roma Tomatoes
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
                    Nov 21 • Paid via Nagad
                  </span>
                </div>
              </div>
              <span className="font-label text-label-lg text-on-secondary-container tabular-nums shrink-0" data-design-text-token="label-lg">
                +৳15,360
              </span>
            </div>
          </div>
        </section>
      </main>

      {/* Persistent Floating Pill Bottom Navigation */}
      <nav
        aria-label="Primary"
        className="fixed bottom-lg left-lg right-lg z-50 mx-auto max-w-[358px] rounded-full bg-surface-container-lowest/90 backdrop-blur-md border border-outline-variant shadow-lg px-sm py-xs"
      >
        <ul className="grid grid-cols-5 items-center">
          <li>
            <Link
              to="/home"
              className="flex flex-col items-center justify-center gap-0.5 py-xs rounded-full text-on-surface-variant hover:text-primary transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                home
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                Home
              </span>
            </Link>
          </li>
          <li>
            <Link
              to="/ai-scanner"
              className="flex flex-col items-center justify-center gap-0.5 py-xs rounded-full text-on-surface-variant hover:text-primary transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                qr_code_scanner
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                AI Scan
              </span>
            </Link>
          </li>
          <li>
            <Link
              to="/ngo-portal"
              aria-current="page"
              className="flex flex-col items-center justify-center gap-0.5 py-xs rounded-full bg-primary-container text-primary"
            >
              <span
                className="material-symbols-outlined text-title-lg"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                account_balance
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                NGO
              </span>
            </Link>
          </li>
          <li>
            <Link
              to="/grading-hub"
              className="flex flex-col items-center justify-center gap-0.5 py-xs rounded-full text-on-surface-variant hover:text-primary transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                warehouse
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                Hub
              </span>
            </Link>
          </li>
          <li>
            <Link
              to="/buyer-marketplace"
              className="flex flex-col items-center justify-center gap-0.5 py-xs rounded-full text-on-surface-variant hover:text-primary transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                storefront
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                Buyer
              </span>
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
