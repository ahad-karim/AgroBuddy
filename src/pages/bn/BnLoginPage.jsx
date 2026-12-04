import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../../hooks/usePageMeta';

const BN_ROLES = [
  { key: 'farmer', icon: 'agriculture', title: 'কৃষক', route: '/bn-farmer' },
  { key: 'ngo', icon: 'account_balance', title: 'এনজিও কর্মকর্তা', route: '/bn-ngo' },
  { key: 'hub', icon: 'warehouse', title: 'হাব অপারেটর', route: '/bn-hub' },
  { key: 'buyer', icon: 'storefront', title: 'পাইকারি ক্রেতা', route: '/bn-buyer' },
];

export default function BnLoginPage() {
  usePageMeta({ title: 'কৃষিলিংক এআই — লগইন', lang: 'bn', isBangla: true });

  const [selectedRole, setSelectedRole] = useState('farmer');
  const activeRole = BN_ROLES.find((r) => r.key === selectedRole) || BN_ROLES[0];

  return (
    <div
      className="min-h-[884px] max-w-[390px] mx-auto bg-surface flex flex-col justify-between px-lg py-xl gap-lg"
      data-stitch-vh="min-h-[884px]===min-h-screen"
    >
      {/* Header */}
      <header className="flex items-center justify-between gap-sm">
        <div className="flex items-center gap-sm">
          <Link
            to="/bn-home"
            aria-label="হোমে ফিরুন"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_back
            </span>
          </Link>
          <span className="font-headline text-title-lg text-primary" data-design-text-token="title-lg">
            কৃষিলিংক এআই
          </span>
        </div>
        <Link
          to="/en-login"
          className="inline-flex items-center px-md py-xs rounded-full bg-surface-container-lowest border border-outline-variant font-label text-label-sm text-primary shadow-sm"
        >
          <span data-design-text-token="label-sm">English</span>
        </Link>
      </header>

      {/* Main */}
      <main className="flex-1 flex flex-col gap-lg">
        <div className="flex flex-col gap-xs">
          <h1 className="font-headline text-headline-lg text-on-surface" data-design-text-token="headline-lg">
            স্বাগতম
          </h1>
          <p className="font-body text-body-md text-on-surface-variant" data-design-text-token="body-md">
            আপনার নির্ধারিত ড্যাশবোর্ডে প্রবেশ করতে অ্যাকাউন্টের ধরন বেছে নিন
          </p>
        </div>

        {/* 2x2 Role Selector Grid */}
        <section className="grid grid-cols-2 gap-md" id="bn-role-grid">
          {BN_ROLES.map((role) => {
            const active = selectedRole === role.key;
            return (
              <button
                key={role.key}
                type="button"
                data-route={role.route}
                onClick={() => setSelectedRole(role.key)}
                className={
                  active
                    ? 'bn-role-card text-left bg-secondary-container rounded-lg p-md border-2 border-primary shadow-sm flex flex-col gap-sm'
                    : 'bn-role-card text-left bg-surface-container-lowest rounded-lg p-md border border-outline-variant shadow-sm flex flex-col gap-sm'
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
                        ? 'bn-chk material-symbols-outlined text-primary text-title-md'
                        : 'bn-chk material-symbols-outlined text-outline text-title-md'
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
              মোবাইল নম্বর (+৮৮০)
            </span>
            <input
              type="tel"
              inputMode="numeric"
              placeholder="+৮৮০ ১৭১২-৩৪৫৬৭৮"
              className="w-full rounded-md border border-outline-variant bg-surface-container-lowest px-md py-sm font-body text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </label>
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md text-on-surface" data-design-text-token="label-md">
              পাসওয়ার্ড বা ৪-সংখ্যার পিন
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
            id="bn-signin-btn"
            to={activeRole.route}
            className="w-full inline-flex items-center justify-center px-xl py-md rounded-md bg-accent text-on-accent font-label text-label-lg shadow-sm hover:opacity-90"
          >
            <span data-design-text-token="label-lg">প্রবেশ করুন</span>
          </Link>
          <Link
            to="/bn-farmer"
            className="text-center font-label text-label-md text-primary py-xs hover:underline"
            data-design-text-token="label-md"
          >
            ডেমো অ্যাকাউন্ট দেখুন
          </Link>
        </div>
      </main>
    </div>
  );
}
