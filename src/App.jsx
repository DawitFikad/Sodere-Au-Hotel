import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import QuickActions from './components/common/QuickActions';
import BackToTop from './components/common/BackToTop';
import Home from './pages/Home';
import Rooms from './pages/Rooms';
import Amenities from './pages/Amenities';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import Booking from './pages/Booking';
import Reviews from './pages/Reviews';
import FAQ from './pages/FAQ';
import Offers from './pages/Offers';
import Wishlist from './pages/Wishlist';
import CompareRooms from './pages/CompareRooms';
import ScrollToTop from './components/common/ScrollToTop';
import IntroOverlay from './components/common/IntroOverlay';

function App() {
  return (
    <Router>
      <LanguageProvider>
        <ScrollToTop />
        <IntroOverlay />
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <div className="flex-grow">
            <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/rooms" element={<Rooms />} />
            <Route path="/amenities" element={<Amenities />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/offers" element={<Offers />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/rooms/compare" element={<CompareRooms />} />
          </Routes>
        </div>
        <Footer />
        <QuickActions />
        <BackToTop />
      </div>
      </LanguageProvider>
    </Router>
  );
}

export default App;
