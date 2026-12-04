import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../../hooks/usePageMeta';

const EN_NGO_FILTERS = ['Pending (8)', 'Approved (24)', 'Overdue (2)'];

export default function EnNgoCreditPortalPage() {
  usePageMeta({ title: 'KrishiLink AI — NGO Credit Portal', lang: 'en', isBangla: false });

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
            NGO Credit Portal
          </h1>
          <span className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
            Officer: Sadia Rahman • ASA Field Unit
          </span>
        </div>
        <button
          type="button"
          aria-label="Filter applications"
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
              Disbursed This Month
            </span>
            <p className="font-headline text-headline-md text-primary tabular-nums" data-design-text-token="headline-md">
              ৳14,50,000
            </p>
          </article>
          <article className="h-full bg-surface-container-lowest rounded-lg p-md border border-outline-variant shadow-sm flex flex-col justify-between gap-xs">
            <span className="font-label text-label-sm text-on-surface-variant" data-design-text-token="label-sm">
              On-Time Repayment
            </span>
            <p className="font-headline text-headline-md text-primary tabular-nums" data-design-text-token="headline-md">
              98.2%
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
              aria-label="Search Farmer NID, Phone, or Hub ID"
              placeholder="Search Farmer NID, Phone, or Hub ID..."
              className="w-full rounded-full border-0 bg-surface-container-lowest pl-3xl pr-md py-sm font-body text-body-sm text-on-surface placeholder:text-on-surface-variant focus:ring-2 focus:ring-accent"
            />
          </div>
        </section>

        {/* Loan Approval Queue */}
        <section className="flex flex-col gap-md">
          <div className="flex items-center gap-xs overflow-x-auto pb-xs">
            {EN_NGO_FILTERS.map((label, idx) => (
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
                  Abdul Karim • Bogura
                </h2>
                <span className="font-body text-body-sm text-on-surface-variant tabular-nums" data-design-text-token="body-sm">
                  ৳25,000 (Potato Seeds)
                </span>
              </div>
              <span
                className="px-sm py-xs rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm tabular-nums shrink-0"
                data-design-text-token="label-sm"
              >
                AI Score: 810 • Low Risk
              </span>
            </header>
            <div className="flex items-center gap-xs">
              <span className="px-sm py-xs rounded-full bg-surface-container-low text-on-surface font-label text-label-sm" data-design-text-token="label-sm">
                14 Hub Sales
              </span>
              <span className="px-sm py-xs rounded-full bg-surface-container-low text-on-surface font-label text-label-sm" data-design-text-token="label-sm">
                bKash Active
              </span>
            </div>
            <footer className="grid grid-cols-2 gap-sm">
              <Link
                to="/en-farmer"
                className="py-sm px-sm rounded-md bg-surface-container-lowest text-primary border border-primary font-label text-label-sm text-center"
                data-design-text-token="label-sm"
              >
                Inspect Passbook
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
                {approved ? 'Approved & Disbursed' : 'Approve & Disburse'}
              </button>
            </footer>
          </article>

          {/* Card 2 */}
          <article className="bg-surface-container-lowest rounded-lg p-lg border border-outline-variant shadow-sm flex flex-col gap-sm">
            <header className="flex items-start justify-between gap-sm">
              <div className="flex flex-col">
                <h2 className="font-title text-title-md text-on-surface" data-design-text-token="title-md">
                  Rahima Begum • Rangpur
                </h2>
                <span className="font-body text-body-sm text-on-surface-variant tabular-nums" data-design-text-token="body-sm">
                  ৳18,000
                </span>
              </div>
              <span
                className="px-sm py-xs rounded-full bg-accent-container text-on-accent-container font-label text-label-sm tabular-nums shrink-0"
                data-design-text-token="label-sm"
              >
                AI Score: 690 • Moderate
              </span>
            </header>
          </article>
        </section>
      </main>

      {/* Floating Bottom Nav (NGO Role) */}
      <nav
        aria-label="NGO"
        className="fixed bottom-lg left-lg right-lg z-50 mx-auto max-w-[358px] rounded-full bg-surface-container-lowest/90 backdrop-blur-md border border-outline-variant shadow-lg px-sm py-xs"
      >
        <ul className="grid grid-cols-5 items-center">
          <li>
            <Link
              to="/en-ngo"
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
                Approvals
              </span>
            </Link>
          </li>
          <li>
            <Link to="/en-farmer" className="flex flex-col items-center justify-center gap-0.5 py-xs rounded-full text-on-surface-variant">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                group
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                Borrowers
              </span>
            </Link>
          </li>
          <li>
            <Link to="/en-ai-scanner" className="flex flex-col items-center justify-center gap-0.5 py-xs rounded-full text-on-surface-variant">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                psychology
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                Risk AI
              </span>
            </Link>
          </li>
          <li>
            <Link to="/en-hub" className="flex flex-col items-center justify-center gap-0.5 py-xs rounded-full text-on-surface-variant">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                payments
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                Collect
              </span>
            </Link>
          </li>
          <li>
            <Link to="/en-login" className="flex flex-col items-center justify-center gap-0.5 py-xs rounded-full text-on-surface-variant">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                person
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                Account
              </span>
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
