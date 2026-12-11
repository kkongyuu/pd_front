import React, { useState } from "react";
import { FaBars } from "react-icons/fa";
import "./Css/floatingMenuCss.css";
import Line from "../assets/img/floating/Line.webp"; // หลังย่อ: 192x101
import Call from "../assets/img/floating/call.webp"; // หลังย่อ: 96x96
// import weChat from "../assets/img/floating/WeChat.png"; //800x800
import Email from "../assets/img/floating/Email.webp"; // หลังย่อ: 96x96
import WhatsApp from "../assets/img/floating/WhatApp.webp"; // หลังย่อ: 96x96

// width/height ใช้บอกสัดส่วนของรูป (ขนาดที่แสดงจริงยังคุมด้วย CSS)
// ต้องตรงกับขนาดไฟล์หลังรันสคริปต์ resize-floating.mjs
const menuItems = [
  {
    image: Call,
    width: 96,
    height: 96,
    label: "Call: 098-923-2424",
    action: () => (window.location.href = "tel:+66989232424"),
    showLabel: true,
  },
  {
    image: Line,
    width: 192,
    height: 101,
    label: "Line Official",
    action: () =>
      window.open("https://lin.ee/N9FS2N9O", "_blank", "noopener,noreferrer"),
    showLabel: true,
  },
  {
    image: WhatsApp,
    width: 96,
    height: 96,
    label: "WhatsApp: 0989232424",
    action: () =>
      window.open("https://wa.me/66989232424", "_blank", "noopener,noreferrer"),
    showLabel: true,
  },
  {
    image: Email,
    width: 96,
    height: 96,
    label: "Email: pd.marketinginnovate@gmail.com",
    action: () =>
      (window.location.href = "mailto:pd.marketinginnovate@gmail.com"),
    showLabel: true,
  },
];

function FloatingMenu() {
  const [open, setOpen] = useState(false);
  const toggleMenu = () => setOpen(!open);

  return (
    <div className="floating-menu">
      {open &&
        menuItems.map((item, index) => (
          <div
            key={item.label}
            className="fab-wrapper"
            style={{ transitionDelay: `${index * 50}ms` }}
          >
            {item.showLabel && (
              <span className="fab-tooltip">{item.label}</span>
            )}
            <button
              type="button"
              className="fab-sub"
              onClick={item.action}
              aria-label={item.label}
            >
              <img
                src={item.image}
                alt=""
                className="fab-icon-img"
                width={item.width}
                height={item.height}
                decoding="async"
              />
            </button>
          </div>
        ))}
      <button
        type="button"
        className="fab"
        onClick={toggleMenu}
        aria-label={open ? "ปิดเมนูติดต่อ" : "เปิดเมนูติดต่อ"}
        aria-expanded={open}
      >
        <FaBars size={20} />
      </button>
    </div>
  );
}

export default FloatingMenu;
