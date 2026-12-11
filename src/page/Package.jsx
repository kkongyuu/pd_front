import React from "react";
import package1 from "../assets/img/package/01.webp";
import package2 from "../assets/img/package/02.webp";
import package3 from "../assets/img/package/03.webp";
import package4 from "../assets/img/package/04.webp";
import package5 from "../assets/img/package/05.webp";
import package6 from "../assets/img/package/06.webp";
import package7 from "../assets/img/package/07.webp";
import package8 from "../assets/img/package/08.webp";
import package9 from "../assets/img/package/09.webp";
import package10 from "../assets/img/package/10.webp";
import package11 from "../assets/img/package/11.webp";
import package12 from "../assets/img/package/12.webp";
import package13 from "../assets/img/package/13.webp";
import VideoPackage from "../components/VideoPackage";

const packages = [
  package1,
  package2,
  package3,
  package4,
  package5,
  package6,
  package7,
  package8,
  package9,
  package10,
  package11,
  package12,
  package13,
];

const Package = () => {
  return (
    <>
      <VideoPackage />
      <div className="package-grid">
        {packages.map((src, index) => (
          <img
            key={index}
            src={src}
            alt={`แพ็คเกจบริการของ PD Marketing Innovate แพ็คเกจที่ ${index + 1}`}
            loading="lazy"
            decoding="async"
            // TODO: ใส่ width/height ตามสัดส่วนของรูปจริง เพื่อกันหน้าเด้ง
          />
        ))}
      </div>
    </>
  );
};

export default Package;
