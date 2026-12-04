import React from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../../hooks/usePageMeta';

export default function EnPublicLandingPage() {
  usePageMeta({ title: 'KrishiLink AI — Public Landing', lang: 'en', isBangla: false });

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
            KrishiLink AI
          </span>
        </div>
        <div className="flex items-center gap-xs">
          <Link
            to="/bn-home"
            className="inline-flex items-center px-md py-xs rounded-full bg-surface-container-lowest border border-outline-variant font-label text-label-sm text-primary shadow-sm hover:bg-secondary-container transition-colors duration-state-change"
          >
            <span data-design-text-token="label-sm">বাংলা</span>
          </Link>
          <Link
            to="/en-login"
            className="inline-flex items-center px-md py-xs rounded-full bg-primary text-on-primary font-label text-label-md shadow-sm hover:opacity-90 transition-opacity duration-state-change"
          >
            <span data-design-text-token="label-md">Login</span>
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
            SDG 2 &amp; 8 Aligned • Zero Middlemen
          </span>
          <h1 className="font-display text-display-lg-mobile text-on-surface text-balance" data-design-text-token="display-lg-mobile">
            Fair Harvests. Direct Markets. AI Powered.
          </h1>
          <p className="font-body text-body-md text-on-surface-variant text-pretty" data-design-text-token="body-md">
            Connecting Bangladeshi farmers directly to grading hubs, micro-loans, and bulk buyers.
          </p>
          <div className="grid grid-cols-2 gap-sm pt-xs">
            <Link
              to="/en-buyer"
              className="inline-flex items-center justify-center px-sm py-md rounded-md bg-accent text-on-accent font-label text-label-md text-center shadow-sm hover:opacity-90"
            >
              <span data-design-text-token="label-md">Explore Market</span>
            </Link>
            <Link
              to="/en-ai-scanner"
              className="inline-flex items-center justify-center gap-xs px-sm py-md rounded-md bg-surface-container-lowest text-primary border border-primary font-label text-label-md text-center hover:bg-secondary-container"
            >
              <span data-design-text-token="label-md">Try AI Scanner</span>
            </Link>
          </div>
        </section>

        {/* Live Impact Strip (3 Columns) */}
        <section className="grid grid-cols-3 gap-sm items-stretch">
          <article className="h-full bg-surface-container-lowest rounded-lg p-md border border-outline-variant shadow-sm flex flex-col justify-between gap-xs">
            <span className="font-headline text-title-md text-primary tabular-nums" data-design-text-token="title-md">
              ৳18M+
            </span>
            <span className="font-body text-body-sm text-on-surface-variant leading-tight" data-design-text-token="body-sm">
              Paid to Farmers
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
              Repayment
            </span>
          </article>
        </section>

        {/* Platform Overview (2x2 Bento Grid) */}
        <section className="grid grid-cols-2 gap-md items-stretch">
          <Link to="/en-ai-scanner" className="h-full bg-surface-container-lowest rounded-lg p-md border border-outline-variant shadow-sm flex flex-col justify-between gap-sm">
            <div className="w-9 h-9 rounded-md bg-secondary-container text-on-secondary-container flex items-center justify-center">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                qr_code_scanner
              </span>
            </div>
            <div className="flex flex-col gap-xs">
              <h2 className="font-title text-title-md text-on-surface" data-design-text-token="title-md">
                AI Crop Doctor
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
                Instant disease diagnosis &amp; grading.
              </p>
            </div>
          </Link>

          <Link to="/en-ngo" className="h-full bg-surface-container-lowest rounded-lg p-md border border-outline-variant shadow-sm flex flex-col justify-between gap-sm">
            <div className="w-9 h-9 rounded-md bg-accent-container text-on-accent-container flex items-center justify-center">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                account_balance
              </span>
            </div>
            <div className="flex flex-col gap-xs">
              <h2 className="font-title text-title-md text-on-surface" data-design-text-token="title-md">
                NGO Micro-Credit
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
                Collateral-free AI credit scoring.
              </p>
            </div>
          </Link>

          <Link to="/en-hub" className="h-full bg-surface-container-lowest rounded-lg p-md border border-outline-variant shadow-sm flex flex-col justify-between gap-sm">
            <div className="w-9 h-9 rounded-md bg-primary-container text-on-primary-container flex items-center justify-center">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                warehouse
              </span>
            </div>
            <div className="flex flex-col gap-xs">
              <h2 className="font-title text-title-md text-on-surface" data-design-text-token="title-md">
                Smart Grading Hubs
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
                Digital weighing &amp; cold dispatch.
              </p>
            </div>
          </Link>

          <Link to="/en-buyer" className="h-full bg-surface-container-lowest rounded-lg p-md border border-outline-variant shadow-sm flex flex-col justify-between gap-sm">
            <div className="w-9 h-9 rounded-md bg-secondary-container text-on-secondary-container flex items-center justify-center">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                storefront
              </span>
            </div>
            <div className="flex flex-col gap-xs">
              <h2 className="font-title text-title-md text-on-surface" data-design-text-token="title-md">
                Direct B2B Market
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
                Farm-to-retail bulk purchasing.
              </p>
            </div>
          </Link>
        </section>
      </main>

      {/* Floating Bottom Nav (Public) */}
      <nav
        aria-label="Public"
        className="fixed bottom-lg left-lg right-lg z-50 mx-auto max-w-[358px] rounded-full bg-surface-container-lowest/90 backdrop-blur-md border border-outline-variant shadow-lg px-sm py-xs"
      >
        <ul className="grid grid-cols-5 items-center">
          <li>
            <Link
              to="/en-home"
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
            <Link to="/en-ai-scanner" className="flex flex-col items-center justify-center gap-0.5 py-xs rounded-full text-on-surface-variant">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                qr_code_scanner
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                AI Scan
              </span>
            </Link>
          </li>
          <li>
            <Link to="/en-hub" className="flex flex-col items-center justify-center gap-0.5 py-xs rounded-full text-on-surface-variant">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                warehouse
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                Hubs
              </span>
            </Link>
          </li>
          <li>
            <Link to="/en-buyer" className="flex flex-col items-center justify-center gap-0.5 py-xs rounded-full text-on-surface-variant">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                storefront
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                Market
              </span>
            </Link>
          </li>
          <li>
            <Link to="/en-login" className="flex flex-col items-center justify-center gap-0.5 py-xs rounded-full text-on-surface-variant">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                login
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                Login
              </span>
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
