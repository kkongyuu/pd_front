import { lazy, Suspense, useEffect } from "react";

import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import "./App.css";
import NavBar from "./components/Navbars/NavBar";
import Footer from "./components/Footer";
import Banner from "./components/Banners";
import FloatingMenu from "./components/FloatingMenu";
import SitemapWidget from "./components/sitemap/SitemapWidget"; // ➕ ปุ่ม Sitemap ลอยมุมขวาล่าง
import ScrollManager from "./components/sitemap/ScrollManager"; // ➕ เลื่อนไปยัง #section

//page
import Home from "./page/Home";
import Package from "./page/Package";
import Currentjob from "./page/Currentjob";
import ContactPage from "./page/ContactPage";
import Marketing from "./page/Marketing";
import Advertising_screen from "./page/Advertising_screen";
import Graphics from "./page/Graphic";
import Contents_Marketing from "./page/Content_Marketing";
import Social_Medias from "./page/Social_Medias";
import Search_Engine_Optimization from "./page/Search_Engine_Contents";
import WebSite from "./page/WebSite";
import CRM_Systems from "./page/CRM_System";
import Performance from "./page/performance";
import SitemapPage from "./page/sitemap/SitemapPage"; // ➕ หน้า /sitemap

const VideoTeamStructure = lazy(() => import("./page/VideoTeamStructure"));

const INTERNAL_VIDEO_TEAM_PATH = "/internal/pd-motion-craft";

function PublicLayout() {
  useEffect(() => {
    // โหลด particles.js
    const script = document.createElement("script");
    script.src =
      "https://cdn.jsdelivr.net/npm/particles.js@2.0.0/particles.min.js";
    script.onload = () => {
      if (window.particlesJS) {
        window.particlesJS("particles-js", {
          particles: {
            number: { value: 120 },
            color: { value: "#ffcc66" },
            shape: { type: "circle" },
            opacity: { value: 0.1 },
            size: { value: 3.5 },
            line_linked: {
              enable: true,
              distance: 130,
              color: "#ffcc66",
              opacity: 0.3,
              width: 1,
            },
            move: {
              enable: true,
              speed: 2,
              random: true,
              out_mode: "bounce",
            },
          },
          interactivity: {
            detect_on: "canvas",
            events: {
              onhover: { enable: true, mode: "grab" },
              onclick: { enable: true, mode: "push" },
              resize: true,
            },
            modes: {
              grab: {
                distance: 140,
                line_linked: { opacity: 0.5 },
              },
              push: { particles_nb: 4 },
            },
          },
          retina_detect: true,
        });
      }
      // ซ่อน loading overlay
      const overlay = document.getElementById("loading-overlay");
      if (overlay) overlay.classList.add("hidden");
    };
    document.body.appendChild(script);
    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  return (
    <>
      <div id="loading-overlay">
        <div className="spinner-logo">PD</div>
      </div>

      <div id="scroll-bar"></div>
      <div id="particles-js"></div>
      <ScrollManager />
      <div className="app-wrapper">
        <Banner />
        <NavBar />

        <FloatingMenu />
        {/* <SitemapWidget /> */}
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/package" element={<Package />} />
            <Route path="/current" element={<Currentjob />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/marketing" element={<Marketing />} />
            <Route path="/advertising" element={<Advertising_screen />} />
            <Route path="/graphics" element={<Graphics />} />
            <Route path="/content_marketing" element={<Contents_Marketing />} />
            <Route path="/social_media" element={<Social_Medias />} />
            <Route
              path="/search_engine"
              element={<Search_Engine_Optimization />}
            />
            <Route path="/website" element={<WebSite />} />
            <Route path="/crm_systems" element={<CRM_Systems />} />
            <Route path="/performance" element={<Performance />} />
            <Route path="/sitemap" element={<SitemapPage />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </>
  );
}

function AppContent() {
  const { pathname } = useLocation();
  const normalizedPath = pathname.replace(/\/+$/, "");

  if (normalizedPath === INTERNAL_VIDEO_TEAM_PATH) {
    return (
      <Suspense fallback={null}>
        <VideoTeamStructure />
      </Suspense>
    );
  }

  return <PublicLayout />;
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
