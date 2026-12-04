import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../../hooks/usePageMeta';

const MARKET_FILTERS = ['All Produce', 'Grade A Verified', 'Vegetables', 'Grains & Rice', 'Spices'];

const PRODUCTS = [
  {
    id: 'red-potatoes',
    name: 'Organic Red Potatoes',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCfqu0USdzCFtt0yeaOUTZ2TvuoAOpSV0iWuF9k1qLCRKM81pnEno5K2kvLKJZO3TSvFTK-1ANuB_h0GGt-AgT2KDQnhPaQngq4befWJMCbCMlK8npJJIvPCfC95EojDIRYVxatqbxVi2C6KH2MnUJLmqQ9-gsoH_BAPTTJUcpDS7gRTr0aj6ZRMSvC0S4XMmkN1qqXduEo0Yl0nPdRqWfYymN3dcry89WyqNxGB_7_v2Urn3-hlKuqngc1Q1_b',
    badge: 'Grade A • 98%',
    meta: 'Rangpur #04 • 2,400kg',
    price: '৳34 / kg • Min 50kg',
  },
  {
    id: 'roma-tomatoes',
    name: 'Hybrid Roma Tomatoes',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBaCcti5Sm_2UPtASEqwhLvAmkEWHAhWavMpOdEAsyQV-oJWhcMcEMWpAChzelmXrRx5Mq-M-x6Hr1B-DmFhyztCEVLCR32jJzhhnwDG7G71eHPdgtZAFjuDFeZf0K5AKAQ3m0MqFyr4Xpkt5pQKSBdTpxMa8Q-g_RoxcO8KKW3j6kfxTJssGvtZy0bJRLIDscYSuuSSsDcF_gIJfXNDTVpYHDJOUa0Z2zi_O0QE3ixGK47aMf6-Tk5y347Yc2KMA',
    badge: 'Grade A • Fresh',
    meta: 'Bogura #02 • 850kg',
    price: '৳48 / kg • Min 30kg',
  },
  {
    id: 'miniket-rice',
    name: 'Miniket Parboiled Rice',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrC6EBW8342po4Z7ty7fBwlCPv8p-ke_xohuP6NnDGnMBehcgHVLGD8VzQAXs_RxGTv1FOEN8Wq5hkyArGKsyK45hRe_GWoEiIqdLB8gnKW1ONbZRgP90Fvg5sj6rDlZ_GOJXNsENywQDKFSE1JAIl1A52M2EvwAQKYRc_b93ghxAonkXU0k9ZccVpZPAZAniLWj707R2-u9IUkccUudztAzFsplPZp4-ggn2ALkMpfMXmo8zOkYFceEJ7yjAfA',
    badge: 'Grade A Verified',
    meta: 'Dinajpur #01 • 4,000kg',
    price: '৳64 / kg • Min 100kg',
  },
  {
    id: 'red-onions',
    name: 'Deshi Red Onions',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCFMXV0xHTjo0bXvG-p73Sq-lWCL5i4z6NA42PI1o3zodm6UwAOkfBOCYxINSbic913SjQJlS0BzEMwIxoYuj6o7XnmgUfYVYeyziZrv4D2X9PFge-N31RD4XAooZkzMGpY6vHUh99k8QgU9UZrRc3YvrutJIbxfBucUGXdP6YnTRddB2syzv7IQ3sITSejOpgaw_oAb0U4Oo0hKQmsF7KTNJqo1wOeJX8YZaa_JrbSHY6Kx3hFLcsRnjiMJA',
    badge: 'Grade A Verified',
    meta: 'Pabna #03 • 1,600kg',
    price: '৳58 / kg • Min 40kg',
  },
];

