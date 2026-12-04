import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../../hooks/usePageMeta';

const ROLE_OPTIONS = [
  {
    key: 'farmer',
    icon: 'agriculture',
    title: 'Farmer',
    subtitle: 'Scan & sell harvest',
    route: '/ai-scanner',
  },
  {
    key: 'ngo',
    icon: 'account_balance',
    title: 'NGO Officer',
    subtitle: 'Score & approve loans',
    route: '/ngo-portal',
  },
  {
    key: 'hub',
    icon: 'warehouse',
    title: 'Hub Operator',
    subtitle: 'Grade & dispatch',
    route: '/grading-hub',
  },
  {
    key: 'buyer',
    icon: 'storefront',
    title: 'B2B Buyer',
    subtitle: 'Order bulk produce',
    route: '/buyer-marketplace',
  },
];

export default function LoginRoleSelectionPage() {
  usePageMeta({ title: 'KrishiLink AI — Sign In', lang: 'en', isBangla: false });

  const [selectedRole, setSelectedRole] = useState('farmer');
  const [isBn, setIsBn] = useState(false);

  const activeOption = ROLE_OPTIONS.find((r) => r.key === selectedRole);
  const continueRoute = activeOption ? activeOption.route : '/home';

  return (
    <div
      className="min-h-[884px] max-w-[390px] mx-auto bg-surface flex flex-col justify-between px-lg py-xl gap-xl"
      data-stitch-vh="min-h-[884px]===min-h-screen"
    >
      {/* Top Header */}
      <header className="flex items-center justify-between gap-md">
        <Link to="/home" className="flex items-center gap-sm">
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
        </Link>
        <button
          id="login-lang-toggle"
          type="button"
          aria-label="Toggle language"
          onClick={() => setIsBn((prev) => !prev)}
          className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-surface-container-lowest border border-outline-variant font-label text-label-md text-primary shadow-sm hover:bg-secondary-container transition-colors duration-state-change"
        >
          <span className={isBn ? 'text-on-surface-variant' : 'font-bold text-primary'} id="login-lang-en">
            EN
          </span>
          <span className="text-on-surface-variant">|</span>
          <span className={isBn ? 'font-bold text-primary' : 'text-on-surface-variant'} id="login-lang-bn">
            বাংলা
          </span>
        </button>
      </header>

      {/* Main Auth Content */}
      <main className="flex-1 flex flex-col gap-xl">
        <div className="flex flex-col gap-xs">
          <h1 id="login-headline" className="font-headline text-headline-lg text-on-surface text-balance" data-design-text-token="headline-lg">
            {isBn ? 'আপনার ইকোসিস্টেমে সাইন ইন করুন' : 'Sign in to Your Ecosystem'}
          </h1>
          <p className="font-body text-body-md text-on-surface-variant" data-design-text-token="body-md">
            Select your role to access tailored field tools and direct market pricing.
          </p>
        </div>

        {/* Role Selector Cards (2x2 Grid) */}
        <section className="flex flex-col gap-sm">
          <span className="font-label text-label-md text-on-surface" data-design-text-token="label-md">
            Choose Your Role
          </span>
          <div className="grid grid-cols-2 gap-md" id="role-grid">
            {ROLE_OPTIONS.map((role) => {
              const active = selectedRole === role.key;
              return (
                <button
                  key={role.key}
                  type="button"
                  data-role={role.key}
                  onClick={() => setSelectedRole(role.key)}
                  className={
                    active
                      ? 'role-card text-left bg-secondary-container rounded-lg p-md border-2 border-primary shadow-sm flex flex-col gap-sm transition-colors duration-state-change'
                      : 'role-card text-left bg-surface-container-lowest rounded-lg p-md border border-outline-variant shadow-sm flex flex-col gap-sm transition-colors duration-state-change'
                  }
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={
                        active
                          ? 'material-symbols-outlined text-primary text-headline-md'
                          : 'material-symbols-outlined text-on-surface-variant text-headline-md'
                      }
                      aria-hidden="true"
                    >
                      {role.icon}
                    </span>
                    <span
                      className={
                        active
                          ? 'role-check material-symbols-outlined text-primary text-title-md'
                          : 'role-check material-symbols-outlined text-outline text-title-md'
                      }
                      aria-hidden="true"
                    >
                      {active ? 'check_circle' : 'radio_button_unchecked'}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span
                      className={
                        active
                          ? 'font-title text-title-md text-on-secondary-container'
                          : 'font-title text-title-md text-on-surface'
                      }
                      data-design-text-token="title-md"
                    >
                      {role.title}
                    </span>
                    <span
                      className={
                        active
                          ? 'font-body text-body-sm text-on-secondary-container'
                          : 'font-body text-body-sm text-on-surface-variant'
                      }
                      data-design-text-token="body-sm"
                    >
                      {role.subtitle}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Mobile Number + OTP Input Card */}
        <section className="bg-surface-container-lowest rounded-lg p-lg border border-outline-variant shadow-sm flex flex-col gap-md">
          <label
            data-component-id="input-field-text"
            data-component-type="input-field"
            data-component-variant="text"
            className="flex flex-col gap-xs w-full"
          >
            <span className="font-label text-label-md text-on-surface" data-design-text-token="label-md">
              Mobile Number (Bangladesh)
            </span>
            <div className="flex items-center gap-sm">
              <span
                className="px-md py-sm rounded-md bg-surface-container-low border border-outline-variant font-mono text-mono-sm text-on-surface tabular-nums"
                data-design-text-token="mono-sm"
              >
                +880
              </span>
              <input
                type="tel"
                inputMode="numeric"
                placeholder="1712-345678"
                className="flex-1 rounded-md border border-outline-variant bg-surface-container-lowest px-md py-sm font-body text-body-md text-on-surface tabular-nums placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
          </label>

          <div className="flex items-center justify-between">
            <span className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
              Verify via 6-digit SMS OTP
            </span>
            <button type="button" className="font-label text-label-md text-primary hover:underline" data-design-text-token="label-md">
              Use Email Instead
            </button>
          </div>
        </section>

        {/* Primary CTA + Quick Demo Link */}
        <div className="flex flex-col gap-md">
          <Link
            id="continue-dashboard-btn"
            to={continueRoute}
            data-component-id="button-primary"
            data-component-type="button"
            data-component-variant="primary"
            className="w-full inline-flex items-center justify-center gap-sm px-xl py-md rounded-md bg-accent text-on-accent font-label text-label-lg shadow-sm hover:opacity-90 active:scale-95 transition-opacity duration-state-change"
          >
            <span data-design-text-token="label-lg">Continue to Dashboard</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_forward
            </span>
          </Link>

          <Link to="/home" className="text-center font-label text-label-md text-primary hover:underline py-xs" data-design-text-token="label-md">
            Quick Demo Login (Skip OTP)
          </Link>
        </div>
      </main>

      <footer className="text-center">
        <span className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
          Secured by bKash &amp; Bangladesh Agri-ID
        </span>
      </footer>
    </div>
  );
}
