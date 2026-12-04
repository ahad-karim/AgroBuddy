import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../../hooks/usePageMeta';

const PAYMENT_OPTIONS = [
  { key: 'bkash', icon: 'account_balance_wallet', label: 'bKash Merchant Pay' },
  { key: 'bank', icon: 'account_balance', label: 'Bank Transfer' },
  { key: 'cod', icon: 'local_shipping', label: 'Cash on Hub Delivery' },
];

export default function B2BBulkCheckoutPage() {
  usePageMeta({ title: 'KrishiLink AI — B2B Bulk Checkout', lang: 'en', isBangla: false });

  const [selectedPayment, setSelectedPayment] = useState('bkash');
  const [confirmed, setConfirmed] = useState(false);

  return (
    <div
      className="min-h-[884px] max-w-[390px] mx-auto bg-surface flex flex-col"
      data-stitch-vh="min-h-[884px]===min-h-screen"
    >
      {/* Contextual Header */}
      <header className="px-lg pt-xl pb-md flex items-center justify-between gap-md">
        <div className="flex items-center gap-sm">
          <Link
            to="/buyer-marketplace"
            data-component-id="button-icon"
            data-component-type="button"
            data-component-variant="icon"
            aria-label="Back to Direct B2B Market"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant shadow-sm hover:bg-surface-container transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              arrow_back
            </span>
          </Link>
          <h1 className="font-headline text-headline-md text-on-surface" data-design-text-token="headline-md">
            Bulk Checkout
          </h1>
        </div>
        <span className="font-mono text-mono-sm text-on-surface-variant" data-design-text-token="mono-sm">
          ORD #KL-904
        </span>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-lg pb-2xl flex flex-col gap-lg">
        {/* Order Summary Card */}
        <section className="bg-surface-container-lowest rounded-lg p-lg border border-outline-variant shadow-sm flex flex-col gap-md">
          <header className="flex items-center justify-between">
            <h2 className="font-title text-title-lg text-on-surface" data-design-text-token="title-lg">
              Order Summary
            </h2>
            <span
              className="inline-flex items-center px-sm py-xs rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm"
              data-design-text-token="label-sm"
            >
              Grade A Certified
            </span>
          </header>

          <div className="flex flex-col gap-sm border-b border-outline-variant pb-md">
            <div className="flex items-start justify-between gap-sm">
              <span className="font-body text-body-md text-on-surface" data-design-text-token="body-md">
                200 kg Organic Red Potatoes @ ৳34/kg
              </span>
              <span className="font-label text-label-lg text-on-surface tabular-nums shrink-0" data-design-text-token="label-lg">
                ৳6,800
              </span>
            </div>
            <div className="flex items-center justify-between gap-sm">
              <span className="font-body text-body-md text-on-surface-variant" data-design-text-token="body-md">
                Direct Hub Transport Fee
              </span>
              <span className="font-label text-label-md text-on-surface tabular-nums" data-design-text-token="label-md">
                ৳450
              </span>
            </div>
            <div className="flex items-center justify-between gap-sm bg-secondary-container rounded-md px-sm py-xs">
              <span className="font-label text-label-md text-on-secondary-container" data-design-text-token="label-md">
                Middleman Savings (Saved!)
              </span>
              <span className="font-label text-label-md text-on-secondary-container tabular-nums" data-design-text-token="label-md">
                -৳1,600
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="font-title text-title-lg text-on-surface" data-design-text-token="title-lg">
              Total Payable
            </span>
            <span className="font-headline text-headline-lg text-primary tabular-nums" data-design-text-token="headline-lg">
              ৳7,250
            </span>
          </div>
        </section>

        {/* Payment Method Selector */}
        <section className="flex flex-col gap-sm">
          <h2 className="font-title text-title-md text-on-surface" data-design-text-token="title-md">
            Payment Method
          </h2>
          <div className="flex flex-col gap-sm" id="payment-methods">
            {PAYMENT_OPTIONS.map((opt) => {
              const active = selectedPayment === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setSelectedPayment(opt.key)}
                  className={
                    active
                      ? 'pay-option flex items-center justify-between px-md py-md rounded-lg bg-secondary-container border-2 border-primary text-on-secondary-container'
                      : 'pay-option flex items-center justify-between px-md py-md rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface'
                  }
                >
                  <div className="flex items-center gap-sm">
                    <span
                      className={
                        active
                          ? 'material-symbols-outlined text-title-lg'
                          : 'material-symbols-outlined text-title-lg text-on-surface-variant'
                      }
                      aria-hidden="true"
                    >
                      {opt.icon}
                    </span>
                    <span className="font-label text-label-lg" data-design-text-token="label-lg">
                      {opt.label}
                    </span>
                  </div>
                  <span
                    className={
                      active
                        ? 'pay-check material-symbols-outlined text-title-lg'
                        : 'pay-check material-symbols-outlined text-title-lg text-outline'
                    }
                    aria-hidden="true"
                  >
                    {active ? 'check_circle' : 'radio_button_unchecked'}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Live Supply Chain Tracker Stepper */}
        <section className="bg-surface-container-lowest rounded-lg p-lg border border-outline-variant shadow-sm flex flex-col gap-md">
          <div className="flex items-center justify-between">
            <h2 className="font-title text-title-lg text-on-surface" data-design-text-token="title-lg">
              Live Supply Chain Tracker
            </h2>
            <span
              className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-accent-container text-on-accent-container font-label text-label-sm"
              data-design-text-token="label-sm"
            >
              Live
            </span>
          </div>

          <ol className="flex flex-col gap-md">
            <li className="flex items-start gap-md">
              <span className="w-7 h-7 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  check
                </span>
              </span>
              <div className="flex flex-col">
                <span className="font-title text-title-md text-on-surface" data-design-text-token="title-md">
                  1. Harvest Graded at Rangpur Hub
                </span>
                <span className="font-body text-body-sm text-on-secondary-container" data-design-text-token="body-sm">
                  Done • AI Score 98%
                </span>
              </div>
            </li>

            <li className="flex items-start gap-md">
              <span className="w-7 h-7 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  check
                </span>
              </span>
              <div className="flex flex-col">
                <span className="font-title text-title-md text-on-surface" data-design-text-token="title-md">
                  2. Loaded onto Cold Truck
                </span>
                <span className="font-body text-body-sm text-on-secondary-container" data-design-text-token="body-sm">
                  Done • Temp 6°C verified
                </span>
              </div>
            </li>

            <li className="flex items-start gap-md">
              <span className="w-7 h-7 rounded-full bg-accent text-on-accent flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  local_shipping
                </span>
              </span>
              <div className="flex flex-col">
                <span className="font-title text-title-md text-on-surface" data-design-text-token="title-md">
                  3. In Transit via Jamuna Bridge
                </span>
                <span className="font-body text-body-sm text-on-accent-container" data-design-text-token="body-sm">
                  Live • ETA 2h 15m
                </span>
              </div>
            </li>

            <li className="flex items-start gap-md">
              <span className="w-7 h-7 rounded-full bg-surface-container-low text-on-surface-variant border border-outline-variant flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  storefront
                </span>
              </span>
              <div className="flex flex-col">
                <span className="font-title text-title-md text-on-surface-variant" data-design-text-token="title-md">
                  4. Delivery to Uttara Storefront
                </span>
                <span className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
                  Scheduled today, 4:30 PM
                </span>
              </div>
            </li>
          </ol>
        </section>

        {/* Confirm Bulk Order CTA */}
        <button
          id="confirm-order-btn"
          data-component-id="button-primary"
          data-component-type="button"
          data-component-variant="primary"
          type="button"
          onClick={() => setConfirmed(true)}
          className={
            confirmed
              ? 'w-full inline-flex items-center justify-center gap-sm px-xl py-md rounded-md bg-primary text-on-primary font-label text-label-lg shadow-sm'
              : 'w-full inline-flex items-center justify-center gap-sm px-xl py-md rounded-md bg-accent text-on-accent font-label text-label-lg shadow-sm hover:opacity-90 active:scale-95 transition-opacity duration-state-change'
          }
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            verified
          </span>
          <span id="confirm-order-text" data-design-text-token="label-lg">
            {confirmed ? 'Order Confirmed • Tracking Active' : 'Confirm Bulk Order'}
          </span>
        </button>
      </main>
    </div>
  );
}
