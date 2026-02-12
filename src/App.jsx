import { lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CustomCursor from './components/CustomCursor';

// Lazy load non-critical sections below the fold
const Services = lazy(() => import('./components/Services'));
const Portfolio = lazy(() => import('./components/Portfolio'));
const Booking = lazy(() => import('./components/Booking'));
const Footer = lazy(() => import('./components/Footer'));

function App() {
    return (
        <div className="bg-[#050510] text-white selection:bg-indigo-500 selection:text-white overflow-x-hidden min-h-screen">
            <CustomCursor />
            <Navbar />
            <main>
                <Hero />
                <Suspense fallback={<div className="h-96 flex items-center justify-center"><div className="w-10 h-10 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin" /></div>}>
                    <Services />
                    <Portfolio />
                    <Booking />
                </Suspense>
            </main>
            <Suspense fallback={null}>
                <Footer />
            </Suspense>
        </div>
    );
}

export default App;
