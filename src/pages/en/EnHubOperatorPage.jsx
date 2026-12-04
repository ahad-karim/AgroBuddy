import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../../hooks/usePageMeta';

const EN_GRADES = [
  { key: 'A', label: 'Grade A - ৳34/kg', payout: '৳15,300' },
  { key: 'B', label: 'Grade B - ৳28/kg', payout: '৳12,600' },
  { key: 'C', label: 'Grade C - ৳19/kg', payout: '৳8,550' },
];

export default function EnHubOperatorPage() {
  usePageMeta({ title: 'KrishiLink AI — Rangpur Hub #04', lang: 'en', isBangla: false });

  const [crop, setCrop] = useState('Red Potato');
  const [weight, setWeight] = useState('450 kg');
  const [selectedGrade, setSelectedGrade] = useState('A');
  const [paid, setPaid] = useState(false);

  const activeGrade = EN_GRADES.find((g) => g.key === selectedGrade) || EN_GRADES[0];

  return (
    <div
      className="min-h-[884px] max-w-[390px] mx-auto bg-surface flex flex-col relative"
      data-stitch-vh="min-h-[884px]===min-h-screen"
    >
      {/* Top Bar */}
      <header className="px-lg pt-xl pb-md flex items-center justify-between gap-sm">
        <div className="flex flex-col">
          <h1 className="font-headline text-title-lg text-on-surface" data-design-text-token="title-lg">
            Rangpur Hub #04
          </h1>
          <span className="font-label text-label-sm text-on-secondary-container" data-design-text-token="label-sm">
            Live • Receiving
          </span>
        </div>
        <button
          type="button"
          className="inline-flex items-center gap-xs px-md py-sm rounded-full bg-accent text-on-accent font-label text-label-sm shadow-sm"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            qr_code_scanner
          </span>
          <span data-design-text-token="label-sm">Scan Farmer QR</span>
        </button>
      </header>

      {/* Main */}
      <main className="flex-1 px-lg pb-nav-clearance flex flex-col gap-lg">
        {/* Daily Intake Bar */}
        <section className="bg-surface-container-lowest rounded-lg p-md border border-outline-variant shadow-sm flex flex-col gap-sm">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-md text-on-surface" data-design-text-token="label-md">
              Today&apos;s Intake
            </span>
            <span className="font-label text-label-md text-primary tabular-nums" data-design-text-token="label-md">
              4,250 kg / 6,000 kg
            </span>
          </div>
          <div className="w-full h-3 rounded-full bg-surface-container-high overflow-hidden flex">
            <div className="h-full w-[42%] bg-primary" />
            <div className="h-full w-[20%] bg-secondary" />
            <div className="h-full w-[9%] bg-accent" />
          </div>
        </section>

        {/* Log Harvest Batch Card */}
        <section className="bg-surface-container-lowest rounded-2xl p-lg border border-outline-variant shadow-sm flex flex-col gap-md">
          <h2 className="font-title text-title-lg text-on-surface" data-design-text-token="title-lg">
            Log Harvest Batch
          </h2>

          <div className="bg-surface-container-low rounded-md px-md py-sm border border-outline-variant flex items-center justify-between">
            <span className="font-label text-label-md text-on-surface" data-design-text-token="label-md">
              Abdul Karim #F-409
            </span>
            <span className="material-symbols-outlined text-on-surface-variant text-title-lg" aria-hidden="true">
              expand_more
            </span>
          </div>

          <div className="grid grid-cols-2 gap-sm">
            <label className="flex flex-col gap-xs">
              <span className="font-label text-label-sm text-on-surface-variant" data-design-text-token="label-sm">
                Crop
              </span>
              <input
                type="text"
                value={crop}
                onChange={(e) => setCrop(e.target.value)}
                className="w-full rounded-md border border-outline-variant bg-surface-container-lowest px-sm py-sm font-body text-body-sm text-on-surface"
              />
            </label>
            <label className="flex flex-col gap-xs">
              <span className="font-label text-label-sm text-on-surface-variant" data-design-text-token="label-sm">
                Weight
              </span>
              <input
                type="text"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full rounded-md border border-outline-variant bg-surface-container-lowest px-sm py-sm font-body text-body-sm text-on-surface tabular-nums"
              />
            </label>
          </div>

          <div className="flex flex-col gap-xs">
            {EN_GRADES.map((g) => {
              const active = selectedGrade === g.key;
              return (
                <button
                  key={g.key}
                  type="button"
                  onClick={() => setSelectedGrade(g.key)}
                  className={
                    active
                      ? 'flex items-center justify-between px-md py-sm rounded-md bg-secondary-container text-on-secondary-container border-2 border-primary font-label text-label-sm'
                      : 'flex items-center justify-between px-md py-sm rounded-md bg-surface-container-low text-on-surface border border-outline-variant font-label text-label-sm'
                  }
                  data-design-text-token="label-sm"
                >
                  <span>{g.label}</span>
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

          <div className="bg-primary text-on-primary rounded-lg p-md flex flex-col gap-sm">
            <div className="flex items-center justify-between">
              <span className="font-body text-body-sm text-primary-container" data-design-text-token="body-sm">
                Instant Payout via bKash
              </span>
              <span className="font-headline text-title-lg text-accent tabular-nums" data-design-text-token="title-lg">
                {activeGrade.payout}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setPaid(true)}
              className="w-full py-sm px-md rounded-md bg-accent text-on-accent font-label text-label-md"
              data-design-text-token="label-md"
            >
              {paid ? 'Confirmed • Payout Sent' : 'Confirm & Pay Farmer'}
            </button>
          </div>
        </section>
      </main>

      {/* Floating Bottom Nav (Hub Role) */}
      <nav
        aria-label="Hub"
        className="fixed bottom-lg left-lg right-lg z-50 mx-auto max-w-[358px] rounded-full bg-surface-container-lowest/90 backdrop-blur-md border border-outline-variant shadow-lg px-sm py-xs"
      >
        <ul className="grid grid-cols-5 items-center">
          <li>
            <Link
              to="/en-hub"
              aria-current="page"
              className="flex flex-col items-center justify-center gap-0.5 py-xs rounded-full bg-primary-container text-primary"
            >
              <span
                className="material-symbols-outlined text-title-lg"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                move_to_inbox
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                Intake
              </span>
            </Link>
          </li>
          <li>
            <Link to="/en-ai-scanner" className="flex flex-col items-center justify-center gap-0.5 py-xs rounded-full text-on-surface-variant">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                qr_code_scanner
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                AI Grade
              </span>
            </Link>
          </li>
          <li>
            <Link to="/en-buyer" className="flex flex-col items-center justify-center gap-0.5 py-xs rounded-full text-on-surface-variant">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                local_shipping
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                Dispatch
              </span>
            </Link>
          </li>
          <li>
            <Link to="/en-hub" className="flex flex-col items-center justify-center gap-0.5 py-xs rounded-full text-on-surface-variant">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                inventory_2
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                Inventory
              </span>
            </Link>
          </li>
          <li>
            <Link to="/en-login" className="flex flex-col items-center justify-center gap-0.5 py-xs rounded-full text-on-surface-variant">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                info
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                Hub Info
              </span>
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
