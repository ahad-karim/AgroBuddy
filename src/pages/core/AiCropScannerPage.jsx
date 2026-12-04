import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { usePageMeta } from '../../hooks/usePageMeta';

const MODE_TABS = ['Disease Diagnosis', 'Quality Grader'];

export default function AiCropScannerPage() {
  const navigate = useNavigate();
  usePageMeta({ title: 'KrishiLink AI — AI Crop Doctor & Grader', lang: 'en', isBangla: false });

  const [activeTab, setActiveTab] = useState(0);
  const [playing, setPlaying] = useState(false);

  return (
    <div
      className="min-h-[884px] max-w-[390px] mx-auto bg-surface flex flex-col relative"
      data-stitch-vh="min-h-[884px]===min-h-screen"
    >
      {/* Top App Bar */}
      <header className="px-lg pt-xl pb-md flex items-center justify-between gap-sm">
        <h1 id="page-title" className="font-headline text-title-lg text-on-surface" data-design-text-token="title-lg">
          AI Crop Doctor &amp; Grader
        </h1>
        <div className="flex items-center gap-xs">
          <button
            data-component-id="button-icon"
            data-component-type="button"
            data-component-variant="icon"
            type="button"
            aria-label="Past Scans"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant shadow-sm hover:bg-surface-container transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              history
            </span>
          </button>
          <button
            id="lang-toggle"
            type="button"
            aria-label="Toggle language"
            onClick={() => navigate('/bn-ai-scanner')}
            className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-surface-container-lowest border border-outline-variant font-label text-label-sm text-primary shadow-sm"
          >
            <span className="font-bold text-primary" id="lang-en">
              EN
            </span>
            <span className="text-on-surface-variant">|</span>
            <span className="text-on-surface-variant" id="lang-bn">
              বাংলা
            </span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-lg pb-nav-clearance flex flex-col gap-md">
        {/* Mode Switcher Segmented Control */}
        <div
          className="grid grid-cols-2 gap-xs p-xs rounded-full bg-surface-container-low border border-outline-variant"
          id="scan-mode-tabs"
        >
          {MODE_TABS.map((label, idx) => (
            <button
              key={label}
              type="button"
              onClick={() => setActiveTab(idx)}
              className={
                activeTab === idx
                  ? 'mode-tab py-xs px-sm rounded-full bg-primary text-on-primary font-label text-label-md text-center'
                  : 'mode-tab py-xs px-sm rounded-full text-on-surface-variant font-label text-label-md text-center'
              }
            >
              <span data-design-text-token="label-md">{label}</span>
            </button>
          ))}
        </div>

        {/* Interactive Camera / Upload Viewfinder Card */}
        <section className="relative h-[260px] rounded-2xl overflow-hidden border border-outline-variant shadow-sm bg-primary">
          <img
            src="https://lh3.googleusercontent.com/aida/ALJJyrAfkpCtpIWIGI3cb-qpBKtNez0DClvfukOYUyIYN7I4aF6-HMSfDyE6Y3SMRO6oIE96p_2-yueHkOgmMimsSNRO6fABjE_QIpt3XGeLcp3nd6_vCc3K4fw1wp4VyXgNnWjewBaqFq-25Il_PGFckmXrlrjR6U0ql67cUOjMe7k7vhxIW6orUu-UJDn5zsQc7C_69gNQsLntcEKIuevRpopytL_WelmUbmEJDRoawgmJghxu7MXmZNJC"
            alt="Potato plant leaf in AR scanning viewfinder"
            className="w-full h-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-primary/25 pointer-events-none" />

          {/* AR Sprout Green Corner Framing Brackets */}
          <div className="absolute inset-lg pointer-events-none">
            <div className="absolute top-0 left-0 w-7 h-7 border-t-4 border-l-4 border-secondary rounded-tl-sm" />
            <div className="absolute top-0 right-0 w-7 h-7 border-t-4 border-r-4 border-secondary rounded-tr-sm" />
            <div className="absolute bottom-0 left-0 w-7 h-7 border-b-4 border-l-4 border-secondary rounded-bl-sm" />
            <div className="absolute bottom-0 right-0 w-7 h-7 border-b-4 border-r-4 border-secondary rounded-br-sm" />
          </div>

          {/* Central Circular Warm Amber Shutter Button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <button
              type="button"
              aria-label="Capture crop photo"
              className="w-16 h-16 rounded-full bg-accent text-on-accent border-4 border-on-primary shadow-lg flex items-center justify-center hover:opacity-95 active:scale-95 transition-transform duration-state-change"
            >
              <span className="material-symbols-outlined text-headline-lg" aria-hidden="true">
                photo_camera
              </span>
            </button>
          </div>

          {/* Bottom-Left Upload from Gallery Pill */}
          <button
            type="button"
            className="absolute bottom-md left-md inline-flex items-center gap-xs px-md py-xs rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant shadow-sm font-label text-label-sm"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              photo_library
            </span>
            <span data-design-text-token="label-sm">Upload from Gallery</span>
          </button>

          {/* Bottom-Right Flash Toggle */}
          <button
            data-component-id="button-icon"
            data-component-type="button"
            data-component-variant="icon"
            type="button"
            aria-label="Toggle flash"
            className="absolute bottom-md right-md inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant shadow-sm"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              flash_on
            </span>
          </button>
        </section>

        {/* AI Analysis Result Card */}
        <article
          data-component-id="card-action"
          data-component-type="card"
          data-component-variant="action"
          className="bg-surface-container-lowest rounded-lg p-lg border border-outline-variant shadow-sm flex flex-col gap-md"
        >
          <header className="flex items-start justify-between gap-sm">
            <div className="flex flex-col gap-xs">
              <h2 className="font-title text-title-md text-on-surface" data-design-text-token="title-md">
                Potato Leaf • Solanum
              </h2>
              <span className="font-mono text-mono-sm text-on-surface-variant" data-design-text-token="mono-sm">
                SCAN #AI-4092
              </span>
            </div>
            <span
              role="status"
              className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-accent-container text-on-accent-container font-label text-label-sm shrink-0"
            >
              <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                warning
              </span>
              <span data-design-text-token="label-sm">Early Blight Detected</span>
            </span>
          </header>

          {/* Confidence & Severity Meters */}
          <div className="bg-surface-container-low rounded-lg p-md flex flex-col gap-sm">
            <div className="flex flex-col gap-xs">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm text-on-surface" data-design-text-token="label-sm">
                  AI Confidence
                </span>
                <span className="font-label text-label-md text-primary tabular-nums" data-design-text-token="label-md">
                  96.4%
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
                <div className="h-full w-[96%] rounded-full bg-secondary" />
              </div>
            </div>

            <div className="flex flex-col gap-xs">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm text-on-surface" data-design-text-token="label-sm">
                  Severity
                </span>
                <span className="font-label text-label-md text-on-accent-container tabular-nums" data-design-text-token="label-md">
                  Low (12% leaf area)
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
                <div className="h-full w-[18%] rounded-full bg-accent-alert" />
              </div>
            </div>
          </div>

          {/* Actionable Treatment & Advice */}
          <ul className="flex flex-col gap-xs">
            <li className="flex items-start gap-sm">
              <span className="material-symbols-outlined text-primary text-title-md mt-0.5 shrink-0" aria-hidden="true">
                science
              </span>
              <span className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
                1. Apply organic copper-based fungicide (2g/L water).
              </span>
            </li>
            <li className="flex items-start gap-sm">
              <span className="material-symbols-outlined text-primary text-title-md mt-0.5 shrink-0" aria-hidden="true">
                water_drop
              </span>
              <span className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
                2. Reduce overhead irrigation for 48 hours.
              </span>
            </li>
            <li className="flex items-start gap-sm">
              <span className="material-symbols-outlined text-primary text-title-md mt-0.5 shrink-0" aria-hidden="true">
                trending_up
              </span>
              <span className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
                3. Estimated yield protection: +18%.
              </span>
            </li>
          </ul>

          {/* Audio Playback Strip */}
          <button
            id="audio-play-btn"
            type="button"
            onClick={() => setPlaying((prev) => !prev)}
            className="w-full flex items-center justify-between px-md py-sm rounded-full bg-secondary-container text-on-secondary-container border border-secondary/30"
          >
            <div className="flex items-center gap-sm">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                play_circle
              </span>
              <span id="audio-label" className="font-label text-label-md" data-design-text-token="label-md">
                {playing ? 'Playing Bangla Audio • 0:18' : 'Listen in Bangla • 0:24'}
              </span>
            </div>
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              graphic_eq
            </span>
          </button>

          {/* Full-width Emerald Action Button */}
          <Link
            to="/grading-hub"
            data-component-id="button-primary-emerald"
            data-component-type="button"
            data-component-variant="primary"
            className="w-full inline-flex items-center justify-center gap-sm px-xl py-md rounded-md bg-primary text-on-primary font-label text-label-lg shadow-sm hover:opacity-90 transition-opacity duration-state-change"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              attach_file
            </span>
            <span data-design-text-token="label-lg">Attach Scan to Hub Batch</span>
          </Link>
        </article>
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
              aria-current="page"
              className="flex flex-col items-center justify-center gap-0.5 py-xs rounded-full bg-primary-container text-primary"
            >
              <span
                className="material-symbols-outlined text-title-lg"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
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
