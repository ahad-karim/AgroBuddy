import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../../hooks/usePageMeta';

const EN_ROLES = [
  { key: 'farmer', icon: 'agriculture', title: 'Farmer', route: '/en-farmer' },
  { key: 'ngo', icon: 'account_balance', title: 'NGO Officer', route: '/en-ngo' },
  { key: 'hub', icon: 'warehouse', title: 'Hub Operator', route: '/en-hub' },
  { key: 'buyer', icon: 'storefront', title: 'B2B Buyer', route: '/en-buyer' },
];

export default function EnRoleLoginPage() {
  usePageMeta({ title: 'KrishiLink AI — Login', lang: 'en', isBangla: false });

  const [selectedRole, setSelectedRole] = useState('farmer');
  const activeRole = EN_ROLES.find((r) => r.key === selectedRole) || EN_ROLES[0];

  return (
    <div
      className="min-h-[884px] max-w-[390px] mx-auto bg-surface flex flex-col justify-between px-lg py-xl gap-lg"
      data-stitch-vh="min-h-[884px]===min-h-screen"
    >
      {/* Header */}
      <header className="flex items-center justify-between gap-sm">
        <div className="flex items-center gap-sm">
          <Link
            to="/en-home"
            aria-label="Back to Home"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_back
            </span>
          </Link>
          <span className="font-headline text-title-lg text-primary" data-design-text-token="title-lg">
            KrishiLink AI
          </span>
        </div>
        <Link
          to="/bn-login"
          className="inline-flex items-center px-md py-xs rounded-full bg-surface-container-lowest border border-outline-variant font-label text-label-sm text-primary shadow-sm"
        >
          <span data-design-text-token="label-sm">বাংলা</span>
        </Link>
      </header>

      {/* Main */}
      <main className="flex-1 flex flex-col gap-lg">
        <div className="flex flex-col gap-xs">
          <h1 className="font-headline text-headline-lg text-on-surface" data-design-text-token="headline-lg">
            Welcome Back
          </h1>
          <p className="font-body text-body-md text-on-surface-variant" data-design-text-token="body-md">
            Select your account role to access your dedicated workspace
          </p>
        </div>

        {/* 2x2 Role Selector Grid */}
        <section className="grid grid-cols-2 gap-md" id="en-role-grid">
          {EN_ROLES.map((role) => {
            const active = selectedRole === role.key;
            return (
              <button
                key={role.key}
                type="button"
                data-route={role.route}
                onClick={() => setSelectedRole(role.key)}
                className={
                  active
                    ? 'en-role-card text-left bg-secondary-container rounded-lg p-md border-2 border-primary shadow-sm flex flex-col gap-sm'
                    : 'en-role-card text-left bg-surface-container-lowest rounded-lg p-md border border-outline-variant shadow-sm flex flex-col gap-sm'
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
                        ? 'en-chk material-symbols-outlined text-primary text-title-md'
                        : 'en-chk material-symbols-outlined text-outline text-title-md'
                    }
                    aria-hidden="true"
                  >
                    {active ? 'check_circle' : 'radio_button_unchecked'}
                  </span>
                </div>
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
              </button>
            );
          })}
        </section>

        {/* Form Inputs */}
        <section className="bg-surface-container-lowest rounded-lg p-lg border border-outline-variant shadow-sm flex flex-col gap-md">
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md text-on-surface" data-design-text-token="label-md">
              Mobile Number (+880)
            </span>
            <input
              type="tel"
              inputMode="numeric"
              placeholder="+880 1712-345678"
              className="w-full rounded-md border border-outline-variant bg-surface-container-lowest px-md py-sm font-body text-body-md text-on-surface tabular-nums focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </label>
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md text-on-surface" data-design-text-token="label-md">
              Password or 4-Digit PIN
            </span>
            <input
              type="password"
              placeholder="••••"
              className="w-full rounded-md border border-outline-variant bg-surface-container-lowest px-md py-sm font-body text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </label>
        </section>

        {/* Action Buttons */}
        <div className="flex flex-col gap-sm">
          <Link
            id="en-signin-btn"
            to={activeRole.route}
            className="w-full inline-flex items-center justify-center px-xl py-md rounded-md bg-accent text-on-accent font-label text-label-lg shadow-sm hover:opacity-90"
          >
            <span data-design-text-token="label-lg">Sign In to Workspace</span>
          </Link>
          <Link
            to="/en-farmer"
            className="text-center font-label text-label-md text-primary py-xs hover:underline"
            data-design-text-token="label-md"
          >
            Quick Demo Access
          </Link>
        </div>
      </main>
    </div>
  );
}
