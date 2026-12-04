import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../../hooks/usePageMeta';

const BN_CATEGORIES = ['সব ফসল', 'গ্রেড এ এক্সপোর্ট', 'শাকসবজি', 'চাল ও ডাল'];

const BN_PRODUCTS = [
  {
    id: 'bn-potato',
    name: 'অর্গানিক লাল আলু',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCfqu0USdzCFtt0yeaOUTZ2TvuoAOpSV0iWuF9k1qLCRKM81pnEno5K2kvLKJZO3TSvFTK-1ANuB_h0GGt-AgT2KDQnhPaQngq4befWJMCbCMlK8npJJIvPCfC95EojDIRYVxatqbxVi2C6KH2MnUJLmqQ9-gsoH_BAPTTJUcpDS7gRTr0aj6ZRMSvC0S4XMmkN1qqXduEo0Yl0nPdRqWfYymN3dcry89WyqNxGB_7_v2Urn3-hlKuqngc1Q1_b',
    badge: 'গ্রেড এ • ৯৮%',
    meta: 'রংপুর হাব #০৪ • ২,৪০০ কেজি',
    price: '৳৩৪ / কেজি (সর্বনিম্ন ৫০ কেজি)',
  },
  {
    id: 'bn-tomato',
    name: 'হাইব্রিড রোমা টমেটো',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBaCcti5Sm_2UPtASEqwhLvAmkEWHAhWavMpOdEAsyQV-oJWhcMcEMWpAChzelmXrRx5Mq-M-x6Hr1B-DmFhyztCEVLCR32jJzhhnwDG7G71eHPdgtZAFjuDFeZf0K5AKAQ3m0MqFyr4Xpkt5pQKSBdTpxMa8Q-g_RoxcO8KKW3j6kfxTJssGvtZy0bJRLIDscYSuuSSsDcF_gIJfXNDTVpYHDJOUa0Z2zi_O0QE3ixGK47aMf6-Tk5y347Yc2KMA',
    badge: 'গ্রেড এ • তাজা',
    meta: 'বগুড়া হাব #০২ • ৮৫০ কেজি',
    price: '৳৪৮ / কেজি (সর্বনিম্ন ৩০ কেজি)',
  },
];

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
function toBnNumber(num) {
  return String(num)
    .split('')
    .map((ch) => BN_DIGITS[Number(ch)] ?? ch)
    .join('');
}

