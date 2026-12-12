/*
  App.jsx — site entry point.
  Everything is assembled here:
  1) Providers (language + cart + favorites), available to every page.
  2) Header on top, footer below, and the floating guide.
  3) Routes: which page each path opens.
*/
import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

// Providers: shared state for all pages
import { LanguageProvider } from "./context/LanguageContext.jsx";
import { CartProvider } from "./context/CartContext.jsx";
import { FavoritesProvider } from "./context/FavoritesContext.jsx";

// Shared layout parts shown on every page
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import GuideAssistant from "./components/GuideAssistant.jsx";

// Pages
import Home from "./pages/Home.jsx";
import MapPage from "./pages/Map.jsx";
import Governorate from "./pages/Governorate.jsx";
import Landmark from "./pages/Landmark.jsx";
import Shop from "./pages/Shop.jsx";
import Product from "./pages/Product.jsx";
import Cart from "./pages/Cart.jsx";
import OrderConfirmation from "./pages/OrderConfirmation.jsx";
import Crafts from "./pages/Crafts.jsx";
import Experiences from "./pages/Experiences.jsx";
import Artisans from "./pages/Artisans.jsx";
import Artisan from "./pages/Artisan.jsx";
import Stories from "./pages/Stories.jsx";
import Story from "./pages/Story.jsx";
import Hieroglyph from "./pages/Hieroglyph.jsx";
import Favorites from "./pages/Favorites.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Faq from "./pages/Faq.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import NotFound from "./pages/NotFound.jsx";

// Scroll back to the top on page change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Site layout: header + current page + footer + guide
function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      <Header />
      <main className="flex-1">
        <Routes>
          {/* Main pages */}
          <Route path="/" element={<Home />} />
          <Route path="/map" element={<MapPage />} />
          <Route path="/governorate/:id" element={<Governorate />} />
          <Route path="/governorate/:govId/landmark/:landmarkId" element={<Landmark />} />

          {/* Shop */}
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/order-confirmation" element={<OrderConfirmation />} />

          {/* Crafts, artisans, experiences, and stories */}
          <Route path="/crafts" element={<Crafts />} />
          <Route path="/experiences" element={<Experiences />} />
          <Route path="/artisans" element={<Artisans />} />
          <Route path="/artisan/:id" element={<Artisan />} />
          <Route path="/stories" element={<Stories />} />
          <Route path="/stories/:id" element={<Story />} />

          {/* Tools and account */}
          <Route path="/hieroglyph" element={<Hieroglyph />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Info pages */}
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<Faq />} />

          {/* Catch-all for unknown paths */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <GuideAssistant />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <LanguageProvider>
        <CartProvider>
          <FavoritesProvider>
            <Layout />
          </FavoritesProvider>
        </CartProvider>
      </LanguageProvider>
    </BrowserRouter>
  );
}
