// import React from 'react'
import React, { useState } from "react";
import Contact from "../components/Contact";
import "../page/Css/ContactPage.css";
import Logo from "../assets/img/logo/logo.webp";

const initialFormData = {
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  company: "",
  position: "",
  message: "",
};

const ContactPage = () => {
  const [formData, setFormData] = useState(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return; // กันกดส่งซ้ำ
    setIsSubmitting(true);
    try {
      // ⚠️ ตรวจสอบ URL นี้: ปัจจุบันชี้ไปเซิร์ฟเวอร์ทดสอบของ uniquecarestationthailand.com
      const res = await fetch(
        "https://www-test-360.uniquecarestationthailand.com/api/contact-email",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        },
      );
      if (res.ok) {
        alert("ส่งข้อมูลเรียบร้อยแล้ว ✅");
        setFormData(initialFormData);
      } else {
        alert("เกิดข้อผิดพลาดในการส่งข้อมูล ❌");
      }
    } catch (err) {
      console.error(err);
      alert("เกิดข้อผิดพลาดในการเชื่อมต่อเซิร์ฟเวอร์ ❌");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      {/* SEO ของหน้านี้ (React 19 ย้ายไปไว้ใน <head> ให้อัตโนมัติ) */}
      <title>ติดต่อเรา | PD Marketing Innovate</title>
      <meta
        name="description"
        content="ติดต่อ PD Marketing Innovate ปรึกษาการตลาดดิจิทัลสำหรับธุรกิจสปา คลินิกสุขภาพ ความงาม และงานอีเวนต์ กรอกแบบฟอร์มหรือโทร 098-923-2424"
      />
      <link
        rel="canonical"
        href="https://www.pd-marketinginnovate.com/contact"
      />

      <div className="contact-container">
        <div className="contact-logo">
          <img
            src={Logo}
            alt="PD Marketing Innovate"
            width="200"
            height="200"
            decoding="async"
          />
        </div>
        <h2>ติดต่อเรา</h2>
        <form onSubmit={handleSubmit} className="contact-form">
          <div className="form-group">
            <label htmlFor="contact-firstName">ชื่อ</label>
            <input
              id="contact-firstName"
              type="text"
              name="firstName"
              autoComplete="given-name"
              value={formData.firstName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="contact-lastName">นามสกุล</label>
            <input
              id="contact-lastName"
              type="text"
              name="lastName"
              autoComplete="family-name"
              value={formData.lastName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="contact-phone">เบอร์โทรติดต่อ</label>
            <input
              id="contact-phone"
              type="tel"
              name="phone"
              autoComplete="tel"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="contact-email">อีเมล</label>
            <input
              id="contact-email"
              type="email"
              name="email"
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="contact-company">ชื่อบริษัท</label>
            <input
              id="contact-company"
              type="text"
              name="company"
              autoComplete="organization"
              value={formData.company}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="contact-position">ตำแหน่ง</label>
            <input
              id="contact-position"
              type="text"
              name="position"
              autoComplete="organization-title"
              value={formData.position}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="contact-message">
              อธิบายเกี่ยวกับธุรกิจ และ ความต้องการ
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="Contact-btn" disabled={isSubmitting}>
            {isSubmitting ? "กำลังส่ง..." : "ส่งข้อมูล"}
          </button>
        </form>
      </div>
      <Contact />
    </div>
  );
};

export default ContactPage;