export default function BnBuyerMarketPage() {
  usePageMeta({ title: 'কৃষিলিংক এআই — পাইকারি কৃষি বাজার', lang: 'bn', isBangla: true });

  const [activeCategory, setActiveCategory] = useState(0);
  const [cartCount, setCartCount] = useState(2);
  const [added, setAdded] = useState({});

  const handleAdd = (id) => {
    setCartCount((c) => c + 1);
    setAdded((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div
      className="min-h-[884px] max-w-[390px] mx-auto bg-surface flex flex-col relative"
      data-stitch-vh="min-h-[884px]===min-h-screen"
    >
      {/* Top Bar */}
      <header className="px-lg pt-xl pb-md flex flex-col gap-md">
        <div className="flex items-center justify-between gap-sm">
          <div className="flex flex-col">
            <h1 className="font-headline text-title-lg text-on-surface" data-design-text-token="title-lg">
              পাইকারি কৃষি বাজার
            </h1>
            <span className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
              ক্রেতা: স্বপ্ন সুপারস্টোর • উত্তরা
            </span>
          </div>
          <button
            type="button"
            aria-label="কার্টে ২টি পণ্য"
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface shadow-sm"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              shopping_cart
            </span>
            <span
              className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-[20px] h-5 px-xs rounded-full bg-accent text-on-accent font-label text-label-sm"
              data-design-text-token="label-sm"
            >
              {toBnNumber(cartCount)}
            </span>
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative flex items-center text-on-surface">
          <span className="material-symbols-outlined absolute left-md text-on-surface-variant text-title-lg" aria-hidden="true">
            search
          </span>
          <input
            type="search"
            aria-label="এআই গ্রেডেড ফসল বা হাব খুঁজুন"
            placeholder="এআই গ্রেডেড ফসল বা হাব খুঁজুন..."
            className="w-full rounded-full border border-outline-variant bg-surface-container-lowest pl-3xl pr-md py-sm font-body text-body-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary"
          />
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-xs overflow-x-auto pb-xs">
          {BN_CATEGORIES.map((label, idx) => (
            <button
              key={label}
              type="button"
              onClick={() => setActiveCategory(idx)}
              className={
                activeCategory === idx
                  ? 'shrink-0 px-md py-xs rounded-full bg-primary text-on-primary font-label text-label-sm'
                  : 'shrink-0 px-md py-xs rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant font-label text-label-sm'
              }
              data-design-text-token="label-sm"
            >
              {label}
            </button>
          ))}
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 px-lg pb-nav-clearance flex flex-col gap-lg">
        {/* Active Order Tracker Banner */}
        <section className="bg-surface-container-lowest rounded-lg p-md border-2 border-primary shadow-sm flex items-center justify-between gap-sm">
          <div className="flex flex-col gap-xs">
            <span className="font-label text-label-md text-primary" data-design-text-token="label-md">
              লাইভ ডেলিভারি #৯০৪
            </span>
            <span className="font-body text-body-sm text-on-surface" data-design-text-token="body-sm">
              ৫০০ কেজি গ্রেড এ টমেটো
            </span>
            <span className="font-label text-label-sm text-on-secondary-container" data-design-text-token="label-sm">
              কোল্ড ট্রাক পথে আছে (বিকাল ৪:৩০)
            </span>
          </div>
          <span className="material-symbols-outlined text-headline-md text-accent shrink-0" aria-hidden="true">
            local_shipping
          </span>
        </section>

        {/* Direct Hub Produce Grid */}
        <section className="grid grid-cols-2 gap-md items-stretch">
          {BN_PRODUCTS.map((item) => (
            <article
              key={item.id}
              className="h-full bg-surface-container-lowest rounded-lg border border-outline-variant shadow-sm overflow-hidden flex flex-col justify-between"
            >
              <div className="relative">
                <img src={item.image} alt={item.name} className="w-full h-28 object-cover" />
                <span
                  className="absolute top-sm left-sm px-sm py-xs rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm"
                  data-design-text-token="label-sm"
                >
                  {item.badge}
                </span>
              </div>
              <div className="p-md flex flex-col flex-1 justify-between gap-sm">
                <div className="flex flex-col gap-xs">
                  <h2 className="font-title text-title-md text-on-surface leading-tight" data-design-text-token="title-md">
                    {item.name}
                  </h2>
                  <p className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
                    {item.meta}
                  </p>
                  <p className="font-label text-label-md text-primary" data-design-text-token="label-md">
                    {item.price}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleAdd(item.id)}
                  className="w-full py-sm px-sm rounded-md bg-accent text-on-accent font-label text-label-sm"
                  data-design-text-token="label-sm"
                >
                  {added[item.id] ? 'কার্টে যুক্ত হয়েছে' : '+ পাইকারি অর্ডার'}
                </button>
              </div>
            </article>
          ))}
        </section>
      </main>

      {/* Floating Bottom Nav (Buyer Role Bangla) */}
      <nav
        aria-label="ক্রেতা মেনু"
        className="fixed bottom-lg left-lg right-lg z-50 mx-auto max-w-[358px] rounded-full bg-surface-container-lowest/90 backdrop-blur-md border border-outline-variant shadow-lg px-sm py-xs"
      >
        <ul className="grid grid-cols-5 items-center">
          <li>
            <Link
              to="/bn-buyer"
              aria-current="page"
              className="flex flex-col items-center justify-center gap-0.5 py-xs rounded-full bg-primary-container text-primary"
            >
              <span
                className="material-symbols-outlined text-title-lg"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                storefront
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                বাজার
              </span>
            </Link>
          </li>
          <li>
            <Link to="/bn-hub" className="flex flex-col items-center justify-center gap-0.5 py-xs rounded-full text-on-surface-variant">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                local_shipping
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                অর্ডার
              </span>
            </Link>
          </li>
          <li>
            <Link to="/bn-hub" className="flex flex-col items-center justify-center gap-0.5 py-xs rounded-full text-on-surface-variant">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                warehouse
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                হাব
              </span>
            </Link>
          </li>
          <li>
            <Link to="/bn-ngo" className="flex flex-col items-center justify-center gap-0.5 py-xs rounded-full text-on-surface-variant">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                receipt_long
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                চালান
              </span>
            </Link>
          </li>
          <li>
            <Link to="/bn-login" className="flex flex-col items-center justify-center gap-0.5 py-xs rounded-full text-on-surface-variant">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                person
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                অ্যাকাউন্ট
              </span>
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
