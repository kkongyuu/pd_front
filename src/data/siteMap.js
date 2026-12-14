// แหล่งข้อมูลกลางของแผนผังเว็บไซต์ ใช้ร่วมกันทั้งปุ่มลอยมุมขวาล่างและหน้า /sitemap
// เพิ่ม/แก้ชื่อหน้าได้ที่ไฟล์นี้ไฟล์เดียว

// ส่วนต่างๆ ที่มีซ้ำในหน้าบริการทุกหน้า (id ถูกใส่ให้อัตโนมัติโดย ScrollManager)
export const SECTION_LABELS = {
  services: "บริการ",
  process: "ขั้นตอนการทำงาน",
  strengths: "จุดแข็งของเรา",
  results: "ผลลัพธ์จากลูกค้า",
  faq: "คำถามที่พบบ่อย",
};

// ส่วนต่างๆ ในหน้าแรก (id อยู่ใน Home.jsx)
// ⚠️ ปรับชื่อให้ตรงกับเนื้อหาจริงของแต่ละคอมโพเนนต์
export const HOME_SECTIONS = [
  { id: "services", label: "บริการของเรา" },
  { id: "working-with", label: "แบรนด์ที่ร่วมงานกับเรา" },
  { id: "video", label: "วิดีโอ" },
  { id: "team", label: "ทีมงาน" },
  { id: "contact", label: "ติดต่อเรา" },
];

// หน้าบริการ (ตรงกับ Route ใน App.jsx)
export const SERVICE_PAGES = [
  {
    path: "/marketing",
    title: "การตลาดออนไลน์",
    en: "Digital Marketing Strategy",
    sections: ["services", "process", "strengths", "faq"],
  },
  {
    path: "/advertising",
    title: "โฆษณาออนไลน์",
    en: "Online Advertising",
    sections: ["services", "process", "strengths", "results", "faq"],
  },
  {
    path: "/graphics",
    title: "กราฟิกและออกแบบสื่อ",
    en: "Graphic Design & Creative Content",
    sections: ["services", "process", "strengths", "faq"],
  },
  {
    path: "/content_marketing",
    title: "คอนเทนต์มาร์เก็ตติ้ง",
    en: "Content Marketing",
    sections: ["services", "process", "strengths", "results", "faq"],
  },
  {
    path: "/social_media",
    title: "โซเชียลมีเดียมาร์เก็ตติ้ง",
    en: "Social Media Marketing",
    sections: ["services", "process", "strengths", "results", "faq"],
  },
  {
    path: "/search_engine",
    title: "บริการ SEO",
    en: "Search Engine Optimization",
    sections: ["services", "process", "strengths", "faq"],
  },
  {
    path: "/website",
    title: "พัฒนาเว็บไซต์",
    en: "Website Development & Web Solutions",
    sections: ["services", "process", "strengths", "faq"],
  },
  {
    path: "/crm_systems",
    title: "ระบบบริหารลูกค้า",
    en: "CRM System",
    sections: ["services", "process", "strengths", "faq"],
  },
];

// หน้าอื่นๆ
// ⚠️ ผมเดาชื่อจาก path ปรับให้ตรงกับเมนูจริงของเว็บ
export const OTHER_PAGES = [
  // { path: "/package", title: "แพ็กเกจ" },
  // { path: "/current", title: "งานปัจจุบัน" },
  { path: "/performance", title: "ผลงาน" },
  { path: "/contact", title: "ติดต่อเรา" },
];

const normalize = (pathname) => pathname.replace(/\/+$/, "") || "/";

// ส่วนต่างๆ ของหน้าที่เปิดอยู่ ใช้แสดงในหัวข้อ "ในหน้านี้" ของปุ่มลอย
export function getSectionsForPath(pathname) {
  const path = normalize(pathname);
  if (path === "/") return HOME_SECTIONS;
  const page = SERVICE_PAGES.find((p) => p.path === path);
  if (!page) return [];
  return page.sections.map((id) => ({ id, label: SECTION_LABELS[id] }));
}
