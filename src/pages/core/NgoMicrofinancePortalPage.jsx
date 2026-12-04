import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../../hooks/usePageMeta';

const FILTER_CHIPS = ['Pending Review (8)', 'Approved (24)', 'High Priority'];

export default function NgoMicrofinancePortalPage() {
  usePageMeta({ title: 'KrishiLink AI — NGO Microfinance Portal', lang: 'en', isBangla: false });

  const [activeFilter, setActiveFilter] = useState(0);
  const [approvedCards, setApprovedCards] = useState({ card1: false, card2: false });

  return (
    <div
      className="min-h-[884px] max-w-[390px] mx-auto bg-surface flex flex-col relative"
      data-stitch-vh="min-h-[884px]===min-h-screen"
    >
      {/* Top Header */}
      <header className="px-lg pt-xl pb-md flex items-center justify-between gap-sm">
        <div className="flex flex-col">
          <h1 className="font-headline text-title-lg text-on-surface" data-design-text-token="title-lg">
            NGO Microfinance Portal
          </h1>
          <span className="font-label text-label-sm text-on-secondary-container" data-design-text-token="label-sm">
            BRAC / ASA Partner Field View
          </span>
        </div>
        <div className="flex items-center gap-sm">
          <button
            data-component-id="button-icon"
            data-component-type="button"
            data-component-variant="icon"
            type="button"
            aria-label="Filter applications"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant shadow-sm"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              tune
            </span>
          </button>
          <button
            data-component-id="button-icon"
            data-component-type="button"
            data-component-variant="icon"
            type="button"
            aria-label="Notifications"
            className="relative inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant shadow-sm"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              notifications
            </span>
            <span
              data-component-id="badge-dot-alert"
              data-component-type="badge"
              data-component-variant="dot"
              role="status"
              aria-label="Unread alerts"
              className="absolute top-1.5 right-2 w-2 h-2 rounded-full bg-accent"
            />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-lg pb-nav-clearance flex flex-col gap-lg">
        {/* Portfolio Overview KPI Strip (2-Column Grid) */}
        <section className="grid grid-cols-2 gap-md items-stretch">
          <article
            data-component-id="card-elevated"
            data-component-type="card"
            data-component-variant="elevated"
            className="h-full bg-surface-container-lowest rounded-lg p-md border border-outline-variant shadow-sm flex flex-col justify-between gap-xs"
          >
            <span className="font-label text-label-sm text-on-surface-variant" data-design-text-token="label-sm">
              Disbursed This Month
            </span>
            <p className="font-headline text-headline-md text-primary tabular-nums" data-design-text-token="headline-md">
              ৳14,50,000
            </p>
            <span className="font-body text-body-sm text-on-secondary-container tabular-nums" data-design-text-token="body-sm">
              +12.4% vs last mo
            </span>
          </article>

          <article
            data-component-id="card-elevated"
            data-component-type="card"
            data-component-variant="elevated"
            className="h-full bg-surface-container-lowest rounded-lg p-md border border-outline-variant shadow-sm flex flex-col justify-between gap-xs"
          >
            <span className="font-label text-label-sm text-on-surface-variant" data-design-text-token="label-sm">
              On-Time Repayment
            </span>
            <p className="font-headline text-headline-md text-primary tabular-nums" data-design-text-token="headline-md">
              98.2%
            </p>
            <span className="font-body text-body-sm text-on-secondary-container tabular-nums" data-design-text-token="body-sm">
              312 Active Farmers
            </span>
          </article>
        </section>

        {/* AI Alternative Credit-Scoring Search Widget */}
        <section className="bg-primary text-on-primary rounded-2xl p-lg shadow-sm flex flex-col gap-md">
          <div className="flex items-center gap-sm">
            <span className="material-symbols-outlined text-accent text-headline-md" aria-hidden="true">
              psychology
            </span>
            <h2 className="font-title text-title-md text-on-primary" data-design-text-token="title-md">
              AI Alternative Credit Check
            </h2>
          </div>

          <label
            data-component-id="input-field-icon"
            data-component-type="input-field"
            data-component-variant="with-icon"
            className="flex flex-col w-full text-on-surface"
          >
            <div className="relative flex items-center">
              <span className="material-symbols-outlined absolute left-md text-on-surface-variant text-title-lg" aria-hidden="true">
                search
              </span>
              <input
                type="search"
                aria-label="Search Farmer NID, Phone, or Hub ID"
                placeholder="Search Farmer NID, Phone, or Hub ID..."
                className="w-full rounded-full border-0 bg-surface-container-lowest pl-3xl pr-md py-sm font-body text-body-sm text-on-surface placeholder:text-on-surface-variant focus:ring-2 focus:ring-accent"
              />
            </div>
          </label>

          <div className="flex items-center gap-xs flex-wrap">
            <span className="px-sm py-xs rounded-full bg-secondary/40 text-on-primary font-label text-label-sm" data-design-text-token="label-sm">
              MFS History
            </span>
            <span className="px-sm py-xs rounded-full bg-secondary/40 text-on-primary font-label text-label-sm" data-design-text-token="label-sm">
              Hub Sales
            </span>
            <span className="px-sm py-xs rounded-full bg-secondary/40 text-on-primary font-label text-label-sm" data-design-text-token="label-sm">
              AI Crop Health
            </span>
          </div>
        </section>

        {/* Loan Applications Queue */}
        <section className="flex flex-col gap-md">
          <div className="flex items-center gap-xs overflow-x-auto pb-xs" id="ngo-filters">
            {FILTER_CHIPS.map((label, idx) => (
              <button
                key={label}
                type="button"
                onClick={() => setActiveFilter(idx)}
                className={
                  activeFilter === idx
                    ? 'ngo-filter shrink-0 px-md py-xs rounded-full bg-primary text-on-primary font-label text-label-sm'
                    : 'ngo-filter shrink-0 px-md py-xs rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant font-label text-label-sm'
                }
              >
                <span data-design-text-token="label-sm">{label}</span>
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-md">
            {/* Farmer Application Card 1 */}
            <article
              data-component-id="card-action"
              data-component-type="card"
              data-component-variant="action"
              className="bg-surface-container-lowest rounded-lg p-lg border border-outline-variant shadow-sm flex flex-col gap-md"
            >
              <header className="flex items-start justify-between gap-sm">
                <div className="flex items-center gap-sm">
                  <img
                    src="https://lh3.googleusercontent.com/aida/ALJJyrDyJapcT_FejDAeMzoSzOpe0h0gamkfcRdOiKbFz34eyGzRtMRTpsoDEZ0kOS7Llg5iMpYCQoAQD3dbbXb5rZe4aa1TazmuS21VWmFv07Fi4bAbCtgWEl5tvYnFoUcJkiWLF4xOyDbm4YTEHPHjkBysngkYfzAPJMWOXnHf-dn1aQzi3G42eBA6Zmw9FfKFnjT26suwsctaZXJaSR0HIm9NgriS_sIKwPs0KDLsq5yvxM7nwMqAWCTzGVvgNw"
                    alt="Abdul Karim"
                    className="w-10 h-10 rounded-full object-cover shrink-0"
                  />
                  <div className="flex flex-col">
                    <h3 className="font-title text-title-md text-on-surface" data-design-text-token="title-md">
                      Abdul Karim
                    </h3>
                    <p className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
                      Bogura Sadar
                    </p>
                  </div>
                </div>
                <span
                  className="inline-flex items-center px-sm py-xs rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm tabular-nums shrink-0"
                  data-design-text-token="label-sm"
                >
                  AI Score: 810 • Low Risk
                </span>
              </header>

              <div className="bg-surface-container-low rounded-md p-sm flex items-center justify-between gap-sm">
                <div className="flex flex-col">
                  <span className="font-label text-label-sm text-on-surface-variant" data-design-text-token="label-sm">
                    Potato Seeds &amp; Fertilizer
                  </span>
                  <span className="font-headline text-title-lg text-on-surface tabular-nums" data-design-text-token="title-lg">
                    ৳25,000
                  </span>
                </div>
                <div className="flex flex-col items-end gap-xs">
                  <span className="font-label text-label-sm text-on-secondary-container" data-design-text-token="label-sm">
                    14 Hub Deliveries
                  </span>
                  <span className="font-label text-label-sm text-primary" data-design-text-token="label-sm">
                    bKash Verified
                  </span>
                </div>
              </div>

              <footer className="grid grid-cols-2 gap-sm">
                <Link
                  to="/farmer-passbook"
                  className="py-sm px-sm rounded-md bg-surface-container-lowest text-primary border border-primary font-label text-label-sm text-center hover:bg-secondary-container transition-colors duration-state-change"
                >
                  <span data-design-text-token="label-sm">View Passbook</span>
                </Link>
                <button
                  type="button"
                  onClick={() => setApprovedCards((prev) => ({ ...prev, card1: true }))}
                  className={
                    approvedCards.card1
                      ? 'approve-btn py-sm px-sm rounded-md bg-secondary-container text-on-secondary-container font-label text-label-sm'
                      : 'approve-btn py-sm px-sm rounded-md bg-primary text-on-primary font-label text-label-sm hover:opacity-90 transition-opacity duration-state-change'
                  }
                >
                  <span data-design-text-token="label-sm">{approvedCards.card1 ? 'Loan Approved' : 'Approve Loan'}</span>
                </button>
              </footer>
            </article>

            {/* Farmer Application Card 2 */}
            <article
              data-component-id="card-action"
              data-component-type="card"
              data-component-variant="action"
              className="bg-surface-container-lowest rounded-lg p-lg border border-outline-variant shadow-sm flex flex-col gap-md"
            >
              <header className="flex items-start justify-between gap-sm">
                <div className="flex flex-col">
                  <h3 className="font-title text-title-md text-on-surface" data-design-text-token="title-md">
                    Rahima Begum
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
                    Rangpur • Drip Irrigation
                  </p>
                </div>
                <span
                  className="inline-flex items-center px-sm py-xs rounded-full bg-accent-container text-on-accent-container font-label text-label-sm tabular-nums shrink-0"
                  data-design-text-token="label-sm"
                >
                  AI Score: 690 • Moderate
                </span>
              </header>

              <div className="bg-surface-container-low rounded-md p-sm flex items-center justify-between">
                <span className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
                  Loan Request
                </span>
                <span className="font-headline text-title-md text-on-surface tabular-nums" data-design-text-token="title-md">
                  ৳18,000
                </span>
              </div>

              <footer className="grid grid-cols-2 gap-sm">
                <Link
                  to="/farmer-passbook"
                  className="py-sm px-sm rounded-md bg-surface-container-lowest text-primary border border-primary font-label text-label-sm text-center hover:bg-secondary-container transition-colors duration-state-change"
                >
                  <span data-design-text-token="label-sm">View Passbook</span>
                </Link>
                <button
                  type="button"
                  onClick={() => setApprovedCards((prev) => ({ ...prev, card2: true }))}
                  className={
                    approvedCards.card2
                      ? 'approve-btn py-sm px-sm rounded-md bg-secondary-container text-on-secondary-container font-label text-label-sm'
                      : 'approve-btn py-sm px-sm rounded-md bg-accent text-on-accent font-label text-label-sm hover:opacity-90 transition-opacity duration-state-change'
                  }
                >
                  <span data-design-text-token="label-sm">{approvedCards.card2 ? 'Loan Approved' : 'Approve Loan'}</span>
                </button>
              </footer>
            </article>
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
