import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// กติกาใส่ id ให้หัวข้อ h2 ตามข้อความ เพื่อให้ลิงก์ /advertising#faq เลื่อนไปถูกที่
// โดยไม่ต้องแก้ไฟล์เนื้อหาทั้ง 8 หน้า (ถ้าเปลี่ยนคำในหัวข้อ ให้มาปรับ regex ตรงนี้)
const H2_RULES = [
  ["services", /^บริการ/],
  ["process", /กระบวนการ|ขั้นตอน/],
  ["strengths", /จุดแข็ง|ทำไมแบรนด์เลือก/],
  ["results", /ผลลัพธ์/],
  ["faq", /คำถามที่พบบ่อย|FAQ/i],
];

function assignAnchors() {
  const main = document.querySelector("main");
  if (!main) return;

  // หัวข้อ "บริการภายใต้ ..." ในหลายหน้าเป็น <span class="...submain-text">
  const sub = main.querySelector('span[class*="submain-text"]');
  if (sub && !sub.id && !document.getElementById("services")) {
    sub.id = "services";
  }

  main.querySelectorAll("h2").forEach((h2) => {
    if (h2.id) return;
    const text = h2.textContent.trim();
    const rule = H2_RULES.find(([, re]) => re.test(text));
    if (rule && !document.getElementById(rule[0])) h2.id = rule[0];
  });
}

// วางไว้ในส่วนที่อยู่ใต้ BrowserRouter (เช่นใน PublicLayout)
// ทำหน้าที่เลื่อนไปยัง #section เมื่อ URL มี hash
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    // หน้าแรกใช้ id จาก Home.jsx อยู่แล้ว ไม่ต้องสร้างอัตโนมัติ
    if (pathname !== "/") assignAnchors();
    if (!hash) return;

    const id = decodeURIComponent(hash.slice(1));
    let tries = 0;
    let timer;

    // ลองหา element ซ้ำสักครู่ เผื่อหน้ายัง render ไม่เสร็จ
    const tick = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      if (++tries < 10) timer = setTimeout(tick, 100);
    };
    timer = setTimeout(tick, 50);

    return () => clearTimeout(timer);
  }, [pathname, hash, key]);

  return null;
}