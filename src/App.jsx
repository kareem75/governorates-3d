import { useEffect, useLayoutEffect, useRef } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { CartProvider } from "./context/CartContext.jsx";
import { FavoritesProvider } from "./context/FavoritesContext.jsx";
import { LanguageProvider } from "./context/LanguageContext.jsx";
import { gsap, ScrollTrigger, prefersReducedMotion } from "./lib/gsap.js";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import GuideAssistant from "./components/GuideAssistant.jsx";
import Home from "./pages/Home.jsx";
import Shop from "./pages/Shop.jsx";
import MapPage from "./pages/Map.jsx";
import Governorate from "./pages/Governorate.jsx";
import Landmark from "./pages/Landmark.jsx";
import Product from "./pages/Product.jsx";
import Cart from "./pages/Cart.jsx";
import OrderConfirmation from "./pages/OrderConfirmation.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Faq from "./pages/Faq.jsx";
import Hieroglyph from "./pages/Hieroglyph.jsx";
import Crafts from "./pages/Crafts.jsx";
import Experiences from "./pages/Experiences.jsx";
import Artisans from "./pages/Artisans.jsx";
import Artisan from "./pages/Artisan.jsx";
import Favorites from "./pages/Favorites.jsx";
import Stories from "./pages/Stories.jsx";
import Story from "./pages/Story.jsx";
import NotFound from "./pages/NotFound.jsx";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

/* توهج يتبع الماوس */
function CursorGlow() {
  const ref = useRef(null);
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const move = (e) => {
      if (ref.current) ref.current.style.transform = `translate(${e.clientX - 260}px, ${e.clientY - 260}px)`;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);
  return <div ref={ref} className="cursor-glow" aria-hidden="true" />;
}

function Layout() {
  const { pathname } = useLocation();
  const mainRef = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion() || !mainRef.current) return undefined;
    const tween = gsap.fromTo(
      mainRef.current,
      { opacity: 0, y: 24, rotateX: -4, transformPerspective: 1200 },
      { opacity: 1, y: 0, rotateX: 0, duration: 0.55, ease: "power3.out", clearProps: "transform" }
    );
    return () => tween.kill();
  }, [pathname]);

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    return () => window.removeEventListener("load", refresh);
  }, []);

  return (
    <div className="min-h-screen flex flex-col relative">
      <div className="starfield" aria-hidden="true" />
      <CursorGlow />
      <ScrollToTop />
      <Header />
      <main key={pathname} ref={mainRef} className="flex-1 relative z-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/map" element={<MapPage />} />
          <Route path="/governorate/:id" element={<Governorate />} />
          <Route path="/governorate/:govId/landmark/:landmarkId" element={<Landmark />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/order-confirmation" element={<OrderConfirmation />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/hieroglyph" element={<Hieroglyph />} />
          <Route path="/crafts" element={<Crafts />} />
          <Route path="/experiences" element={<Experiences />} />
          <Route path="/artisans" element={<Artisans />} />
          <Route path="/artisan/:id" element={<Artisan />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/stories" element={<Stories />} />
          <Route path="/stories/:id" element={<Story />} />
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
