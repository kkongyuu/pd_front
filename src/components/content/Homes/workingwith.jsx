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

const company = [
  uniquecare,
  assetelearning,
  healthyshop,
  bizconnect,
  careuhome,
  dreamLAb,
  rmed,
  ghealth,
  ledream,
  medjob,
  pd,
  ppdd,
  prizemed,
  youencare,
  Luxu,
  Phu,
  WTrip,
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
              {row.map((imgSrc, idx) => (
                <img
                  key={`row${rowIdx}-img${idx}`}
                  src={imgSrc}
                  alt={`company-${idx}`}
                />
              ))}
              {row.map((imgSrc, idx) => (
                <img
                  key={`row${rowIdx}-img-duplicate${idx}`}
                  src={imgSrc}
                  alt={`company-${idx}`}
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
