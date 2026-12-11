import React from "react";
// import job1 from '../assets/img/01.webp'
import job2 from "../assets/img/02.webp";
import job3 from "../assets/img/03.webp";
import job4 from "../assets/img/04.webp";
import job5 from "../assets/img/05.webp";
import job6 from "../assets/img/06.webp";
import job7 from "../assets/img/07.webp";
import job8 from "../assets/img/08.webp";

const jobs = [job2, job3, job4, job5, job6, job7, job8];

// จำนวนรูปแรกที่อยู่ในหน้าจอแรก ให้โหลดทันที (ไม่ lazy)
const EAGER_COUNT = 1;

const Currentjob = () => {
  return (
    <div className="job-grid">
      <h2>ผลงานที่ผ่านมา</h2>
      {/* <img src={job1} alt="งาน 1" /> */}
      {jobs.map((src, index) => {
        const isEager = index < EAGER_COUNT;
        return (
          <img
            key={index}
            src={src}
            alt={`ผลงานที่ผ่านมาของ PD Marketing Innovate ชิ้นที่ ${index + 1}`}
            loading={isEager ? "eager" : "lazy"}
            fetchPriority={index === 0 ? "high" : undefined}
            decoding="async"
            // TODO: ใส่ width/height ตามสัดส่วนของรูปจริง เพื่อกันหน้าเด้ง
          />
        );
      })}
    </div>
  );
};

export default Currentjob;
