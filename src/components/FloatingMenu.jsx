import React, { useState } from "react";
import { FaBars } from "react-icons/fa";
import "./Css/floatingMenuCss.css";
import Line from "../assets/img/floating/Line.webp"; //900x473
import Call from "../assets/img/floating/call.webp"; //980x980
// import weChat from "../assets/img/floating/WeChat.png"; //800x800
import Email from "../assets/img/floating/Email.webp"; // 980x980
import WhatsApp from "../assets/img/floating/WhatApp.webp"; // 980x980

function FloatingMenu() {
  const [open, setOpen] = useState(false);
  const toggleMenu = () => setOpen(!open);

  // width/height ใช้บอกสัดส่วนของรูป (ขนาดที่แสดงจริงยังคุมด้วย CSS)
  const menuItems = [
    {
      image: Call,
      width: 980,
      height: 980,
      label: "Call: 098-923-2424",
      action: () => (window.location.href = "tel:0989232424"),
      showLabel: true,
    },
    {
      image: Line,
      width: 900,
      height: 473,
      label: "Line Official",
      action: () => window.open("https://lin.ee/N9FS2N9O", "_blank"),
      showLabel: true,
    },
    {
      image: WhatsApp,
      width: 980,
      height: 980,
      label: "WhatsApp: 0989232424",
      action: () => window.open("https://wa.me/66989232424", "_blank"),
      showLabel: true,
    },
    {
      image: Email,
      width: 980,
      height: 980,
      label: "Email: pd.marketinginnovate@gmail.com",
      action: () =>
        (window.location.href = "mailto:pd.marketinginnovate@gmail.com"),
      showLabel: true,
    },
  ];

  return (
    <div className="floating-menu">
      {open &&
        menuItems.map((item, index) => (
          <div
            key={index}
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
