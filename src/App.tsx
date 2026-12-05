import React, { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { HelmetProvider } from 'react-helmet-async';
import 'react-toastify/dist/ReactToastify.css';
import { ThemeProvider } from './contexts/ThemeContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import PageTransition from './components/effects/PageTransition';
import styles from './App.module.css';

// Lazy load pages for code splitting
const Home = lazy(() => import('./pages/Home'));
const Work = lazy(() => import('./pages/Work'));

const BackToTop = lazy(() => import('./components/common/BackToTop'));
const ToastContainer = lazy(() => import('react-toastify').then(module => ({ default: module.ToastContainer })));

// Loading fallback component
const PageLoader = () => (
  <div className={styles.pageLoader}>
    <div className={styles.spinner}></div>
  </div>
);

function AnimatedRoutes() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={
          <Suspense fallback={<PageLoader />}>
            <PageTransition><Home /></PageTransition>
          </Suspense>
        } />
        <Route path="/work" element={
          <Suspense fallback={<PageLoader />}>
            <PageTransition><Work /></PageTransition>
          </Suspense>
        } />
        <Route path="/about" element={<Navigate to="/#experience" replace />} />
        <Route path="/portfolio" element={<Navigate to="/work" replace />} />
        <Route path="/contact" element={<Navigate to="/#contact" replace />} />
        {/* Catch-all route - redirect any unmatched paths to home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

function ScrollToHash() {
  const { hash, pathname } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    const id = decodeURIComponent(hash.slice(1));
    let tries = 0;
    const timer = window.setInterval(() => {
      const target = document.getElementById(id);
      tries += 1;
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        window.clearInterval(timer);
      } else if (tries > 30) {
        window.clearInterval(timer);
      }
    }, 50);
    return () => window.clearInterval(timer);
  }, [hash, pathname]);

  return null;
}

function App() {
  return (
    <HelmetProvider>
      <ThemeProvider>
        <Router>
          <ScrollToHash />
          <div className={styles.app}>
            <Suspense fallback={null}>
              <BackToTop />
            </Suspense>
            <Navbar />
            <main className={styles.main}>
              <AnimatedRoutes />
            </main>
            <Footer />
            <Suspense fallback={null}>
              <ToastContainer
                position="bottom-right"
                autoClose={5000}
                hideProgressBar={false}
                closeOnClick
                pauseOnHover
                draggable
                theme="colored"
              />
            </Suspense>
          </div>
        </Router>
      </ThemeProvider>
    </HelmetProvider>
  );
}

export default App;
