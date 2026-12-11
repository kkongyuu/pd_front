import { useMemo } from "react";
import "./Css/workingwith.css";
import LeadCatureButton from "../../LeadCaptureButtons";
import uniquecare from "../../../assets/img/we_work/uniquecare.webp";
import assetelearning from "../../../assets/img/we_work/assetelearning.webp";
import healthyshop from "../../../assets/img/we_work/360healthy.webp";
import bizconnect from "../../../assets/img/we_work/Bizconnect.webp";
import careuhome from "../../../assets/img/we_work/careuhome.webp";
import dreamLAb from "../../../assets/img/we_work/dreamLAb.webp";
import rmed from "../../../assets/img/we_work/Rmed.webp";
import ghealth from "../../../assets/img/we_work/Ghealth.webp";
import ledream from "../../../assets/img/we_work/ledream.webp";
import medjob from "../../../assets/img/we_work/medjob.webp";
import pd from "../../../assets/img/we_work/PD.webp";
import ppdd from "../../../assets/img/we_work/ppdd.webp";
import prizemed from "../../../assets/img/we_work/prizemed.webp";
import youencare from "../../../assets/img/we_work/youencare.webp";
import Luxu from "../../../assets/img/we_work/Luxu.webp";
import Phu from "../../../assets/img/we_work/phu.webp";
import WTrip from "../../../assets/img/we_work/WTrip.webp";

// name ใช้เป็น alt ของรูป (แก้ชื่อให้ตรงกับชื่อลูกค้าจริงได้)
const company = [
  { src: uniquecare, name: "Unique Care" },
  { src: assetelearning, name: "Asset E-Learning" },
  { src: healthyshop, name: "360 Healthy" },
  { src: bizconnect, name: "Biz Connect" },
  { src: careuhome, name: "Care U Home" },
  { src: dreamLAb, name: "Dream Lab" },
  { src: rmed, name: "R Med" },
  { src: ghealth, name: "G Health" },
  { src: ledream, name: "Le Dream" },
  { src: medjob, name: "Med Job" },
  { src: pd, name: "PD" },
  { src: ppdd, name: "PPDD" },
  { src: prizemed, name: "Prize Med" },
  { src: youencare, name: "You En Care" },
  { src: Luxu, name: "Luxu" },
  { src: Phu, name: "Phu" },
  { src: WTrip, name: "W Trip" },
];

function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function WorkingWith() {
  // ใช้ useMemo เพื่อ shuffle แค่ครั้งเดียวตอน mount
  const shuffledRows = useMemo(() => {
    return [
      shuffleArray(company),
      shuffleArray(company),
      shuffleArray(company),
      shuffleArray(company),
    ];
  }, []);

  return (
    <div className="homeworking-container">
      <h2>WE WORK WITH</h2>
      <div className="homeworking-content">
        {shuffledRows.map((row, rowIdx) => (
          <div className="homeworking-slider" key={`row-${rowIdx}`}>
            <div
              className={`slider-track ${
                rowIdx % 2 === 0 ? "scroll-up" : "scroll-down"
              }`}
            >
              {row.map((item, idx) => (
                <img
                  key={`row${rowIdx}-img${idx}`}
                  src={item.src}
                  alt={item.name}
                  width="104"
                  height="104"
                  loading="lazy"
                  decoding="async"
                />
              ))}
              {/* ชุดที่สองไว้ทำให้แอนิเมชันวนต่อเนื่อง ซ่อนจากโปรแกรมอ่านหน้าจอ */}
              {row.map((item, idx) => (
                <img
                  key={`row${rowIdx}-img-duplicate${idx}`}
                  src={item.src}
                  alt=""
                  aria-hidden="true"
                  width="104"
                  height="104"
                  loading="lazy"
                  decoding="async"
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WorkingWith;
