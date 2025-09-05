import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
// Add your imports here
import HomepageToolDiscoveryHub from "pages/homepage-tool-discovery-hub";
import ToolCategoryListing from "pages/tool-category-listing";
import IndividualToolInterface from "pages/individual-tool-interface";
import AuthenticationScreens from "pages/authentication-screens";
import UserDashboard from "pages/user-dashboard";
import SearchResults from "pages/search-results";
import NotFound from "pages/NotFound";

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your routes here */}
        <Route path="/" element={<HomepageToolDiscoveryHub />} />
        <Route path="/homepage-tool-discovery-hub" element={<HomepageToolDiscoveryHub />} />
        <Route path="/tool-category-listing" element={<ToolCategoryListing />} />
        <Route path="/individual-tool-interface" element={<IndividualToolInterface />} />
        <Route path="/authentication-screens" element={<AuthenticationScreens />} />
        <Route path="/user-dashboard" element={<UserDashboard />} />
        <Route path="/search-results" element={<SearchResults />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;