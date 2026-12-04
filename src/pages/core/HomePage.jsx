import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { usePageMeta } from '../../hooks/usePageMeta';

export default function HomePage() {
  const navigate = useNavigate();
  usePageMeta({ title: 'KrishiLink AI — Home', lang: 'en', isBangla: false });

  return (
    <div
      className="min-h-[884px] max-w-[390px] mx-auto bg-surface flex flex-col relative"
      data-stitch-vh="min-h-[884px]===min-h-screen"
    >
      {/* Top Navigation Header */}
      <header className="px-lg pt-xl pb-md flex items-center justify-between gap-sm">
        <div className="flex items-center gap-sm">
          <div className="w-9 h-9 rounded-md bg-primary text-on-primary flex items-center justify-center shadow-sm">
            <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
              eco
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-headline text-title-lg text-primary leading-none" data-design-text-token="title-lg">
              KrishiLink AI
            </span>
            <span className="font-label text-label-sm text-on-secondary-container" data-design-text-token="label-sm">
              Bangladesh
            </span>
          </div>
        </div>

        <div className="flex items-center gap-xs">
          <button
            id="home-lang-toggle"
            type="button"
            aria-label="Toggle language"
            onClick={() => navigate('/bn-home')}
            className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-surface-container-lowest border border-outline-variant font-label text-label-sm text-primary shadow-sm"
          >
            <span className="font-bold text-primary" id="home-lang-en">
              EN
            </span>
            <span className="text-on-surface-variant">|</span>
            <span className="text-on-surface-variant" id="home-lang-bn">
              বাংলা
            </span>
          </button>

          <Link
            to="/login"
            data-component-id="button-pill"
            data-component-type="button"
            data-component-variant="primary"
            className="inline-flex items-center justify-center px-md py-xs rounded-full bg-primary text-on-primary font-label text-label-md shadow-sm hover:opacity-90 transition-opacity duration-state-change"
          >
            <span data-design-text-token="label-md">Login</span>
          </Link>
        </div>
      </header>

      {/* Main Scrollable Content */}
      <main className="flex-1 px-lg pb-nav-clearance flex flex-col gap-lg">
        {/* Hero Section */}
        <section className="bg-surface-container-lowest rounded-2xl p-xl border border-outline-variant shadow-sm flex flex-col gap-md">
          <span
            data-component-id="badge-success"
            data-component-type="badge"
            data-component-variant="success"
            role="status"
            className="self-start inline-flex items-center gap-xs px-md py-xs rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm"
          >
            <span className="material-symbols-outlined text-label-md" aria-hidden="true">
              verified
            </span>
            <span data-design-text-token="label-sm">SDG 2 &amp; SDG 8 Aligned • Zero Middlemen</span>
          </span>

          <h1 className="font-display text-display-lg-mobile text-on-surface text-balance" data-design-text-token="display-lg-mobile">
            Fair Harvests. Direct Markets. AI Powered.
          </h1>

          <p className="font-body text-body-md text-on-surface-variant text-pretty" data-design-text-token="body-md">
            Connecting Bangladeshi farmers directly to grading hubs, micro-loans, and bulk buyers.
          </p>

          <div className="grid grid-cols-2 gap-sm pt-xs">
            <Link
              to="/buyer-marketplace"
              data-component-id="button-primary"
              data-component-type="button"
              data-component-variant="primary"
              className="inline-flex items-center justify-center gap-xs px-sm py-md rounded-md bg-accent text-on-accent font-label text-label-md text-center shadow-sm hover:opacity-90 active:scale-95 transition-opacity duration-state-change"
            >
              <span data-design-text-token="label-md">Explore Market</span>
            </Link>

            <Link
              to="/ai-scanner"
              data-component-id="button-secondary"
              data-component-type="button"
              data-component-variant="secondary"
              className="inline-flex items-center justify-center gap-xs px-sm py-md rounded-md bg-surface-container-lowest text-primary border border-primary font-label text-label-md text-center hover:bg-secondary-container active:scale-95 transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                photo_camera
              </span>
              <span data-design-text-token="label-md">Scan Crop AI</span>
            </Link>
          </div>
        </section>

        {/* Live Ecosystem Stats Strip (3-Column) */}
        <section className="grid grid-cols-3 gap-sm items-stretch">
          <article className="h-full bg-surface-container-lowest rounded-lg p-md border border-outline-variant shadow-sm flex flex-col justify-between gap-xs">
            <span className="font-headline text-title-md text-primary tabular-nums" data-design-text-token="title-md">
              ৳1.8Cr+
            </span>
            <span className="font-body text-body-sm text-on-surface-variant leading-tight" data-design-text-token="body-sm">
              Farmer Payouts
            </span>
          </article>
          <article className="h-full bg-surface-container-lowest rounded-lg p-md border border-outline-variant shadow-sm flex flex-col justify-between gap-xs">
            <span className="font-headline text-title-md text-primary tabular-nums" data-design-text-token="title-md">
              42
            </span>
            <span className="font-body text-body-sm text-on-surface-variant leading-tight" data-design-text-token="body-sm">
              Active Hubs
            </span>
          </article>
          <article className="h-full bg-surface-container-lowest rounded-lg p-md border border-outline-variant shadow-sm flex flex-col justify-between gap-xs">
            <span className="font-headline text-title-md text-primary tabular-nums" data-design-text-token="title-md">
              98.5%
            </span>
            <span className="font-body text-body-sm text-on-surface-variant leading-tight" data-design-text-token="body-sm">
              Loan Repayment
            </span>
          </article>
        </section>

        {/* Core Platform Modules (2x2 Bento Grid) */}
        <section className="flex flex-col gap-md">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-title-lg text-on-surface" data-design-text-token="title-lg">
              Core Modules
            </h2>
            <span className="font-label text-label-sm text-on-secondary-container" data-design-text-token="label-sm">
              4 Pillars
            </span>
          </div>

          <div className="grid grid-cols-2 gap-md items-stretch">
            <Link
              to="/ai-scanner"
              data-component-id="card-interactive"
              data-component-type="card"
              data-component-variant="interactive"
              className="h-full bg-surface-container-lowest rounded-lg p-md border border-outline-variant shadow-sm flex flex-col justify-between gap-sm hover:border-secondary transition-colors duration-state-change"
            >
              <div className="w-9 h-9 rounded-md bg-secondary-container text-on-secondary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  qr_code_scanner
                </span>
              </div>
              <div className="flex flex-col gap-xs">
                <h3 className="font-title text-title-md text-on-surface" data-design-text-token="title-md">
                  AI Crop Scanner
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
                  Instant Bangla disease detection &amp; quality grading.
                </p>
              </div>
            </Link>

            <Link
              to="/ngo-portal"
              data-component-id="card-interactive"
              data-component-type="card"
              data-component-variant="interactive"
              className="h-full bg-surface-container-lowest rounded-lg p-md border border-outline-variant shadow-sm flex flex-col justify-between gap-sm hover:border-secondary transition-colors duration-state-change"
            >
              <div className="w-9 h-9 rounded-md bg-accent-container text-on-accent-container flex items-center justify-center">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  account_balance
                </span>
              </div>
              <div className="flex flex-col gap-xs">
                <h3 className="font-title text-title-md text-on-surface" data-design-text-token="title-md">
                  NGO Loans
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
                  Collateral-free credit scored via harvest &amp; MFS data.
                </p>
              </div>
            </Link>

            <Link
              to="/grading-hub"
              data-component-id="card-interactive"
              data-component-type="card"
              data-component-variant="interactive"
              className="h-full bg-surface-container-lowest rounded-lg p-md border border-outline-variant shadow-sm flex flex-col justify-between gap-sm hover:border-secondary transition-colors duration-state-change"
            >
              <div className="w-9 h-9 rounded-md bg-primary-container text-on-primary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  warehouse
                </span>
              </div>
              <div className="flex flex-col gap-xs">
                <h3 className="font-title text-title-md text-on-surface" data-design-text-token="title-md">
                  Grading Hubs
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
                  Digital weighing, sorting &amp; cold-chain dispatch.
                </p>
              </div>
            </Link>

            <Link
              to="/buyer-marketplace"
              data-component-id="card-interactive"
              data-component-type="card"
              data-component-variant="interactive"
              className="h-full bg-surface-container-lowest rounded-lg p-md border border-outline-variant shadow-sm flex flex-col justify-between gap-sm hover:border-secondary transition-colors duration-state-change"
            >
              <div className="w-9 h-9 rounded-md bg-secondary-container text-on-secondary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  storefront
                </span>
              </div>
              <div className="flex flex-col gap-xs">
                <h3 className="font-title text-title-md text-on-surface" data-design-text-token="title-md">
                  B2B Market
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
                  Direct farm-to-retail wholesale purchasing.
                </p>
              </div>
            </Link>
          </div>
        </section>

        {/* How It Works (3-Step Horizontal Stepper Card) */}
        <section className="bg-primary text-on-primary rounded-2xl p-lg shadow-sm flex flex-col gap-md">
          <span className="font-label text-label-sm text-primary-container" data-design-text-token="label-sm">
            HOW IT WORKS
          </span>
          <div className="grid grid-cols-3 gap-sm items-start">
            <div className="flex flex-col gap-xs">
              <span
                className="w-7 h-7 rounded-full bg-accent text-on-accent font-label text-label-md flex items-center justify-center tabular-nums"
                data-design-text-token="label-md"
              >
                1
              </span>
              <span className="font-label text-label-md text-on-primary leading-tight" data-design-text-token="label-md">
                Scan &amp; Grade
              </span>
            </div>
            <div className="flex flex-col gap-xs">
              <span
                className="w-7 h-7 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-md flex items-center justify-center tabular-nums"
                data-design-text-token="label-md"
              >
                2
              </span>
              <span className="font-label text-label-md text-on-primary leading-tight" data-design-text-token="label-md">
                Drop at Hub
              </span>
            </div>
            <div className="flex flex-col gap-xs">
              <span
                className="w-7 h-7 rounded-full bg-primary-container text-on-primary-container font-label text-label-md flex items-center justify-center tabular-nums"
                data-design-text-token="label-md"
              >
                3
              </span>
              <span className="font-label text-label-md text-on-primary leading-tight" data-design-text-token="label-md">
                Instant MFS Pay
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