export default function DirectB2BMarketPage() {
  usePageMeta({ title: 'KrishiLink AI — Direct B2B Market', lang: 'en', isBangla: false });

  const [activeFilter, setActiveFilter] = useState(0);
  const [cartCount, setCartCount] = useState(2);
  const [addedProducts, setAddedProducts] = useState({});

  const handleAddOrder = (productId) => {
    setCartCount((prev) => prev + 1);
    setAddedProducts((prev) => ({ ...prev, [productId]: true }));
  };

  return (
    <div
      className="min-h-[884px] max-w-[390px] mx-auto bg-surface flex flex-col relative"
      data-stitch-vh="min-h-[884px]===min-h-screen"
    >
      {/* Top Header & Search */}
      <header className="px-lg pt-xl pb-md flex flex-col gap-md">
        <div className="flex items-center justify-between gap-md">
          <div className="flex flex-col">
            <h1 className="font-headline text-title-lg text-on-surface" data-design-text-token="title-lg">
              Direct B2B Market
            </h1>
            <div className="flex items-center gap-xs">
              <span className="material-symbols-outlined text-primary text-label-md" aria-hidden="true">
                location_on
              </span>
              <span className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
                Deliver to: Uttara, Dhaka
              </span>
            </div>
          </div>
          <Link
            to="/buyer-checkout"
            data-component-id="button-icon"
            data-component-type="button"
            data-component-variant="icon"
            aria-label={`Shopping cart with ${cartCount} items`}
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant shadow-sm hover:bg-secondary-container transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              shopping_cart
            </span>
            <span
              id="cart-count"
              data-component-id="badge-numeric"
              data-component-type="badge"
              data-component-variant="numeric"
              aria-hidden="true"
              className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-[20px] h-5 px-xs rounded-full bg-accent text-on-accent font-label text-label-sm tabular-nums shadow-sm"
            >
              <span data-design-text-token="label-sm">{cartCount}</span>
            </span>
          </Link>
        </div>

        {/* Search Bar */}
        <label
          data-component-id="input-field-icon"
          data-component-type="input-field"
          data-component-variant="with-icon"
          className="flex flex-col w-full text-on-surface"
        >
          <div className="relative flex items-center">
            <span className="material-symbols-outlined absolute left-md text-on-surface-variant text-title-lg" aria-hidden="true">
              search
            </span>
            <input
              type="search"
              aria-label="Search graded crops, hubs, or batches"
              placeholder="Search graded crops, hubs, or batches..."
              className="w-full rounded-full border border-outline-variant bg-surface-container-lowest pl-3xl pr-md py-sm font-body text-body-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div>
        </label>

        {/* Category & Grade Filter Chips */}
        <div className="flex items-center gap-xs overflow-x-auto pb-xs" id="market-filters">
          {MARKET_FILTERS.map((label, idx) => (
            <button
              key={label}
              type="button"
              onClick={() => setActiveFilter(idx)}
              className={
                activeFilter === idx
                  ? 'filter-chip shrink-0 px-md py-xs rounded-full bg-primary text-on-primary font-label text-label-sm'
                  : 'filter-chip shrink-0 px-md py-xs rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant font-label text-label-sm'
              }
            >
              <span data-design-text-token="label-sm">{label}</span>
            </button>
          ))}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-lg pb-nav-clearance flex flex-col gap-lg">
        {/* Zero-Middleman Promo Banner */}
        <section className="rounded-2xl p-lg bg-gradient-to-r from-primary to-secondary text-on-primary shadow-sm flex items-center justify-between gap-md">
          <div className="flex flex-col gap-xs">
            <span className="font-title text-title-md text-on-primary" data-design-text-token="title-md">
              Direct Hub-to-Store Cold Chain
            </span>
            <p className="font-body text-body-sm text-primary-container text-pretty" data-design-text-token="body-sm">
              Save up to 22% vs traditional wholesale. 100% AI quality certified.
            </p>
          </div>
          <span className="material-symbols-outlined text-display-lg-mobile text-accent shrink-0" aria-hidden="true">
            ac_unit
          </span>
        </section>

        {/* Wholesale Produce Grid (2-Column Cards) */}
        <section className="grid grid-cols-2 gap-md items-stretch">
          {PRODUCTS.map((product) => (
            <article
              key={product.id}
              data-component-id="card-action"
              data-component-type="card"
              data-component-variant="action"
              className="h-full bg-surface-container-lowest rounded-lg border border-outline-variant shadow-sm overflow-hidden flex flex-col justify-between"
            >
              <div className="relative">
                <img src={product.image} alt={product.name} className="w-full h-28 object-cover" />
                <span
                  className="absolute top-sm left-sm inline-flex items-center px-sm py-xs rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm"
                  data-design-text-token="label-sm"
                >
                  {product.badge}
                </span>
              </div>
              <div className="p-md flex flex-col flex-1 justify-between gap-sm">
                <div className="flex flex-col gap-xs">
                  <h2 className="font-title text-title-md text-on-surface leading-tight" data-design-text-token="title-md">
                    {product.name}
                  </h2>
                  <p className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
                    {product.meta}
                  </p>
                  <p className="font-label text-label-md text-primary tabular-nums" data-design-text-token="label-md">
                    {product.price}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleAddOrder(product.id)}
                  className="add-order-btn w-full py-sm px-sm rounded-md bg-accent text-on-accent font-label text-label-sm hover:opacity-90 active:scale-95 transition-opacity duration-state-change"
                >
                  <span data-design-text-token="label-sm">
                    {addedProducts[product.id] ? 'Added to Cart' : '+ Add Bulk Order'}
                  </span>
                </button>
              </div>
            </article>
          ))}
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
                Buyer
              </span>
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
