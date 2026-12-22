import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MainLayout } from './layouts/MainLayout';
import { PageLoader } from './components/PageLoader';
import { HomePage } from './pages/HomePage';

const ServicesPage = lazy(() =>
  import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage }))
);
const SocialMediaServicePage = lazy(() =>
  import('./pages/SocialMediaServicePage').then((m) => ({ default: m.SocialMediaServicePage }))
);
const VideoProductionServicePage = lazy(() =>
  import('./pages/VideoProductionServicePage').then((m) => ({
    default: m.VideoProductionServicePage,
  }))
);
const WorkPage = lazy(() => import('./pages/WorkPage').then((m) => ({ default: m.WorkPage })));
const CaseStudyPage = lazy(() =>
  import('./pages/CaseStudyPage').then((m) => ({ default: m.CaseStudyPage }))
);
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const PrivacyPolicyPage = lazy(() =>
  import('./pages/PrivacyPolicyPage').then((m) => ({ default: m.PrivacyPolicyPage }))
);
const TermsPage = lazy(() => import('./pages/TermsPage').then((m) => ({ default: m.TermsPage })));
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

function withSuspense(node) {
  return <Suspense fallback={<PageLoader />}>{node}</Suspense>;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={withSuspense(<ServicesPage />)} />
          <Route
            path="/services/social-media-management"
            element={withSuspense(<SocialMediaServicePage />)}
          />
          <Route
            path="/services/video-production"
            element={withSuspense(<VideoProductionServicePage />)}
          />
          <Route path="/work" element={withSuspense(<WorkPage />)} />
          <Route path="/work/:slug" element={withSuspense(<CaseStudyPage />)} />
          <Route path="/about" element={withSuspense(<AboutPage />)} />
          <Route path="/contact" element={withSuspense(<ContactPage />)} />
          <Route path="/privacy-policy" element={withSuspense(<PrivacyPolicyPage />)} />
          <Route path="/terms" element={withSuspense(<TermsPage />)} />
          <Route path="*" element={withSuspense(<NotFoundPage />)} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
