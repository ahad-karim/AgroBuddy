import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../../hooks/usePageMeta';

const EN_CATEGORIES = ['All Crops', 'Grade A Export', 'Vegetables', 'Rice & Grains'];

const EN_PRODUCTS = [
  {
    id: 'en-potatoes',
    name: 'Organic Red Potatoes',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCfqu0USdzCFtt0yeaOUTZ2TvuoAOpSV0iWuF9k1qLCRKM81pnEno5K2kvLKJZO3TSvFTK-1ANuB_h0GGt-AgT2KDQnhPaQngq4befWJMCbCMlK8npJJIvPCfC95EojDIRYVxatqbxVi2C6KH2MnUJLmqQ9-gsoH_BAPTTJUcpDS7gRTr0aj6ZRMSvC0S4XMmkN1qqXduEo0Yl0nPdRqWfYymN3dcry89WyqNxGB_7_v2Urn3-hlKuqngc1Q1_b',
    badge: 'Grade A • 98%',
    meta: 'Rangpur #04 • 2,400 kg',
    price: '৳34 / kg (Min 50 kg)',
  },
  {
    id: 'en-tomatoes',
    name: 'Hybrid Roma Tomatoes',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBaCcti5Sm_2UPtASEqwhLvAmkEWHAhWavMpOdEAsyQV-oJWhcMcEMWpAChzelmXrRx5Mq-M-x6Hr1B-DmFhyztCEVLCR32jJzhhnwDG7G71eHPdgtZAFjuDFeZf0K5AKAQ3m0MqFyr4Xpkt5pQKSBdTpxMa8Q-g_RoxcO8KKW3j6kfxTJssGvtZy0bJRLIDscYSuuSSsDcF_gIJfXNDTVpYHDJOUa0Z2zi_O0QE3ixGK47aMf6-Tk5y347Yc2KMA',
    badge: 'Grade A • Fresh',
    meta: 'Bogura #02 • 850 kg',
    price: '৳48 / kg (Min 30 kg)',
  },
];

export default function EnB2BWholesaleHubPage() {
  usePageMeta({ title: 'KrishiLink AI — B2B Wholesale Hub', lang: 'en', isBangla: false });

  const [activeCategory, setActiveCategory] = useState(0);
  const [cartCount, setCartCount] = useState(2);
  const [added, setAdded] = useState({});

  const handleBulkOrder = (id) => {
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
              B2B Wholesale Hub
            </h1>
            <span className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
              Buyer: Swapno Superstore • Uttara
            </span>
          </div>
          <Link
            to="/buyer-checkout"
            aria-label={`Cart with ${cartCount} items`}
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface shadow-sm"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              shopping_cart
            </span>
            <span
              className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-[20px] h-5 px-xs rounded-full bg-accent text-on-accent font-label text-label-sm tabular-nums"
              data-design-text-token="label-sm"
            >
              {cartCount}
            </span>
          </Link>
        </div>

        {/* Search Bar */}
        <div className="relative flex items-center text-on-surface">
          <span className="material-symbols-outlined absolute left-md text-on-surface-variant text-title-lg" aria-hidden="true">
            search
          </span>
          <input
            type="search"
            aria-label="Search AI-graded crops or collection hubs"
            placeholder="Search AI-graded crops or hubs..."
            className="w-full rounded-full border border-outline-variant bg-surface-container-lowest pl-3xl pr-md py-sm font-body text-body-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary"
          />
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-xs overflow-x-auto pb-xs">
          {EN_CATEGORIES.map((cat, idx) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(idx)}
              className={
                activeCategory === idx
                  ? 'shrink-0 px-md py-xs rounded-full bg-primary text-on-primary font-label text-label-sm'
                  : 'shrink-0 px-md py-xs rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant font-label text-label-sm'
              }
              data-design-text-token="label-sm"
            >
              {cat}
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
              Live Shipment #ORD-904
            </span>
            <span className="font-body text-body-sm text-on-surface" data-design-text-token="body-sm">
              500 kg Grade A Tomatoes
            </span>
            <span className="font-label text-label-sm text-on-secondary-container" data-design-text-token="label-sm">
              Cold Truck In Transit (Arriving 4:30 PM)
            </span>
          </div>
          <span className="material-symbols-outlined text-headline-md text-accent shrink-0" aria-hidden="true">
            local_shipping
          </span>
        </section>

        {/* Direct Hub Produce Grid */}
        <section className="grid grid-cols-2 gap-md items-stretch">
          {EN_PRODUCTS.map((item) => (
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
                  <p className="font-label text-label-md text-primary tabular-nums" data-design-text-token="label-md">
                    {item.price}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleBulkOrder(item.id)}
                  className="w-full py-sm px-sm rounded-md bg-accent text-on-accent font-label text-label-sm"
                  data-design-text-token="label-sm"
                >
                  {added[item.id] ? 'Added to Cart' : '+ Bulk Order'}
                </button>
              </div>
            </article>
          ))}
        </section>
      </main>

      {/* Floating Bottom Nav (Buyer Role) */}
      <nav
        aria-label="Buyer"
        className="fixed bottom-lg left-lg right-lg z-50 mx-auto max-w-[358px] rounded-full bg-surface-container-lowest/90 backdrop-blur-md border border-outline-variant shadow-lg px-sm py-xs"
      >
        <ul className="grid grid-cols-5 items-center">
          <li>
            <Link
              to="/en-buyer"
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
                Market
              </span>
            </Link>
          </li>
          <li>
            <Link to="/buyer-checkout" className="flex flex-col items-center justify-center gap-0.5 py-xs rounded-full text-on-surface-variant">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                local_shipping
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                Orders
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
            <Link to="/buyer-checkout" className="flex flex-col items-center justify-center gap-0.5 py-xs rounded-full text-on-surface-variant">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                receipt_long
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                Invoices
              </span>
            </Link>
          </li>
          <li>
            <Link to="/en-login" className="flex flex-col items-center justify-center gap-0.5 py-xs rounded-full text-on-surface-variant">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                person
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                Account
              </span>
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
