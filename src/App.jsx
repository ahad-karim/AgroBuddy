import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';

import HomePage from './pages/core/HomePage';
import LoginRoleSelectionPage from './pages/core/LoginRoleSelectionPage';
import FarmerDigitalPassbookPage from './pages/core/FarmerDigitalPassbookPage';
import NgoMicrofinancePortalPage from './pages/core/NgoMicrofinancePortalPage';
import DirectB2BMarketPage from './pages/core/DirectB2BMarketPage';
import B2BBulkCheckoutPage from './pages/core/B2BBulkCheckoutPage';
import AiCropScannerPage from './pages/core/AiCropScannerPage';
import GradingCollectionHubPage from './pages/core/GradingCollectionHubPage';

import EnPublicLandingPage from './pages/en/EnPublicLandingPage';
import EnRoleLoginPage from './pages/en/EnRoleLoginPage';
import EnFarmerDashboardPage from './pages/en/EnFarmerDashboardPage';
import EnNgoCreditPortalPage from './pages/en/EnNgoCreditPortalPage';
import EnB2BWholesaleHubPage from './pages/en/EnB2BWholesaleHubPage';
import EnAiCropScannerPage from './pages/en/EnAiCropScannerPage';
import EnHubOperatorPage from './pages/en/EnHubOperatorPage';

import BnHomePage from './pages/bn/BnHomePage';
import BnLoginPage from './pages/bn/BnLoginPage';
import BnFarmerDashboardPage from './pages/bn/BnFarmerDashboardPage';
import BnNgoPortalPage from './pages/bn/BnNgoPortalPage';
import BnBuyerMarketPage from './pages/bn/BnBuyerMarketPage';
import BnAiScannerPage from './pages/bn/BnAiScannerPage';
import BnHubOperatorPage from './pages/bn/BnHubOperatorPage';

import SitemapPage from './pages/SitemapPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        {/* Default route */}
        <Route path="/" element={<HomePage />} />

        {/* Core Ecosystem (8 Pages) */}
        <Route path="/home" element={<HomePage />} />
        <Route path="/login" element={<LoginRoleSelectionPage />} />
        <Route path="/farmer-passbook" element={<FarmerDigitalPassbookPage />} />
        <Route path="/ngo-portal" element={<NgoMicrofinancePortalPage />} />
        <Route path="/buyer-marketplace" element={<DirectB2BMarketPage />} />
        <Route path="/buyer-checkout" element={<B2BBulkCheckoutPage />} />
        <Route path="/ai-scanner" element={<AiCropScannerPage />} />
        <Route path="/grading-hub" element={<GradingCollectionHubPage />} />

        {/* English Role Flow (7 Pages) */}
        <Route path="/en-home" element={<EnPublicLandingPage />} />
        <Route path="/en-login" element={<EnRoleLoginPage />} />
        <Route path="/en-farmer" element={<EnFarmerDashboardPage />} />
        <Route path="/en-ngo" element={<EnNgoCreditPortalPage />} />
        <Route path="/en-buyer" element={<EnB2BWholesaleHubPage />} />
        <Route path="/en-ai-scanner" element={<EnAiCropScannerPage />} />
        <Route path="/en-hub" element={<EnHubOperatorPage />} />

        {/* Bangla Flow (7 Pages) */}
        <Route path="/bn-home" element={<BnHomePage />} />
        <Route path="/bn-login" element={<BnLoginPage />} />
        <Route path="/bn-farmer" element={<BnFarmerDashboardPage />} />
        <Route path="/bn-ngo" element={<BnNgoPortalPage />} />
        <Route path="/bn-buyer" element={<BnBuyerMarketPage />} />
        <Route path="/bn-ai-scanner" element={<BnAiScannerPage />} />
        <Route path="/bn-hub" element={<BnHubOperatorPage />} />

        {/* Optional directory of all 22 pages */}
        <Route path="/sitemap" element={<SitemapPage />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
