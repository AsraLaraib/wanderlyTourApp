// App — the root component.
// Wraps everything in BrowserRouter (for routing) and BookingProvider
// (so any component can open the booking modal). The booking modal lives
// here so it is available on every page.
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { BookingProvider } from './components/BookingContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Destinations from './pages/Destinations';
import Tours from './pages/Tours';
import About from './pages/About';
import Contact from './pages/Contact';

function App() {
  return (
    <BrowserRouter>
      <BookingProvider>
        {/* ScrollToTop runs on every route change */}
        <ScrollToTop />
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/destinations" element={<Destinations />} />
            <Route path="/tours" element={<Tours />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            {/* Fallback — redirect unknown routes to home */}
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Footer />
        {/* Global booking modal — available on every page */}
        <BookingModal />
      </BookingProvider>
    </BrowserRouter>
  );
}

export default App;
