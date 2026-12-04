import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../../hooks/usePageMeta';

const EN_MODES = ['Disease Diagnosis', 'Harvest Quality Grader'];

export default function EnAiCropScannerPage() {
  usePageMeta({ title: 'KrishiLink AI — AI Crop Doctor & Grader', lang: 'en', isBangla: false });

  const [mode, setMode] = useState(0);
  const [playing, setPlaying] = useState(false);

  return (
    <div
      className="min-h-[884px] max-w-[390px] mx-auto bg-surface flex flex-col relative"
      data-stitch-vh="min-h-[884px]===min-h-screen"
    >
      {/* Top Bar */}
      <header className="px-lg pt-xl pb-md flex items-center justify-between gap-sm">
        <h1 className="font-headline text-title-lg text-on-surface" data-design-text-token="title-lg">
          AI Crop Doctor &amp; Grader
        </h1>
        <button
          type="button"
          className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-surface-container-lowest border border-outline-variant font-label text-label-sm text-on-surface shadow-sm"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            history
          </span>
          <span data-design-text-token="label-sm">Scan History</span>
        </button>
      </header>

      {/* Main */}
      <main className="flex-1 px-lg pb-nav-clearance flex flex-col gap-md">
        {/* Mode Toggle */}
        <div className="grid grid-cols-2 gap-xs p-xs rounded-full bg-surface-container-low border border-outline-variant">
          {EN_MODES.map((label, idx) => (
            <button
              key={label}
              type="button"
              onClick={() => setMode(idx)}
              className={
                mode === idx
                  ? 'py-xs px-sm rounded-full bg-primary text-on-primary font-label text-label-sm text-center'
                  : 'py-xs px-sm rounded-full text-on-surface-variant font-label text-label-sm text-center'
              }
              data-design-text-token="label-sm"
            >
              {label}
            </button>
          ))}
        </div>

        {/* Camera Viewfinder */}
        <section className="relative h-[260px] rounded-2xl overflow-hidden border border-outline-variant shadow-sm bg-primary">
          <img
            src="https://lh3.googleusercontent.com/aida/ALJJyrAfkpCtpIWIGI3cb-qpBKtNez0DClvfukOYUyIYN7I4aF6-HMSfDyE6Y3SMRO6oIE96p_2-yueHkOgmMimsSNRO6fABjE_QIpt3XGeLcp3nd6_vCc3K4fw1wp4VyXgNnWjewBaqFq-25Il_PGFckmXrlrjR6U0ql67cUOjMe7k7vhxIW6orUu-UJDn5zsQc7C_69gNQsLntcEKIuevRpopytL_WelmUbmEJDRoawgmJghxu7MXmZNJC"
            alt="Potato leaf in AR viewfinder"
            className="w-full h-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-primary/25 pointer-events-none" />
          <div className="absolute inset-lg border-2 border-secondary/80 rounded-xl pointer-events-none" />

          <div className="absolute inset-0 flex items-center justify-center">
            <button
              type="button"
              aria-label="Capture photo"
              className="w-16 h-16 rounded-full bg-accent text-on-accent border-4 border-on-primary shadow-lg flex items-center justify-center"
            >
              <span className="material-symbols-outlined text-headline-lg" aria-hidden="true">
                photo_camera
              </span>
            </button>
          </div>

          <button
            type="button"
            className="absolute bottom-md left-md inline-flex items-center gap-xs px-md py-xs rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant shadow-sm font-label text-label-sm"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              photo_library
            </span>
            <span data-design-text-token="label-sm">Upload Photo</span>
          </button>
        </section>

        {/* AI Diagnosis Card */}
        <article className="bg-surface-container-lowest rounded-lg p-lg border border-outline-variant shadow-sm flex flex-col gap-md">
          <header className="flex items-start justify-between gap-sm">
            <h2 className="font-title text-title-md text-on-surface" data-design-text-token="title-md">
              Potato Leaf
            </h2>
            <span
              className="px-sm py-xs rounded-full bg-accent-container text-on-accent-container font-label text-label-sm shrink-0"
              data-design-text-token="label-sm"
            >
              Early Blight Detected
            </span>
          </header>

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

          <ul className="flex flex-col gap-xs font-body text-body-sm text-on-surface-variant">
            <li data-design-text-token="body-sm">1. Apply copper fungicide (2g/L)</li>
            <li data-design-text-token="body-sm">2. Avoid overhead watering for 48h</li>
          </ul>

          <button
            type="button"
            onClick={() => setPlaying((prev) => !prev)}
            className="w-full flex items-center justify-center gap-sm px-md py-sm rounded-full bg-secondary-container text-on-secondary-container font-label text-label-md"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              play_circle
            </span>
            <span data-design-text-token="label-md">
              {playing ? 'Playing Voice Guide (0:18)' : 'Play Voice Guide (0:24)'}
            </span>
          </button>

          <Link
            to="/en-hub"
            className="w-full inline-flex items-center justify-center px-xl py-md rounded-md bg-primary text-on-primary font-label text-label-lg shadow-sm"
          >
            <span data-design-text-token="label-lg">Save &amp; Attach to Hub Batch</span>
          </Link>
        </article>
      </main>

      {/* Floating Bottom Nav */}
      <nav
        aria-label="Primary"
        className="fixed bottom-lg left-lg right-lg z-50 mx-auto max-w-[358px] rounded-full bg-surface-container-lowest/90 backdrop-blur-md border border-outline-variant shadow-lg px-sm py-xs"
      >
        <ul className="grid grid-cols-5 items-center">
          <li>
            <Link to="/en-home" className="flex flex-col items-center justify-center gap-0.5 py-xs rounded-full text-on-surface-variant">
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
              to="/en-ai-scanner"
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
            <Link to="/en-ngo" className="flex flex-col items-center justify-center gap-0.5 py-xs rounded-full text-on-surface-variant">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                account_balance
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                NGO
              </span>
            </Link>
          </li>
          <li>
            <Link to="/en-hub" className="flex flex-col items-center justify-center gap-0.5 py-xs rounded-full text-on-surface-variant">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                warehouse
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                Hub
              </span>
            </Link>
          </li>
          <li>
            <Link to="/en-buyer" className="flex flex-col items-center justify-center gap-0.5 py-xs rounded-full text-on-surface-variant">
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
