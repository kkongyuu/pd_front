import { useEffect } from "react";
import { Link } from "react-router-dom";
import Contact from "../../components/Contact";
import {
  HOME_SECTIONS,
  SERVICE_PAGES,
  OTHER_PAGES,
  SECTION_LABELS,
} from "../../data/siteMap";
import "./SitemapPage.css";

function SitemapPage() {
  useEffect(() => {
    // เลื่อนไปที่ top ของหน้าเมื่อ component โหลด
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <main>
      <section className="sitemap-page">
        <h1>แผนผังเว็บไซต์</h1>
        <h1>(Sitemap)</h1>
        <p className="sitemap-intro">
          รวมลิงก์ไปยังทุกหน้าและทุกหัวข้อสำคัญของ PD Marketing Innovate
          เลือกหัวข้อที่ต้องการแล้วระบบจะพาไปยังส่วนนั้นทันที
        </p>

        <div className="sitemap-grid">
          {/* หน้าแรก */}
          <article className="sitemap-card">
            <h2>
              <Link to="/">หน้าแรก</Link>
            </h2>
            <p className="sitemap-en">Home</p>
            <ul className="sitemap-links">
              {HOME_SECTIONS.map((s) => (
                <li key={s.id}>
                  <Link to={`/#${s.id}`}>{s.label}</Link>
                </li>
              ))}
            </ul>
          </article>

          {/* หน้าบริการ แต่ละหน้ามีลิงก์ย่อยไปยังหัวข้อภายใน */}
          {SERVICE_PAGES.map((page) => (
            <article className="sitemap-card" key={page.path}>
              <h2>
                <Link to={page.path}>{page.title}</Link>
              </h2>
              <p className="sitemap-en">{page.en}</p>
              <ul className="sitemap-links">
                {page.sections.map((id) => (
                  <li key={id}>
                    <Link to={`${page.path}#${id}`}>{SECTION_LABELS[id]}</Link>
                  </li>
                ))}
              </ul>
            </article>
          ))}

          {/* หน้าอื่นๆ */}
          <article className="sitemap-card">
            <h2>หน้าอื่นๆ</h2>
            <p className="sitemap-en">More</p>
            <ul className="sitemap-links">
              {OTHER_PAGES.map((page) => (
                <li key={page.path}>
                  <Link to={page.path}>{page.title}</Link>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>
      <Contact />
    </main>
  );
}

export default SitemapPage;
