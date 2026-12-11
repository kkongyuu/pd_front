import React from "react";
import "./css/perforCss.css";
import LeadCatureButton from "../../LeadCaptureButtons";
// 1. Import all images
import yuencare from "../../../assets/img/performances/yuencare.webp";
import uniquecare from "../../../assets/img/performances/uniquecare.webp";
import healthyshop from "../../../assets/img/performances/healthyshop.webp";
import luxu from "../../../assets/img/performances/luxu.webp";
import dreamlab from "../../../assets/img/performances/dreamlab.webp";
import misswellness from "../../../assets/img/performances/misswellness.webp";
import ledream from "../../../assets/img/performances/ledream.webp";

// 2. Create an array of the imported image variables
// name ใช้เป็น alt ของรูป (แก้ให้ตรงกับชื่อลูกค้าจริงได้)
const performancesData = [
  { src: yuencare, name: "Yuen Care" },
  { src: uniquecare, name: "Unique Care" },
  { src: healthyshop, name: "Healthy Shop" },
  { src: luxu, name: "Luxu" },
  { src: dreamlab, name: "Dream Lab" },
  { src: misswellness, name: "Miss Wellness" },
  { src: ledream, name: "Le Dream" },
];

// จำนวนรูปแรกที่อยู่ในหน้าจอแรก ให้โหลดทันที (ไม่ lazy)
const EAGER_COUNT = 2;

const Performances = () => {
  return (
    <div className="containner-performance">
      <h1>ผลงานของเรา</h1>
      <div className="performance-grid">
        {performancesData.map((item, index) => {
          const isEager = index < EAGER_COUNT;
          return (
            <img
              key={index}
              src={item.src}
              alt={`ผลงานการตลาดของ ${item.name}`}
              loading={isEager ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : undefined}
              decoding="async"
              // TODO: ใส่ width/height ตามสัดส่วนของรูปจริง เพื่อกันหน้าเด้ง
              // เช่น width="800" height="800" (ขนาดที่แสดงยังคุมด้วย CSS)
            />
          );
        })}
      </div>
    </div>
  );
};

export default Performances;
