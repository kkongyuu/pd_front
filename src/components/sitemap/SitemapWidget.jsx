import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation } from "react-router-dom";
import { SERVICE_PAGES, getSectionsForPath } from "../../data/siteMap";
import "./SitemapWidget.css";

// true  = กดปุ่มแล้วเปิดกล่องเมนูย่อ (มีปุ่ม "ดูแผนผังเว็บไซต์ทั้งหมด" ในกล่อง)
// false = กดปุ่มแล้วไปหน้า /sitemap ทันที
const OPEN_PANEL_FIRST = true;

// ปุ่ม Sitemap ลอยมุมขวาล่าง
// ใช้ createPortal วางไว้ที่ <body> เพื่อไม่ให้ CSS ของหน้าใดๆ ทำให้ปุ่มหายหรือถูกบัง
function SitemapWidget() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const rootRef = useRef(null);

  // ปิดเมื่อเปลี่ยนหน้า
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // ปิดเมื่อกด Esc หรือคลิกนอกกล่อง
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onClick = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target))
        setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  const here = pathname.replace(/\/+$/, "") || "/";

  // หน้า /sitemap เองไม่ต้องมีปุ่ม
  if (here === "/sitemap") return null;

  const sections = getSectionsForPath(pathname);
  const close = () => setOpen(false);

  return createPortal(
    <div className="sitemap-widget" ref={rootRef}>
      {/* ใช้ div แทน <nav> เพราะ CSS เดิมของเว็บมีสไตล์ให้ nav/ul/li/a ของเมนูหลัก */}
      {OPEN_PANEL_FIRST && open && (
        <div
          id="sitemap-panel"
          className="sitemap-panel"
          role="navigation"
          aria-label="แผนผังเว็บไซต์"
        >
          {sections.length > 0 && (
            <>
              <p className="sitemap-panel-title">ในหน้านี้</p>
              <ul className="sitemap-chips">
                {sections.map((s) => (
                  <li key={s.id}>
                    <Link to={`${here}#${s.id}`} onClick={close}>
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}

          <p className="sitemap-panel-title">บริการของเรา</p>
          <ul className="sitemap-list">
            {SERVICE_PAGES.map((page) => (
              <li key={page.path}>
                <Link to={page.path} onClick={close}>
                  {page.title}
                </Link>
              </li>
            ))}
          </ul>

          <Link to="/sitemap" className="sitemap-panel-all" onClick={close}>
            ดูแผนผังเว็บไซต์ทั้งหมด
          </Link>
        </div>
      )}

      {OPEN_PANEL_FIRST ? (
        <button
          type="button"
          className="sitemap-fab"
          aria-expanded={open}
          aria-controls="sitemap-panel"
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden="true">🗺️</span> Sitemap
        </button>
      ) : (
        <Link to="/sitemap" className="sitemap-fab" aria-label="แผนผังเว็บไซต์">
          <span aria-hidden="true">🗺️</span> Sitemap
        </Link>
      )}
    </div>,
    document.body,
  );
}

export default SitemapWidget;
