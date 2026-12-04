import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../../hooks/usePageMeta';

const GRADE_OPTIONS = [
  { key: 'A', label: 'Grade A (Export) - ৳34/kg', payout: '৳15,300' },
  { key: 'B', label: 'Grade B (Retail) - ৳28/kg', payout: '৳12,600' },
  { key: 'C', label: 'Grade C (Processing) - ৳19/kg', payout: '৳8,550' },
];

export default function GradingCollectionHubPage() {
  usePageMeta({ title: 'KrishiLink AI — Rangpur Collection Hub #04', lang: 'en', isBangla: false });

  const [cropType, setCropType] = useState('Red Cardinal Potato');
  const [scaleWeight, setScaleWeight] = useState('450 kg');
  const [selectedGrade, setSelectedGrade] = useState('A');
  const [receiptPrinted, setReceiptPrinted] = useState(false);

  const activeGradeObj = GRADE_OPTIONS.find((g) => g.key === selectedGrade) || GRADE_OPTIONS[0];

  return (
    <div
      className="min-h-[884px] max-w-[390px] mx-auto bg-surface flex flex-col relative"
      data-stitch-vh="min-h-[884px]===min-h-screen"
    >
      {/* Top Header */}
      <header className="px-lg pt-xl pb-md flex items-center justify-between gap-sm">
        <div className="flex flex-col gap-xs">
          <h1 className="font-headline text-title-lg text-on-surface" data-design-text-token="title-lg">
            Rangpur Hub #04
          </h1>
          <div className="flex items-center gap-xs">
            <span
              data-component-id="badge-dot"
              data-component-type="badge"
              data-component-variant="dot"
              role="status"
              aria-label="Active and receiving"
              className="inline-block w-2.5 h-2.5 rounded-full bg-secondary"
            />
            <span className="font-label text-label-sm text-on-secondary-container" data-design-text-token="label-sm">
              Active • Receiving
            </span>
          </div>
        </div>
        <button
          type="button"
          className="inline-flex items-center gap-xs px-md py-sm rounded-full bg-accent text-on-accent font-label text-label-sm shadow-sm hover:opacity-90 transition-opacity duration-state-change"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            qr_code_scanner
          </span>
          <span data-design-text-token="label-sm">Scan Farmer QR</span>
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-lg pb-nav-clearance flex flex-col gap-lg">
        {/* Hub Capacity & Daily Intake Bar */}
        <section className="bg-surface-container-lowest rounded-lg p-md border border-outline-variant shadow-sm flex flex-col gap-sm">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-md text-on-surface" data-design-text-token="label-md">
              Today&apos;s Intake
            </span>
            <span className="font-label text-label-md text-primary tabular-nums" data-design-text-token="label-md">
              4,250 / 6,000 kg
            </span>
          </div>
          {/* Segmented Progress Bar */}
          <div className="w-full h-3 rounded-full bg-surface-container-high overflow-hidden flex">
            <div className="h-full w-[42%] bg-primary" title="Grade A" />
            <div className="h-full w-[20%] bg-secondary" title="Grade B" />
            <div className="h-full w-[9%] bg-accent" title="Grade C" />
          </div>
          <div className="flex items-center justify-between font-body text-body-sm text-on-surface-variant">
            <span data-design-text-token="body-sm">Grade A (60%)</span>
            <span data-design-text-token="body-sm">Grade B (28%)</span>
            <span data-design-text-token="body-sm">Grade C (12%)</span>
          </div>
        </section>

        {/* Quick Batch Intake & Grading Form Card */}
        <section className="bg-surface-container-lowest rounded-2xl p-lg border border-outline-variant shadow-sm flex flex-col gap-md">
          <h2 className="font-title text-title-lg text-on-surface" data-design-text-token="title-lg">
            Log New Harvest Batch
          </h2>

          {/* Farmer Selector */}
          <div className="bg-surface-container-low rounded-md px-md py-sm border border-outline-variant flex items-center justify-between">
            <span className="font-label text-label-md text-on-surface" data-design-text-token="label-md">
              Rahim Uddin • ID #F-409
            </span>
            <span className="material-symbols-outlined text-on-surface-variant text-title-lg" aria-hidden="true">
              expand_more
            </span>
          </div>

          {/* 2-Column Input Row */}
          <div className="grid grid-cols-2 gap-sm">
            <label className="flex flex-col gap-xs">
              <span className="font-label text-label-sm text-on-surface-variant" data-design-text-token="label-sm">
                Crop Type
              </span>
              <input
                type="text"
                value={cropType}
                onChange={(e) => setCropType(e.target.value)}
                className="w-full rounded-md border border-outline-variant bg-surface-container-lowest px-sm py-sm font-body text-body-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </label>
            <label className="flex flex-col gap-xs">
              <span className="font-label text-label-sm text-on-surface-variant" data-design-text-token="label-sm">
                Digital Scale Weight
              </span>
              <input
                type="text"
                value={scaleWeight}
                onChange={(e) => setScaleWeight(e.target.value)}
                className="w-full rounded-md border border-outline-variant bg-surface-container-lowest px-sm py-sm font-body text-body-sm text-on-surface tabular-nums focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </label>
          </div>

          {/* Interactive Quality Grade Selector */}
          <div className="flex flex-col gap-xs" id="grade-selector">
            <span className="font-label text-label-sm text-on-surface-variant" data-design-text-token="label-sm">
              Quality Grade &amp; Rate
            </span>
            {GRADE_OPTIONS.map((grade) => {
              const active = selectedGrade === grade.key;
              return (
                <button
                  key={grade.key}
                  type="button"
                  data-payout={grade.payout}
                  onClick={() => setSelectedGrade(grade.key)}
                  className={
                    active
                      ? 'grade-pill flex items-center justify-between px-md py-sm rounded-md bg-secondary-container text-on-secondary-container border-2 border-primary font-label text-label-sm'
                      : 'grade-pill flex items-center justify-between px-md py-sm rounded-md bg-surface-container-low text-on-surface border border-outline-variant font-label text-label-sm'
                  }
                >
                  <span data-design-text-token="label-sm">{grade.label}</span>
                  <span
                    className={
                      active
                        ? 'material-symbols-outlined text-title-md'
                        : 'material-symbols-outlined text-title-md text-on-surface-variant'
                    }
                    aria-hidden="true"
                  >
                    {active ? 'check_circle' : 'radio_button_unchecked'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Calculated Payout Banner */}
          <div className="bg-primary text-on-primary rounded-lg p-md flex flex-col gap-sm">
            <div className="flex items-center justify-between">
              <span className="font-body text-body-sm text-primary-container" data-design-text-token="body-sm">
                Instant Farmer Payout (bKash/Nagad)
              </span>
              <span id="payout-amount" className="font-headline text-title-lg text-accent tabular-nums" data-design-text-token="title-lg">
                {activeGradeObj.payout}
              </span>
            </div>
            <button
              id="confirm-receipt-btn"
              type="button"
              onClick={() => setReceiptPrinted(true)}
              className="w-full py-sm px-md rounded-md bg-accent text-on-accent font-label text-label-md hover:opacity-90 transition-opacity duration-state-change"
            >
              <span id="confirm-receipt-text" data-design-text-token="label-md">
                {receiptPrinted ? 'Receipt Printed • Payout Sent' : 'Confirm & Print Receipt'}
              </span>
            </button>
          </div>
        </section>

        {/* Live Dispatch & Logistics Queue */}
        <section className="flex flex-col gap-sm">
          <h2 className="font-headline text-title-md text-on-surface" data-design-text-token="title-md">
            Ready for B2B Dispatch (3 Batches)
          </h2>

          <article
            data-component-id="card-elevated"
            data-component-type="card"
            data-component-variant="elevated"
            className="bg-surface-container-lowest rounded-lg p-md border border-outline-variant shadow-sm flex flex-col gap-sm"
          >
            <header className="flex items-start justify-between gap-sm">
              <div className="flex flex-col">
                <span className="font-mono text-mono-sm text-on-surface-variant" data-design-text-token="mono-sm">
                  BATCH #B-892
                </span>
                <h3 className="font-title text-title-md text-on-surface" data-design-text-token="title-md">
                  1,200 kg Grade A Tomatoes
                </h3>
              </div>
              <span
                className="inline-flex items-center px-sm py-xs rounded-full bg-accent-container text-on-accent-container font-label text-label-sm shrink-0"
                data-design-text-token="label-sm"
              >
                Truck in 25m
              </span>
            </header>
            <p className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
              Destination: Dhaka Karwan Bazar Hub
            </p>
          </article>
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
              className="flex flex-col items-center justify-center gap-0.5 py-xs rounded-full text-on-surface-variant hover:text-primary transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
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
              aria-current="page"
              className="flex flex-col items-center justify-center gap-0.5 py-xs rounded-full bg-primary-container text-primary"
            >
              <span
                className="material-symbols-outlined text-title-lg"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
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
