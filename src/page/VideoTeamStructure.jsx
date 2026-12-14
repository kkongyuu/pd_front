import { useEffect, useRef, useState } from "react";
import "./Css/VideoTeamStructure.css";

import imgAtchara from "../assets/img/profile/07.webp";
import imgThanita from "../assets/img/profile/03.webp";
import imgEkkalak from "../assets/img/profile/05.webp";
import imgNaruebet from "../assets/img/profile/02.webp";
import imgPhanuphong from "../assets/img/profile/10.webp";

import imgExample1 from "../assets/img/video-team/example-1.jpg";
import imgExample2 from "../assets/img/video-team/example-2.jpg";
import imgExample3 from "../assets/img/video-team/example-3.jpg";
import imgExample4 from "../assets/img/video-team/example-4.jpg";
import imgExample5 from "../assets/img/video-team/example-5.jpg";

const TEAM_NAMES = [
  {
    en: "PD VISION STUDIO",
    th: "ฝ่ายผลิตสื่อวิดีโอและภาพยนตร์โฆษณาเชิงกลยุทธ์ครบวงจร",
  },
  {
    en: "PD MOTION CRAFT",
    th: "ทีมสร้างสรรค์คอนเทนต์วิดีโอและการเล่าเรื่องเชิงธุรกิจ",
  },
  {
    en: "PD CINEWORKS",
    th: "หน่วยปฏิบัติการโปรดักชันวิดีโอและสื่อโฆษณาดิจิทัล",
  },
];

const MEMBER_SPECS = {
  atchara: {
    code: "DIV 01 • PRE-PUBLISH MARKETING & BRAND QA",
    name: "คุณอัจฉรา โคตรก่ำ",
    role: "หัวหน้าฝ่ายตรวจสอบคุณภาพเนื้อหาและมาตรฐานแบรนด์ก่อนเผยแพร่ (Pre-Publish QA)",
    discipline:
      "สายวิชา/ความเชี่ยวชาญ: การตลาด — กลยุทธ์คอนเทนต์มาร์เก็ตติ้ง การสื่อสารแบรนด์ และการตรวจความพร้อมก่อนโพสต์/ก่อนนำวิดีโอไปใช้งานจริง",
    kpi: "ความถูกต้องของ Key Message, Brand Voice, คำโฆษณา และความพร้อมก่อนโพสต์ 100%, ลดอัตราการแก้ไขงานซ้ำจากลูกค้า และอนุมัติตรวจรับก่อนนำไปใช้งานตรงเวลาทุกชิ้นงาน",
    synergy:
      "ตรวจรับทิศทางเนื้อหาตั้งแต่ขั้นโครงเรื่องของคุณเอกลักษณ์ และตรวจมาตรฐานคลิปฉบับสมบูรณ์จากคุณนฤเบศ (ตัดต่อหลัก) หรือคุณภานุพงศ์ (ตัดต่อรอง) ก่อนนำไปโพสต์และใช้งานจริง พร้อมรับ Insight หลังโพสต์จากคุณฐานิตามาปรับโจทย์รอบถัดไป",
  },
  thanita: {
    code: "DIV 01 • POST-PUBLISH DATA ANALYTICS & FEEDBACK",
    name: "คุณฐานิตา กิจศิริ",
    role: "หัวหน้าฝ่ายวิเคราะห์ข้อมูล สถิติหลังการโพสต์ และสรุปฟีดแบคเชิงกลยุทธ์ (Post-Publish Data & Feedback)",
    discipline:
      "คุณวุฒิสายวิชา: หลักสูตรวิศวกรรมศาสตรบัณฑิต สาขาวิชาวิศวกรรมอุตสาหการ — เชี่ยวชาญการวิเคราะห์ข้อมูลเชิงสถิติ ระบบวัดผลคุณภาพ (QA/QC) และการแปลงข้อมูลหลังโพสต์เป็นฟีดแบคพัฒนาผลงาน",
    kpi: "รายงานวิเคราะห์สถิติหลังโพสต์/หลังใช้งานครบทุกแคมเปญ (Hook Rate, Watch Time, Retention, CTR, Engagement & Conversion) พร้อมส่งมอบ Data Feedback Loop ให้ทีมปรับปรุงผลงานชุดถัดไปอย่างต่อเนื่อง",
    synergy:
      "ติดตามและเก็บข้อมูลผลลัพธ์จริงหลังวิดีโอถูกโพสต์หรือนำไปยิงโฆษณา แล้วสรุป Insight & Feedback ส่งกลับให้คุณอัจฉรา คุณเอกลักษณ์ คุณนฤเบศ และคุณภานุพงศ์ เพื่อยกระดับประสิทธิภาพคลิปชุดถัดไป",
  },
  ekkalak: {
    code: "DIV 02 • CREATIVE, STORYBOARD & CASTING",
    name: "คุณเอกลักษณ์ กันยวม",
    role: "ฝ่ายพัฒนาคอนเทนต์ สตอรี่บอร์ด และวางตัวประสานงานนักแสดง",
    discipline:
      "คุณวุฒิสายวิชา: หลักสูตรบริหารธุรกิจบัณฑิต สาขาวิชาการตลาด — เชื่อมโยงกลยุทธ์การตลาดสู่โครงเรื่อง Storyboard และการเลือกนักแสดงที่ตรงกลุ่มเป้าหมาย",
    kpi: "Storyboard รายฉากชัดเจนครบถ้วน 100% และวางตัวประสานนัดหมายนักแสดงได้ตรงคาแรกเตอร์พร้อมเข้ากองตรงเวลาทุกโปรเจกต์",
    synergy:
      "นำ Feedback สถิติหลังโพสต์จากคุณฐานิตาและบรีฟจากคุณอัจฉรามาวางเส้นเรื่อง ส่งมอบบท Storyboard และคิวนักแสดงที่นัดหมายเรียบร้อยแล้วให้คุณนฤเบศเตรียมกำกับหลักหน้าเซ็ต และให้คุณภานุพงศ์จัดเตรียมอุปกรณ์/สถานที่ให้พร้อม",
  },
  naruebet: {
    code: "DIV 02 • LEAD DIRECTOR & LEAD EDITOR",
    name: "คุณนฤเบศ ปริญญานันทการ",
    role: "ผู้กำกับหลักและฝ่ายตัดต่อวิดีโอหลัก (Lead Director & Lead Editor)",
    discipline:
      "คุณวุฒิสายวิชา: หลักสูตรนิเทศศาสตรบัณฑิต สาขาวิชานวัตกรรมการออกแบบสื่อและการผลิตสื่อ — เชี่ยวชาญการกำกับหลักหน้ากองและการตัดต่อวิดีโอหลัก เกรดสี และคุมจังหวะการเล่าเรื่องจนจบงาน",
    kpi: "ควบคุมคุณภาพการแสดงและอารมณ์ภาพหน้าเซ็ตได้ครบทุกฉากตามเวลาออกกอง และส่งมอบงานตัดต่อหลัก (Fine Cut / Master) ที่มีคุณภาพสมบูรณ์ตรงกำหนดเวลา พร้อมเข้าตรวจก่อนโพสต์",
    synergy:
      "กำกับหลักหน้ากองร่วมกับคุณภานุพงศ์ (ตากล้องหลัก) คัดเทคที่ดีที่สุดแล้วนำฟุตเทจกลับมาตัดต่อหลักจนจบสมบูรณ์ (โดยมีคุณภานุพงศ์ช่วยตัดต่อรองยามคิวงานแน่น) ก่อนส่งให้คุณอัจฉราตรวจอนุมัติก่อนโพสต์",
  },
  phanuphong: {
    code: "DIV 02 • GEAR, LEAD CAMERA & BACKUP EDITOR",
    name: "คุณภานุพงศ์ เศษวงศ์ (เอิร์ธ)",
    role: "ผู้ดูแลอุปกรณ์ ถ่ายทำหลัก และฝ่ายตัดต่อวิดีโอรอง (Gear, Lead Camera & Backup Editor)",
    discipline:
      "คุณวุฒิสายวิชา: หลักสูตรวิทยาศาสตรบัณฑิต สาขาวิชาเทคโนโลยีสารสนเทศ — เชี่ยวชาญระบบเทคนิคอุปกรณ์ดิจิทัล การถ่ายทำหลัก Data/Backup Workflow และซอฟต์แวร์ตัดต่อวิดีโอรอง",
    kpi: "อุปกรณ์และสถานที่พร้อมใช้งาน 100%, คุณภาพฟุตเทจภาพ-เสียงคมชัดและสำรองไฟล์ครบถ้วน พร้อมซัพพอร์ตงานตัดต่อรองได้ทันทีโดยไม่เกิดคอขวดในทีม",
    synergy:
      "เตรียมอุปกรณ์และถ่ายทำหลักหน้ากองตามการกำกับหลักของคุณนฤเบศ จัดการโอนย้าย/สำรองฟุตเทจส่งให้คุณนฤเบศตัดต่อหลัก และสลับเข้าช่วยตัดต่อรอง (Rough Cut / คลิปย่อย / งานด่วน) เมื่อคิวตัดต่อหลักมีงานซ้อนกัน",
  },
};

export default function VideoTeamStructure() {
  const [scrollPct, setScrollPct] = useState(0);
  const [isLightMode, setIsLightMode] = useState(false);
  const [selectedTeam, setSelectedTeam] = useState(TEAM_NAMES[0]);
  const [activeMember, setActiveMember] = useState(null);
  const [lightbox, setLightbox] = useState(null);

  const jdDialogRef = useRef(null);
  const lightboxDialogRef = useRef(null);

  // Set page metadata (noindex) & base font size while mounted
  useEffect(() => {
    const prevTitle = document.title;
    const prevFontSize = document.documentElement.style.fontSize;
    document.title =
      "PD VISION STUDIO — โครงสร้างทีมโปรดักชันวิดีโอ | PD Marketing Innovate";
    document.documentElement.style.fontSize = "100%";

    let robotsMeta = document.querySelector('meta[name="robots"]');
    let createdRobotsMeta = false;
    const prevRobotsContent = robotsMeta?.getAttribute("content");
    if (!robotsMeta) {
      robotsMeta = document.createElement("meta");
      robotsMeta.setAttribute("name", "robots");
      document.head.appendChild(robotsMeta);
      createdRobotsMeta = true;
    }
    robotsMeta.setAttribute("content", "noindex, nofollow, noarchive");

    return () => {
      document.title = prevTitle;
      document.documentElement.style.fontSize = prevFontSize;
      if (createdRobotsMeta) {
        robotsMeta.remove();
      } else if (prevRobotsContent !== null && prevRobotsContent !== undefined) {
        robotsMeta.setAttribute("content", prevRobotsContent);
      }
    };
  }, []);

  // Scroll progress bar
  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      setScrollPct(Math.min(100, Math.max(0, pct)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Sync native <dialog> for member KPI modal
  useEffect(() => {
    const dialog = jdDialogRef.current;
    if (!dialog) return;
    if (activeMember && !dialog.open) {
      dialog.showModal();
    } else if (!activeMember && dialog.open) {
      dialog.close();
    }
  }, [activeMember]);

  // Sync native <dialog> for image lightbox
  useEffect(() => {
    const dialog = lightboxDialogRef.current;
    if (!dialog) return;
    if (lightbox && !dialog.open) {
      dialog.showModal();
    } else if (!lightbox && dialog.open) {
      dialog.close();
    }
  }, [lightbox]);

  const openMemberModal = (memberKey) => {
    const spec = MEMBER_SPECS[memberKey];
    if (spec) setActiveMember(spec);
  };

  const closeMemberModal = () => {
    setActiveMember(null);
  };

  const openLightbox = (src, title) => {
    setLightbox({ src, title });
  };

  const closeLightbox = () => {
    setLightbox(null);
  };

  return (
    <div className={`vts-root${isLightMode ? " vts-light-mode" : ""}`}>
      <div className="vts-scroll-bar" style={{ width: `${scrollPct}%` }} aria-hidden="true" />

  {/* Sticky Navigation */}
  <header className="site-header">
    <div className="nav-inner">
      <a href="#top" className="brand">
        <div className="brand-mark">PD</div>
        <div className="brand-text">
          <span className="brand-title" id="nav-team-name">{selectedTeam.en}</span>
          <span className="brand-sub">Video &amp; Commercial Production Division</span>
        </div>
      </a>
      <nav aria-label="เมนูหลัก">
        <ul className="nav-links">
          <li><a href="#org-chart">ผังโครงสร้าง</a></li>
          <li><a href="#roles">หน้าที่รายบุคคล</a></li>
          <li><a href="#work-examples">ตัวอย่างงานจริง</a></li>
          <li><a href="#workflow">ขั้นตอนการทำงาน</a></li>
          <li><a href="#raci">ตาราง RACI &amp; KPI</a></li>
          <li>
            <button
              type="button"
              className="theme-btn"
              id="theme-toggle"
              aria-label="สลับโหมดสี"
              onClick={() => setIsLightMode((prev) => !prev)}
            >
              สลับโทนสว่าง / มืด
            </button>
          </li>
        </ul>
      </nav>
    </div>
  </header>

  <main id="top">
    {/* HERO */}
    <section className="hero">
      <div className="container hero-box">
        <div className="eyebrow">PD MARKETING INNOVATE • VIDEO PRODUCTION STRUCTURE</div>
        <h1 className="hero-title" id="hero-team-en">{selectedTeam.en}</h1>
        <p className="hero-thai-name" id="hero-team-th">
          {selectedTeam.th}
        </p>
        <p className="hero-lead">
          โครงสร้างทีมโปรดักชันระดับมืออาชีพ แบ่งความรับผิดชอบชัดเจนตั้งแต่คิดคอนเทนต์ เขียน Storyboard และวางตัวนัดหมายนักแสดง
          ไปจนถึงการกำกับหลักและตัดต่อหลัก การดูแลอุปกรณ์ ถ่ายทำหลัก และตัดต่อรอง
          พร้อมระบบควบคุมคุณภาพครบวงจร 2 ช่วงเวลา (ตรวจมาตรฐานก่อนโพสต์/ก่อนใช้งาน &amp; วิเคราะห์ข้อมูลสถิติหลังโพสต์เพื่อส่งฟีดแบคพัฒนาต่อ)
        </p>

        {/* Team Name Selector */}
        <div className="name-switcher" role="group" aria-label="เลือกชื่อทีมวิดีโอ">
          <span className="name-switcher-label">ตัวเลือกชื่อทีม:</span>
          {TEAM_NAMES.map((team) => (
            <button
              key={team.en}
              type="button"
              className={`name-pill${selectedTeam.en === team.en ? " active" : ""}`}
              onClick={() => setSelectedTeam(team)}
            >
              {team.en}
            </button>
          ))}
        </div>

        {/* Key Structure Metrics */}
        <div className="stats-bar">
          <div className="stat-card">
            <div className="stat-value">05</div>
            <div className="stat-label">บุคลากรหลักเฉพาะทาง (Core Specialists)</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">Main + Sub</div>
            <div className="stat-label">ระบบตัดต่อหลัก &amp; สำรองไม่สะดุด</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">06</div>
            <div className="stat-label">ขั้นตอนครบวงจร (Pre → Post Feedback)</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">Pre + Post</div>
            <div className="stat-label">ตรวจก่อนโพสต์ &amp; วัดผลสถิติหลังโพสต์</div>
          </div>
        </div>
      </div>
    </section>

    {/* SECTION 1: VISUAL ORG CHART */}
    <section id="org-chart">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">ORGANIZATIONAL HIERARCHY</div>
          <h2 className="section-title">ผังโครงสร้าง<span>สายงานทีมวิดีโอ</span></h2>
          <p className="section-desc">
            แบ่งโครงสร้างออกเป็น 2 ระดับหลัก ได้แก่
            <strong>ฝ่ายกำกับคุณภาพก่อนโพสต์ &amp; วิเคราะห์สถิติหลังโพสต์ (Pre-Publish QA &amp; Post-Publish Analytics)</strong> และ
            <strong>3 สายปฏิบัติการหลัก (Pre-Production &amp; Casting / Lead Directing &amp; Lead Edit / Gear, Filming &amp; Backup Edit)</strong>
          </p>
        </div>

        <div className="org-diagram">
          <div className="org-tier-banner">
            TIER 1 • PRE-PUBLISH MARKETING QA &amp; POST-PUBLISH DATA ANALYTICS (ตรวจความพร้อมก่อนโพสต์ &amp; วิเคราะห์สถิติหลังใช้งานส่งฟีดแบค)
          </div>

          <div className="org-qa-row">
            <a href="#member-atchara" className="org-node">
              <div className="org-node-top">
                <span className="org-node-code">QA-01 • PRE-PUBLISH MARKETING</span>
                <span>ก่อนโพสต์ / ก่อนใช้งาน</span>
              </div>
              <div className="org-node-media">
                <img
                  src={imgAtchara}
                  alt="คุณอัจฉรา โคตรก่ำ"
                  width="1000"
                  height="600"
                  fetchPriority="high"
                />
              </div>
              <div className="org-node-body">
                <div className="org-node-role">Pre-Publish Marketing &amp; Brand QA Lead</div>
                <div className="org-node-major">สายการตลาด / กลยุทธ์คอนเทนต์มาร์เก็ตติ้งและการสื่อสารแบรนด์</div>
                <p className="org-node-summary">
                  ดูแลตรวจสอบความพร้อม คุณภาพเนื้อหา ภาพลักษณ์แบรนด์ และความถูกต้องของวิดีโอทุกชิ้นก่อนโพสต์หรือก่อนนำไปใช้งานจริง
                </p>
              </div>
            </a>

            <a href="#member-thanita" className="org-node">
              <div className="org-node-top">
                <span className="org-node-code">QA-02 • POST-PUBLISH DATA</span>
                <span>หลังโพสต์ / ฟีดแบคสถิติ</span>
              </div>
              <div className="org-node-media">
                <img
                  src={imgThanita}
                  alt="คุณฐานิตา กิจศิริ"
                  width="1000"
                  height="600"
                  fetchPriority="high"
                />
              </div>
              <div className="org-node-body">
                <div className="org-node-role">Post-Publish Data Analytics &amp; Feedback Lead</div>
                <div className="org-node-major">หลักสูตรวิศวกรรมศาสตรบัณฑิต สาขาวิชาวิศวกรรมอุตสาหการ</div>
                <p className="org-node-summary">
                  ดูแลข้อมูลและสถิติหลังการโพสต์หรือหลังนำวิดีโอไปใช้งานจริง วิเคราะห์ผลลัพธ์เชิงตัวเลขแล้วนำกลับมาฟีดแบคให้ทีมพัฒนาต่อ
                </p>
              </div>
            </a>
          </div>

          <div className="org-connector-vertical" aria-hidden="true"></div>
          <div className="org-branch-bar" aria-hidden="true"></div>

          <div className="org-tier-banner">
            TIER 2 • CORE PRODUCTION &amp; POST-PRODUCTION UNITS (3 หน่วยปฏิบัติการตั้งแต่ต้นน้ำถึงตัดต่อ)
          </div>

          <div className="org-prod-row">
            <a href="#member-ekkalak" className="org-node">
              <div className="org-node-top">
                <span className="org-node-code">UNIT 01 • PRE-PROD &amp; CASTING</span>
                <span>Story &amp; Talent</span>
              </div>
              <div className="org-node-media">
                <img
                  src={imgEkkalak}
                  alt="คุณเอกลักษณ์ กันยวม"
                  width="1000"
                  height="600"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="org-node-body">
                <div className="org-node-role">Creative, Storyboard &amp; Casting Lead</div>
                <div className="org-node-major">หลักสูตรบริหารธุรกิจบัณฑิต สาขาวิชาการตลาด</div>
                <p className="org-node-summary">
                  คิดคอนเทนต์ วางโครงเรื่อง เขียน Storyboard รายฉาก พร้อมวางตัว ประสานงานคนมาแสดง และนัดหมายคิวถ่ายทำ
                </p>
              </div>
            </a>

            <a href="#member-naruebet" className="org-node">
              <div className="org-node-top">
                <span className="org-node-code">UNIT 02 • LEAD DIRECTOR &amp; MAIN EDIT</span>
                <span>Lead Director • Lead Edit</span>
              </div>
              <div className="org-node-media">
                <img
                  src={imgNaruebet}
                  alt="คุณนฤเบศ ปริญญานันทการ"
                  width="1000"
                  height="600"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="org-node-body">
                <div className="org-node-role">Lead Film Director &amp; Lead Video Editor</div>
                <div className="org-node-major">หลักสูตรนิเทศศาสตรบัณฑิต สาขาวิชานวัตกรรมการออกแบบสื่อและการผลิตสื่อ</div>
                <p className="org-node-summary">
                  รับหน้าที่กำกับหลักหน้าเซ็ตควบคุมการแสดงและภาพรวมทุกฉาก พร้อมเป็นมือตัดต่อวิดีโอหลัก (Lead Editor) จนจบสมบูรณ์
                </p>
              </div>
            </a>

            <a href="#member-phanuphong" className="org-node">
              <div className="org-node-top">
                <span className="org-node-code">UNIT 03 • FILMING &amp; BACKUP EDIT</span>
                <span>Gear • Shoot • Backup Edit</span>
              </div>
              <div className="org-node-media">
                <img
                  src={imgPhanuphong}
                  alt="คุณภานุพงศ์ เศษวงศ์ (เอิร์ธ)"
                  width="1000"
                  height="600"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="org-node-body">
                <div className="org-node-role">Gear, Lead Cinematographer &amp; Backup Editor</div>
                <div className="org-node-major">หลักสูตรวิทยาศาสตรบัณฑิต สาขาวิชาเทคโนโลยีสารสนเทศ</div>
                <p className="org-node-summary">
                  ดูแลเตรียมอุปกรณ์และสถานที่ รับผิดชอบถ่ายทำหลักหน้ากอง จัดการไฟล์ฟุตเทจ และทำหน้าที่ฝ่ายตัดต่อวิดีโอรอง (Backup Editor)
                </p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>

    {/* SECTION 2: DETAILED ROLES BY ACADEMIC DISCIPLINE */}
    <section id="roles">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">ROLE SPECIFICATIONS &amp; DISCIPLINES</div>
          <h2 className="section-title">แจกแจงหน้าที่เชิงลึก<span>ตามสายวิชาชีพ</span></h2>
          <p className="section-desc">
            รายละเอียดขอบเขตความรับผิดชอบ มาตรฐานงาน และชิ้นงานส่งมอบ (Deliverables) ของสมาชิกทั้ง 5 ท่าน
            จัดวางสัดส่วนให้ไร้รอยต่อตั้งแต่คิดบท วางตัวนักแสดง กำกับ ถ่ายทำ ไปจนถึงตัดต่อหลัก/สำรอง และตรวจ QC
          </p>
        </div>

        {/* DIVISION A: QA & PORTFOLIO AUDIT */}
        <div className="division-group">
          <div className="division-heading">
            <div className="division-heading-left">
              <span className="division-num">DIV 01</span>
              <div>
                <h3 className="division-title">ฝ่ายกำกับมาตรฐานก่อนโพสต์ &amp; วิเคราะห์ข้อมูลสถิติหลังใช้งาน (Pre-Publish QA &amp; Post-Publish Analytics)</h3>
                <p className="division-sub">แบ่งบทบาทชัดเจนระหว่างการตรวจความพร้อมก่อนโพสต์/ก่อนนำวิดีโอไปใช้งานจริง และการเก็บข้อมูลสถิติหลังโพสต์เพื่อนำกลับมาฟีดแบคพัฒนาทีม</p>
              </div>
            </div>
          </div>

          <div className="profile-grid-2">
            {/* 1. คุณอัจฉรา */}
            <article className="member-card" id="member-atchara">
              <div className="member-portrait-wrap">
                <img
                  src={imgAtchara}
                  alt="คุณอัจฉรา โคตรก่ำ - Head of Content Marketing"
                  width="1000"
                  height="600"
                  loading="lazy"
                  decoding="async"
                />
                <span className="stage-badge">Pre-Publish Marketing QA</span>
              </div>
              <div className="member-content">
                <div className="member-header">
                  <div className="member-name-row">
                    <h4 className="member-name">คุณอัจฉรา โคตรก่ำ</h4>
                    <span className="member-nickname">Head of Content Marketing</span>
                  </div>
                  <p className="member-video-role">หัวหน้าฝ่ายตรวจสอบความพร้อมและมาตรฐานเนื้อหาก่อนโพสต์/ก่อนใช้งาน</p>
                </div>

                <div className="discipline-box">
                  <div className="discipline-label">สายวิชา / ความเชี่ยวชาญเฉพาะทาง</div>
                  <div className="discipline-value">การตลาด • กลยุทธ์คอนเทนต์มาร์เก็ตติ้ง การสื่อสารแบรนด์ และการตรวจความพร้อมก่อนเผยแพร่ (Marketing &amp; Pre-Publish QA)</div>
                </div>

                <div>
                  <div className="duty-section-title">ขอบเขตหน้าที่ความรับผิดชอบเชิงลึก</div>
                  <ul className="duty-list">
                    <li>
                      <strong>ตรวจสอบความพร้อมก่อนโพสต์และก่อนนำวิดีโอไปใช้งานจริง (Pre-Publish Gate):</strong>
                      กลั่นกรองวิดีโอทุกชิ้นก่อนปล่อยลงแพลตฟอร์มหรือส่งมอบบริษัทลูกค้า ให้สื่อสารตรงตามอัตลักษณ์แบรนด์ (Brand Identity &amp; Tone of Voice) และเป้าหมายทางการตลาด
                    </li>
                    <li>
                      <strong>Script-to-Final Pre-Launch Audit:</strong>
                      เทียบเคียงความครบถ้วนของประเด็นสำคัญ (Key Message) และจุดขายทางการตลาดตั้งแต่โครงเรื่อง สตอรี่บอร์ด ไปจนถึงงานตัดต่อ Rough Cut และ Final Cut
                    </li>
                    <li>
                      <strong>Editorial, Platform &amp; Compliance Check:</strong>
                      ตรวจสอบความถูกต้องของภาษา วลีโฆษณา ซับไตเติล กราฟิก Safe Zone แคปชันประกอบ และข้อกำหนดทางกฎหมายโฆษณาเฉพาะกลุ่มธุรกิจ (เช่น คลินิก สุขภาพ ความงาม) ก่อนกดเผยแพร่
                    </li>
                    <li>
                      <strong>Pre-Release Revision &amp; Sign-off:</strong>
                      สรุปรายงานข้อแก้ไขให้ทีมตัดต่อปรับแก้จนสมบูรณ์ 100% ก่อนอนุมัตินำวิดีโอไปโพสต์หรือยิงโฆษณาจริง
                    </li>
                  </ul>
                </div>

                <div className="deliverables-wrap">
                  <div className="deliverables-label">ผลงานส่งมอบหลัก (Key Deliverables)</div>
                  <div className="tag-row">
                    <span className="tag">Pre-Publish QA Checklist</span>
                    <span className="tag">Marketing &amp; Brand Approval</span>
                    <span className="tag">Copy &amp; Compliance Audit</span>
                    <span className="tag">Go-Live Sign-off</span>
                  </div>
                  <div className="card-btn-group">
                    <a href="#example-atchara" className="card-sample-link">ดูภาพประกอบ &amp; ตัวอย่างงานจริง ↓</a>
                    <button type="button" className="card-action-btn" onClick={() => openMemberModal("atchara")}>ดู KPIs รายตำแหน่ง</button>
                  </div>
                </div>
              </div>
            </article>

            {/* 2. คุณฐานิตา */}
            <article className="member-card" id="member-thanita">
              <div className="member-portrait-wrap">
                <img
                  src={imgThanita}
                  alt="คุณฐานิตา กิจศิริ - Head of Digital Marketing & Data"
                  width="1000"
                  height="600"
                  loading="lazy"
                  decoding="async"
                />
                <span className="stage-badge">Post-Publish Data &amp; Feedback</span>
              </div>
              <div className="member-content">
                <div className="member-header">
                  <div className="member-name-row">
                    <h4 className="member-name">คุณฐานิตา กิจศิริ</h4>
                    <span className="member-nickname">Head of Digital Marketing &amp; Data</span>
                  </div>
                  <p className="member-video-role">หัวหน้าฝ่ายวิเคราะห์ข้อมูล สถิติหลังการโพสต์ และส่งฟีดแบคพัฒนาผลงาน</p>
                </div>

                <div className="discipline-box">
                  <div className="discipline-label">สายวิชา / ความเชี่ยวชาญเฉพาะทาง</div>
                  <div className="discipline-value">หลักสูตรวิศวกรรมศาสตรบัณฑิต สาขาวิชาวิศวกรรมอุตสาหการ (Industrial Engineering)<br /><span className="vts-discipline-note">ประยุกต์หลักวิศวกรรมด้านการวิเคราะห์ข้อมูลเชิงสถิติ ระบบวัดผลคุณภาพ (Systematic QA/QC) และการปรับปรุงกระบวนการ มาติดตามผลลัพธ์หลังโพสต์และสรุปฟีดแบคให้ทีมอย่างเป็นระบบ</span></div>
                </div>

                <div>
                  <div className="duty-section-title">ขอบเขตหน้าที่ความรับผิดชอบเชิงลึก</div>
                  <ul className="duty-list">
                    <li>
                      <strong>ติดตามข้อมูลและสถิติหลังการโพสต์ / หลังนำวิดีโอไปใช้งานจริง:</strong>
                      เก็บข้อมูลประสิทธิภาพจริงจากทุกแพลตฟอร์มหลังเผยแพร่ (TikTok, Reels, YouTube, Paid Ads) ทั้ง Hook Rate 3 วินาทีแรก, Watch Time, Drop-off Point, CTR และยอด Conversion
                    </li>
                    <li>
                      <strong>Post-Campaign &amp; Competitor Benchmark Analysis:</strong>
                      เปรียบเทียบตัวเลขผลลัพธ์จริงของวิดีโอบริษัทลูกค้ากับค่ามาตรฐานอุตสาหกรรม แคมเปญก่อนหน้า และคู่แข่ง เพื่อระบุจุดแข็งและจุดที่ต้องปรับปรุง
                    </li>
                    <li>
                      <strong>Actionable Data Feedback Loop:</strong>
                      สรุป Insight เชิงตัวเลขเป็นข้อเสนอแนะที่นำไปใช้ได้จริง ส่งฟีดแบคกลับให้ฝ่ายการตลาด (คุณอัจฉรา), ทีมคิดบท (คุณเอกลักษณ์), และทีมกำกับ/ตัดต่อ (คุณนฤเบศ &amp; คุณภานุพงศ์)
                    </li>
                    <li>
                      <strong>Continuous Optimization Tracking:</strong>
                      ติดตามผลหลังการปรับแก้สูตรการเปิดคลิป จังหวะตัดต่อ และ CTA ในคลิปชุดถัดไป เพื่อให้ประสิทธิภาพการตลาดเติบโตต่อเนื่องทุกเดือน
                    </li>
                  </ul>
                </div>

                <div className="deliverables-wrap">
                  <div className="deliverables-label">ผลงานส่งมอบหลัก (Key Deliverables)</div>
                  <div className="tag-row">
                    <span className="tag">Post-Publish Analytics Report</span>
                    <span className="tag">Retention &amp; Hook Breakdown</span>
                    <span className="tag">Competitor Benchmark</span>
                    <span className="tag">Actionable Team Feedback</span>
                  </div>
                  <div className="card-btn-group">
                    <a href="#example-thanita" className="card-sample-link">ดูภาพประกอบ &amp; ตัวอย่างงานจริง ↓</a>
                    <button type="button" className="card-action-btn" onClick={() => openMemberModal("thanita")}>ดู KPIs รายตำแหน่ง</button>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>

        {/* DIVISION B: PRE-PRODUCTION, DIRECTION, FILMING & POST-PRODUCTION */}
        <div className="division-group">
          <div className="division-heading">
            <div className="division-heading-left">
              <span className="division-num">DIV 02</span>
              <div>
                <h3 className="division-title">ฝ่ายสร้างสรรค์แคสติ้ง กำกับกองถ่าย และถ่ายทำ-ตัดต่อครบวงจร (Pre-Production, Production &amp; Post-Production)</h3>
                <p className="division-sub">เชื่อมโยงงานคิดบท/วางตัวนักแสดง สู่การกำกับหน้าเซ็ต ถ่ายทำหลัก และระบบตัดต่อหลักควบคู่ตัดต่อสำรอง</p>
              </div>
            </div>
          </div>

          <div className="profile-grid-3">
            {/* 3. คุณเอกลักษณ์ */}
            <article className="member-card" id="member-ekkalak">
              <div className="member-portrait-wrap">
                <img
                  src={imgEkkalak}
                  alt="คุณเอกลักษณ์ กันยวม - Graphic Design"
                  width="1000"
                  height="600"
                  loading="lazy"
                  decoding="async"
                />
                <span className="stage-badge">Story • Storyboard • Casting</span>
              </div>
              <div className="member-content">
                <div className="member-header">
                  <div className="member-name-row">
                    <h4 className="member-name">คุณเอกลักษณ์ กันยวม</h4>
                    <span className="member-nickname">Creative &amp; Casting Lead</span>
                  </div>
                  <p className="member-video-role">ฝ่ายพัฒนาคอนเทนต์ สตอรี่บอร์ด และวางตัวประสานงานนักแสดง</p>
                </div>

                <div className="discipline-box">
                  <div className="discipline-label">สายวิชา / ความเชี่ยวชาญเฉพาะทาง</div>
                  <div className="discipline-value">หลักสูตรบริหารธุรกิจบัณฑิต สาขาวิชาการตลาด<br /><span className="vts-discipline-note">ประยุกต์อินไซต์การตลาดและกลุ่มเป้าหมาย มาวางเส้นเรื่อง เขียน Storyboard และวางตัวนักแสดงให้ตอบโจทย์ยอดขายแบรนด์</span></div>
                </div>

                <div>
                  <div className="duty-section-title">ขอบเขตหน้าที่ความรับผิดชอบเชิงลึก</div>
                  <ul className="duty-list">
                    <li>
                      <strong>คิดคอนเทนต์และวางโครงเรื่อง-เส้นเรื่อง (Concept &amp; Plotline):</strong>
                      พัฒนาไอเดียวิดีโอ กำหนดเส้นเรื่อง (Storyline) จุดเปิดคลิป (Hook) บทพูด/สคริปต์ และบทสรุปให้ตอบโจทย์แบรนด์
                    </li>
                    <li>
                      <strong>เขียน Storyboard ออกมาเป็นรายฉาก (Scene-by-Scene Storyboard):</strong>
                      วาดภาพลำดับซีนทุกฉาก ระบุขนาดภาพ มุมกล้อง การเคลื่อนกล้อง และมู้ดโทนให้ผู้กำกับและตากล้องเห็นภาพตรงกัน 100%
                    </li>
                    <li>
                      <strong>วางตัวและประสานงานคนมาแสดง (Talent Casting &amp; Coordination):</strong>
                      เป็นผู้วางคาแรกเตอร์ คัดเลือกและติดต่อประสานงานนักแสดง พรีเซนเตอร์ หรือคนที่จะเข้าฉากให้ตรงกับบทที่เขียนไว้โดยตรง
                    </li>
                    <li>
                      <strong>นัดหมายคิวนักแสดง (Booking &amp; Call Schedule):</strong>
                      จัดตารางนัดหมายวัน-เวลา สถานที่ เสื้อผ้าหน้าผม และส่งบทให้นักแสดงเตรียมตัวล่วงหน้าอย่างเป็นระบบก่อนวันออกกอง
                    </li>
                  </ul>
                </div>

                <div className="deliverables-wrap">
                  <div className="deliverables-label">ผลงานส่งมอบหลัก (Key Deliverables)</div>
                  <div className="tag-row">
                    <span className="tag">Concept &amp; Shooting Script</span>
                    <span className="tag">Scene-by-Scene Storyboard</span>
                    <span className="tag">Talent Casting Selection</span>
                    <span className="tag">Actor Booking Schedule</span>
                  </div>
                  <div className="card-btn-group">
                    <a href="#example-ekkalak" className="card-sample-link">ดูภาพประกอบ &amp; ตัวอย่างงานจริง ↓</a>
                    <button type="button" className="card-action-btn" onClick={() => openMemberModal("ekkalak")}>ดู KPIs รายตำแหน่ง</button>
                  </div>
                </div>
              </div>
            </article>

            {/* 4. คุณนฤเบศ */}
            <article className="member-card" id="member-naruebet">
              <div className="member-portrait-wrap">
                <img
                  src={imgNaruebet}
                  alt="คุณนฤเบศ ปริญญานันทการ - Lead Director & Lead Editor"
                  width="1000"
                  height="600"
                  loading="lazy"
                  decoding="async"
                />
                <span className="stage-badge">Lead Director • Lead Editor</span>
              </div>
              <div className="member-content">
                <div className="member-header">
                  <div className="member-name-row">
                    <h4 className="member-name">คุณนฤเบศ ปริญญานันทการ</h4>
                    <span className="member-nickname">Head of Graphic Design</span>
                  </div>
                  <p className="member-video-role">ผู้กำกับหลักและฝ่ายตัดต่อวิดีโอหลัก (Lead Director &amp; Lead Video Editor)</p>
                </div>

                <div className="discipline-box">
                  <div className="discipline-label">สายวิชา / ความเชี่ยวชาญเฉพาะทาง</div>
                  <div className="discipline-value">หลักสูตรนิเทศศาสตรบัณฑิต สาขาวิชานวัตกรรมการออกแบบสื่อและการผลิตสื่อ<br /><span className="vts-discipline-note">ใช้ความเชี่ยวชาญตรงสายนิเทศศาสตร์และการผลิตสื่อ คุมการกำกับหลักหน้ากองและเป็นมือตัดต่อวิดีโอหลัก คุมจังหวะ อารมณ์ภาพ และเกรดสีให้เป็นหนึ่งเดียวตั้งแต่หน้าเซ็ตจนจบไฟล์ Master</span></div>
                </div>

                <div>
                  <div className="duty-section-title">ขอบเขตหน้าที่ความรับผิดชอบเชิงลึก</div>
                  <ul className="duty-list">
                    <li>
                      <strong>ตีความบทและวางแผนการกำกับหลัก (Lead Director's Breakdown):</strong>
                      ศึกษาบทและ Storyboard จากคุณเอกลักษณ์ เพื่อวางดีไซน์การแสดง จังหวะอารมณ์ และองค์ประกอบศิลป์ในแต่ละฉาก
                    </li>
                    <li>
                      <strong>กำกับการแสดงและควบคุมหน้ากอง (Lead On-Set Directing):</strong>
                      บรีฟอารมณ์และจังหวะรับ-ส่งบทของนักแสดงหน้าเซ็ต กำกับบล็อกกิ้ง (Blocking) คัดเลือกเทคที่ดีที่สุด (Selected Takes) และตรวจมอนิเตอร์ร่วมกับตากล้องหลัก (คุณภานุพงศ์)
                    </li>
                    <li>
                      <strong>ตัดต่อวิดีโอหลัก (Lead Video Editor):</strong>
                      เป็นมือตัดต่อหลักประจำทีม นำฟุตเทจที่กำกับมาลำดับภาพ (Assembly &amp; Fine Cut) คุมจังหวะการเล่าเรื่องให้ตรงวิสัยทัศน์ผู้กำกับ 100%
                    </li>
                    <li>
                      <strong>กราฟิก เกรดสี และผสมเสียงสมบูรณ์ (Motion, Color &amp; Sound Mastering):</strong>
                      ใส่ซับไตเติล โมชันกราฟิก ปรับโทนสีภาพ (Color Grading) มิกซ์เสียงพูด/ดนตรี/ซาวด์เอฟเฟกต์ และส่งไฟล์ Master ให้คุณอัจฉราตรวจก่อนโพสต์
                    </li>
                  </ul>
                </div>

                <div className="deliverables-wrap">
                  <div className="deliverables-label">ผลงานส่งมอบหลัก (Key Deliverables)</div>
                  <div className="tag-row">
                    <span className="tag">Lead On-Set Directing</span>
                    <span className="tag">Director's Selected Takes</span>
                    <span className="tag">Lead Video Editing</span>
                    <span className="tag">Color, Graphics &amp; Audio Master</span>
                  </div>
                  <div className="card-btn-group">
                    <a href="#example-naruebet" className="card-sample-link">ดูภาพประกอบ &amp; ตัวอย่างงานจริง ↓</a>
                    <button type="button" className="card-action-btn" onClick={() => openMemberModal("naruebet")}>ดู KPIs รายตำแหน่ง</button>
                  </div>
                </div>
              </div>
            </article>

            {/* 5. คุณภานุพงศ์ (เอิร์ธ) */}
            <article className="member-card" id="member-phanuphong">
              <div className="member-portrait-wrap">
                <img
                  src={imgPhanuphong}
                  alt="คุณภานุพงศ์ เศษวงศ์ (เอิร์ธ) - Graphic Designer & Media Producer"
                  width="1000"
                  height="600"
                  loading="lazy"
                  decoding="async"
                />
                <span className="stage-badge">Gear • Lead Camera • Backup Editor</span>
              </div>
              <div className="member-content">
                <div className="member-header">
                  <div className="member-name-row">
                    <h4 className="member-name">คุณภานุพงศ์ เศษวงศ์ (เอิร์ธ)</h4>
                    <span className="member-nickname">Graphic Designer &amp; Media Producer</span>
                  </div>
                  <p className="member-video-role">ผู้ดูแลอุปกรณ์ ถ่ายทำหลัก และฝ่ายตัดต่อวิดีโอรอง (Gear, Cinematographer &amp; Backup Editor)</p>
                </div>

                <div className="discipline-box">
                  <div className="discipline-label">สายวิชา / ความเชี่ยวชาญเฉพาะทาง</div>
                  <div className="discipline-value">หลักสูตรวิทยาศาสตรบัณฑิต สาขาวิชาเทคโนโลยีสารสนเทศ<br /><span className="vts-discipline-note">ประยุกต์ทักษะระบบเทคโนโลยี ฮาร์ดแวร์กล้อง-ไฟ-เสียง การจัดการไฟล์ข้อมูลฟุตเทจ (Data Workflow) ถ่ายทำดิจิทัล และซอฟต์แวร์ตัดต่อวิดีโอรอง</span></div>
                </div>

                <div>
                  <div className="duty-section-title">ขอบเขตหน้าที่ความรับผิดชอบเชิงลึก</div>
                  <ul className="duty-list">
                    <li>
                      <strong>เตรียมอุปกรณ์ทั้งหมดและประสานสถานที่ (Gear &amp; Location Prep):</strong>
                      จัดเตรียมกล้อง เลนส์ ชุดไฟ ไมโครโฟน กิมบอล แบตเตอรี่ เมมโมรี่การ์ดครบเซ็ต และประสานงานความพร้อมสถานที่ถ่ายทำ
                    </li>
                    <li>
                      <strong>ถ่ายทำหลักหน้ากอง (Lead Cinematographer / Videographer):</strong>
                      รับผิดชอบเป็นตากล้องหลัก เซ็ตอัปแสง (Lighting) จัดเฟรมภาพ เคลื่อนกล้อง และควบคุมคุณภาพเสียงบันทึกจริงในทุกซีนร่วมกับผู้กำกับหลัก (คุณนฤเบศ)
                    </li>
                    <li>
                      <strong>จัดการและสำรองไฟล์ฟุตเทจ (DIT &amp; Footage Backup):</strong>
                      จัดระเบียบไฟล์วิดีโอ/เสียงต้นฉบับ สำรองข้อมูลอย่างปลอดภัย และส่งต่อไฟล์พร้อมตัดให้คุณนฤเบศ (ตัดต่อหลัก) ทันทีหลังปิดกอง
                    </li>
                    <li>
                      <strong>ตัดต่อวิดีโอรอง (Backup Video Editor):</strong>
                      ทำหน้าที่เป็นมือตัดต่อรอง ช่วยตัดต่อขึ้นโครง (Rough Cut) ตัดคลิปเสริม/Teaser/งานด่วน หรือรับช่วงตัดต่อเสริมเมื่อคิวตัดต่อหลักของคุณนฤเบศมีปริมาณงานสูง
                    </li>
                  </ul>
                </div>

                <div className="deliverables-wrap">
                  <div className="deliverables-label">ผลงานส่งมอบหลัก (Key Deliverables)</div>
                  <div className="tag-row">
                    <span className="tag">Gear &amp; Location Setup</span>
                    <span className="tag">4K Principal Filming</span>
                    <span className="tag">Footage Data Backup</span>
                    <span className="tag">Backup Video Editing</span>
                  </div>
                  <div className="card-btn-group">
                    <a href="#example-phanuphong" className="card-sample-link">ดูภาพประกอบ &amp; ตัวอย่างงานจริง ↓</a>
                    <button type="button" className="card-action-btn" onClick={() => openMemberModal("phanuphong")}>ดู KPIs รายตำแหน่ง</button>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>

    {/* SECTION 2.5: REAL WORK EXAMPLES WITH VISUAL ILLUSTRATIONS */}
    <section id="work-examples">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">REAL WORK DELIVERABLE EXAMPLES</div>
          <h2 className="section-title">ตัวอย่างชิ้นงานจริง<span>และภาพประกอบรายตำแหน่ง</span></h2>
          <p className="section-desc">
            จำลองโปรเจกต์จริง <strong>“แคมเปญวิดีโอโฆษณาคลินิกสุขภาพ &amp; เวลเนส ความยาว 45 วินาที”</strong>
            เพื่อให้ทั้ง 5 ท่านเห็นภาพตรงกันทันทีว่างานในมือของแต่ละคนต้องทำอะไรและส่งต่ออย่างไร (คลิกที่ภาพเพื่อขยายขนาดใหญ่ได้)
          </p>
        </div>

        <div className="examples-stack">
          {/* EXAMPLE 1: คุณอัจฉรา */}
          <article className="example-card" id="example-atchara">
            <div className="example-visual">
              <button
                type="button"
                className="example-img-btn"
                onClick={() => openLightbox(imgExample1, "ตัวอย่างงาน คุณอัจฉรา — หน้าจอตรวจความพร้อมเนื้อหาและมาตรฐานแบรนด์ก่อนโพสต์ (Pre-Publish Marketing & Brand QA)")}
              >
                <img
                  src={imgExample1}
                  alt="ภาพประกอบตัวอย่างงานตรวจความพร้อมก่อนโพสต์และมาตรฐานแบรนด์โดยคุณอัจฉรา"
                  width="960"
                  height="540"
                  loading="lazy"
                />
                <span className="zoom-hint">🔍 คลิกขยายดูภาพตัวอย่าง</span>
              </button>
              <div className="example-caption-box">
                <img
                  src={imgAtchara}
                  alt="คุณอัจฉรา โคตรก่ำ"
                  className="example-mini-avatar"
                />
                <div className="example-caption-text">
                  <strong>คุณอัจฉรา โคตรก่ำ • ตรวจความพร้อมก่อนโพสต์ / ก่อนนำวิดีโอไปใช้ (สายการตลาด)</strong>
                  ปักหมุดตรวจคลิปที่ตัดต่อเสร็จตามวินาที (Timecode) เช็กจุดขายการตลาด คำโฆษณา ซับไตเติล สีแบรนด์ และความถูกต้องก่อนกดอนุมัติโพสต์จริง
                </div>
              </div>
            </div>

            <div className="example-doc">
              <div className="example-doc-header">
                <div>
                  <span className="example-doc-badge">SAMPLE OUTPUT 01 • PRE-PUBLISH MARKETING &amp; BRAND QA SHEET</span>
                  <h3 className="example-doc-title">ตัวอย่างใบตรวจรับความพร้อมก่อนโพสต์และก่อนนำวิดีโอไปใช้งานจริง</h3>
                  <p className="example-scenario">โจทย์จำลอง: ตรวจคลิปตัดต่อสมบูรณ์จากคุณนฤเบศ (ตัดต่อหลัก) หรือคุณภานุพงศ์ (ตัดต่อรอง) ก่อนนำไปโพสต์ลงช่องทางของบริษัทลูกค้า</p>
                </div>
              </div>

              <div className="sample-sheet">
                <div className="sheet-row">
                  <span className="sheet-key">00:00 – 00:03</span>
                  <div className="sheet-val">
                    <strong>ตรวจคำพาดหัวเปิดคลิป &amp; ข้อกฎหมายโฆษณา (ก่อนโพสต์):</strong>
                    ปรับข้อความบนจอจาก <em>“เห็นผลถาวร 100% ทันที”</em> เป็น <em>“ดูแลฟื้นฟูผิวอย่างตรงจุดโดยทีมผู้เชี่ยวชาญ”</em>
                    เพื่อไม่ให้ผิดเกณฑ์โฆษณาคลินิกและรักษาภาพลักษณ์แบรนด์หรู <span className="status-pill-ok">✓ แก้ไขผ่าน</span>
                  </div>
                </div>
                <div className="sheet-row">
                  <span className="sheet-key">00:15 – 00:28</span>
                  <div className="sheet-val">
                    <strong>ตรวจ Key Message การตลาด &amp; Brand CI:</strong>
                    บทพูดพรีเซนเตอร์สื่อสารจุดขายบริการครบ 3 ข้อตรงตาม Brief การตลาดของลูกค้า โทนสีป้ายชื่อบริการตรงค่าสีแบรนด์ (Gold &amp; Cream) <span className="status-pill-ok">✓ ตรงมาตรฐาน</span>
                  </div>
                </div>
                <div className="sheet-row">
                  <span className="sheet-key">00:40 – 00:45</span>
                  <div className="sheet-val">
                    <strong>ตรวจตัวสะกด Subtitle, แคปชัน &amp; End Card ก่อนเผยแพร่:</strong>
                    เช็กชื่อบริษัท โลโก้ เบอร์ติดต่อ Safe Zone และโปรโมชันท้ายคลิปสะกดถูกต้อง 100% ไม่มีคำตกหล่น → <strong>ลงนามอนุมัติพร้อมโพสต์/ใช้งานจริง (Approved)</strong>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* EXAMPLE 2: คุณฐานิตา */}
          <article className="example-card" id="example-thanita">
            <div className="example-visual">
              <button
                type="button"
                className="example-img-btn"
                onClick={() => openLightbox(imgExample2, "ตัวอย่างงาน คุณฐานิตา — แดชบอร์ดวิเคราะห์ข้อมูลและสถิติหลังการโพสต์/ใช้งานจริง เพื่อสรุปฟีดแบคกลับทีม")}
              >
                <img
                  src={imgExample2}
                  alt="ภาพประกอบตัวอย่างงานวิเคราะห์ข้อมูลและสถิติหลังโพสต์โดยคุณฐานิตา"
                  width="960"
                  height="540"
                  loading="lazy"
                />
                <span className="zoom-hint">🔍 คลิกขยายดูภาพตัวอย่าง</span>
              </button>
              <div className="example-caption-box">
                <img
                  src={imgThanita}
                  alt="คุณฐานิตา กิจศิริ"
                  className="example-mini-avatar"
                />
                <div className="example-caption-text">
                  <strong>คุณฐานิตา กิจศิริ • วิเคราะห์ข้อมูลและสถิติหลังโพสต์ / หลังใช้งานจริง &amp; ฟีดแบคทีม</strong>
                  เก็บตัวเลขสถิติหลังปล่อยคลิปลง TikTok / Reels / Ads วิเคราะห์กราฟคนดูหลุด (Drop-off) เทียบคู่แข่ง และสรุปฟีดแบคส่งกลับทีมเพื่อปรับปรุงคลิปรอบถัดไป
                </div>
              </div>
            </div>

            <div className="example-doc">
              <div className="example-doc-header">
                <div>
                  <span className="example-doc-badge">SAMPLE OUTPUT 02 • POST-PUBLISH ANALYTICS &amp; FEEDBACK REPORT</span>
                  <h3 className="example-doc-title">ตัวอย่างรายงานสถิติหลังการโพสต์/ใช้งานจริง และข้อเสนอแนะฟีดแบคกลับทีม</h3>
                  <p className="example-scenario">โจทย์จำลอง: สรุปผลลัพธ์จริงหลังโพสต์และยิงแอดคลิปแนวตั้ง 9:16 ครบ 7 วันบน TikTok / Reels / Facebook Ads</p>
                </div>
              </div>

              <div className="sample-sheet">
                <div className="sheet-row">
                  <span className="sheet-key">POST STATS</span>
                  <div className="sheet-val">
                    <strong>สถิติ Hook Rate &amp; Retention หลังโพสต์จริง (7 วัน):</strong>
                    อัตราหยุดดู 3 วินาทีแรก (Hook Rate) อยู่ที่ <strong>42%</strong> (สูงกว่าเกณฑ์คู่แข่ง 30%) แต่พบจุดคนปัดหนี (Drop-off) ที่วินาที 00:22 ช่วงอธิบายรายละเอียดเชิงเทคนิคยาวเกินไป
                  </div>
                </div>
                <div className="sheet-row">
                  <span className="sheet-key">CONVERSION</span>
                  <div className="sheet-val">
                    <strong>ผลลัพธ์การตลาด &amp; ต้นทุนต่อแชท (CTR / CPL):</strong>
                    คลิปสร้าง CTR <strong>2.8%</strong> และต้นทุนต่อแชทลดลง <strong>18%</strong> เทียบกับคลิปรอบก่อน ยืนยันว่ากลุ่มเป้าหมายตอบสนองดีกับ CTA <em>“ทักแชทรับสิทธิ์ประเมินฟรี 20 ท่านแรก”</em> <span className="status-pill-ok">✓ ผ่านเป้า KPI</span>
                  </div>
                </div>
                <div className="sheet-row">
                  <span className="sheet-key">TEAM FEEDBACK</span>
                  <div className="sheet-val">
                    <strong>สรุปฟีดแบคส่งกลับทีมผลิตสำหรับคลิปชุดถัดไป:</strong>
                    แจ้ง <strong>คุณอัจฉรา &amp; คุณเอกลักษณ์</strong> ให้คงโครงสร้างเปิดคลิป 3 วินาทีเดิมแต่กระชับช่วงกลางให้เหลือไม่เกิน 10 วินาที และแจ้ง <strong>คุณนฤเบศ</strong> เพิ่ม B-Roll สลับภาพทุก 2.5 วินาทีในช่วงกลางคลิป <span className="status-pill-ok">✓ ส่ง Feedback แล้ว</span>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* EXAMPLE 3: คุณเอกลักษณ์ */}
          <article className="example-card" id="example-ekkalak">
            <div className="example-visual">
              <button
                type="button"
                className="example-img-btn"
                onClick={() => openLightbox(imgExample3, "ตัวอย่างงาน คุณเอกลักษณ์ — แผ่นวาด Storyboard รายฉาก (Scene 01–04) คู่กับบอร์ดวางตัวและนัดคิวนักแสดง")}
              >
                <img
                  src={imgExample3}
                  alt="ภาพประกอบตัวอย่างงานเขียน Storyboard รายฉากและวางตัวนัดหมายนักแสดงโดยคุณเอกลักษณ์"
                  width="960"
                  height="540"
                  loading="lazy"
                />
                <span className="zoom-hint">🔍 คลิกขยายดูภาพตัวอย่าง</span>
              </button>
              <div className="example-caption-box">
                <img
                  src={imgEkkalak}
                  alt="คุณเอกลักษณ์ กันยวม"
                  className="example-mini-avatar"
                />
                <div className="example-caption-text">
                  <strong>คุณเอกลักษณ์ กันยวม • คิดคอนเทนต์ เขียน Storyboard &amp; วางตัวนัดนักแสดง</strong>
                  คิดเส้นเรื่อง วาด Storyboard แยกฉาก พร้อมเลือกวางตัวคนแสดง ติดต่อประสานงาน และล็อกคิวนัดหมายวันถ่ายให้ครบจบในต้นน้ำ
                </div>
              </div>
            </div>

            <div className="example-doc">
              <div className="example-doc-header">
                <div>
                  <span className="example-doc-badge">SAMPLE OUTPUT 03 • STORYBOARD &amp; TALENT BOOKING SHEET</span>
                  <h3 className="example-doc-title">ตัวอย่างใบวางเส้นเรื่อง Storyboard รายฉาก + ตารางวางตัวนัดนักแสดง</h3>
                  <p className="example-scenario">โจทย์จำลอง: วางเส้นเรื่อง 4 ฉาก พร้อมดีลนักแสดงนำและนัดเวลาเข้ากองให้พร้อมก่อนวันถ่าย</p>
                </div>
              </div>

              <div className="sample-sheet">
                <div className="sheet-row">
                  <span className="sheet-key">PLOT &amp; SCRIPT</span>
                  <div className="sheet-val">
                    <strong>คอนเทนต์ &amp; เส้นเรื่องหลัก:</strong>
                    เปิดปมความล้าของคนทำงานหนัก → พาเข้าโถงบริการระดับพรีเมียม → โชว์จุดเด่นขั้นตอนบริการระยะใกล้ → ปิดด้วยความมั่นใจและโปรโมชัน
                  </div>
                </div>
                <div className="sheet-row">
                  <span className="sheet-key">STORYBOARD</span>
                  <div className="sheet-val">
                    <strong>วาดแยกรายฉาก (Scene 01–04):</strong>
                    <code>Scene 01</code> Pan เปิดบรรยากาศ | <code>Scene 02</code> Close-Up เจาะสินค้า/บริการเด่น | <code>Scene 03</code> Dolly In รับอารมณ์พรีเซนเตอร์ | <code>Scene 04</code> เฟรมจบพร้อมพื้นที่วางโลโก้
                  </div>
                </div>
                <div className="sheet-row">
                  <span className="sheet-key">CAST &amp; BOOKING</span>
                  <div className="sheet-val">
                    <strong>วางตัว ประสานงานคนแสดง &amp; นัดหมายคิว:</strong>
                    เลือกนักแสดงลุคผู้บริหารรุ่นใหม่ที่ตรงกับภาพใน Storyboard ติดต่อตกลงคิว ส่งบทและเรฟเสื้อผ้าล่วงหน้า นัดหมายวันถ่าย <code>09:00 น.</code> แต่งหน้า / <code>10:30 น.</code> เข้าเซ็ต <span className="status-pill-ok">✓ คอนเฟิร์มคิว</span>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* EXAMPLE 4: คุณนฤเบศ */}
          <article className="example-card" id="example-naruebet">
            <div className="example-visual">
              <button
                type="button"
                className="example-img-btn"
                onClick={() => openLightbox(imgExample4, "ตัวอย่างงาน คุณนฤเบศ — จอมอนิเตอร์กำกับหลักหน้าเซ็ต (Lead Director) คู่กับสเตชันตัดต่อวิดีโอหลัก (Lead Edit)")}
              >
                <img
                  src={imgExample4}
                  alt="ภาพประกอบตัวอย่างงานกำกับหลักหน้ากองและตัดต่อวิดีโอหลักโดยคุณนฤเบศ"
                  width="960"
                  height="540"
                  loading="lazy"
                />
                <span className="zoom-hint">🔍 คลิกขยายดูภาพตัวอย่าง</span>
              </button>
              <div className="example-caption-box">
                <img
                  src={imgNaruebet}
                  alt="คุณนฤเบศ ปริญญานันทการ"
                  className="example-mini-avatar"
                />
                <div className="example-caption-text">
                  <strong>คุณนฤเบศ ปริญญานันทการ • กำกับหลักหน้ากองถ่าย &amp; ตัดต่อวิดีโอหลัก</strong>
                  คุมการแสดง มุมภาพ และคัดเทคหน้าเซ็ตทุกฉาก พร้อมนั่งแท่นมือตัดต่อวิดีโอหลัก (Lead Edit) เกรดสี ใส่กราฟิก และผสมเสียงจนจบไฟล์ Master
                </div>
              </div>
            </div>

            <div className="example-doc">
              <div className="example-doc-header">
                <div>
                  <span className="example-doc-badge">SAMPLE OUTPUT 04 • LEAD DIRECTING &amp; LEAD EDIT MASTER</span>
                  <h3 className="example-doc-title">ตัวอย่างบันทึกการกำกับหลักหน้ากอง และงานตัดต่อวิดีโอหลัก</h3>
                  <p className="example-scenario">โจทย์จำลอง: กำกับหลักหน้าเซ็ตตาม Storyboard ของคุณเอกลักษณ์ แล้วนำฟุตเทจกลับมาตัดต่อหลักส่งคุณอัจฉราตรวจก่อนโพสต์</p>
                </div>
              </div>

              <div className="sample-sheet">
                <div className="sheet-row">
                  <span className="sheet-key">LEAD DIRECT</span>
                  <div className="sheet-val">
                    <strong>กำกับการแสดง &amp; บล็อกกิ้งหลักหน้ากอง:</strong>
                    บรีฟอินเนอร์และจังหวะพูดให้นักแสดงดูเป็นธรรมชาติ กำหนดจังหวะเดินเข้าเฟรมให้สอดคล้องกับการเคลื่อนกล้องของคุณภานุพงศ์ (เอิร์ธ)
                  </div>
                </div>
                <div className="sheet-row">
                  <span className="sheet-key">TAKE SELECT</span>
                  <div className="sheet-val">
                    <strong>เช็กมอนิเตอร์ &amp; เคาะเทคที่ดีที่สุด:</strong>
                    ตรวจอารมณ์ภาพและเสียงหน้ามอนิเตอร์ จดล็อกเทคที่ผ่านทันที (เช่น <code>Scene 2 — Take 3 OK!</code>) เพื่อนำเข้าสู่ไทม์ไลน์ตัดต่อหลักได้แม่นยำ
                  </div>
                </div>
                <div className="sheet-row">
                  <span className="sheet-key">LEAD EDITING</span>
                  <div className="sheet-val">
                    <strong>ตัดต่อวิดีโอหลัก (Lead Post-Production):</strong>
                    เรียงลำดับภาพตามเทคที่เลือก ตัดจังหวะกระชับ ใส่ซับไตเติล/โมชันกราฟิก เกรดสีโทนพรีเมียม ผสมเสียงดนตรีและเอฟเฟกต์ ส่งไฟล์ Master ให้คุณอัจฉราตรวจก่อนโพสต์ <span className="status-pill-ok">✓ Master Ready</span>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* EXAMPLE 5: คุณภานุพงศ์ (เอิร์ธ) */}
          <article className="example-card" id="example-phanuphong">
            <div className="example-visual">
              <button
                type="button"
                className="example-img-btn"
                onClick={() => openLightbox(imgExample5, "ตัวอย่างงาน คุณภานุพงศ์ (เอิร์ธ) — ชุดอุปกรณ์และกล้องถ่ายทำหลัก (Camera & Gear) คู่กับงานตัดต่อรอง (Backup Edit)")}
              >
                <img
                  src={imgExample5}
                  alt="ภาพประกอบตัวอย่างงานเตรียมอุปกรณ์ ถ่ายทำหลัก และตัดต่อรองโดยคุณภานุพงศ์ (เอิร์ธ)"
                  width="960"
                  height="540"
                  loading="lazy"
                />
                <span className="zoom-hint">🔍 คลิกขยายดูภาพตัวอย่าง</span>
              </button>
              <div className="example-caption-box">
                <img
                  src={imgPhanuphong}
                  alt="คุณภานุพงศ์ เศษวงศ์ (เอิร์ธ)"
                  className="example-mini-avatar"
                />
                <div className="example-caption-text">
                  <strong>คุณภานุพงศ์ เศษวงศ์ (เอิร์ธ) • เตรียมอุปกรณ์ ถ่ายทำหลัก &amp; ตัดต่อวิดีโอรอง</strong>
                  ดูแลจัดเซ็ตอุปกรณ์กล้อง-ไฟ-เสียง ถ่ายทำหลักหน้าเซ็ต สำรองฟุตเทจ และทำหน้าที่มือตัดต่อรอง (Backup Edit) ซัพพอร์ตงานด่วน/คลิปเสริมเมื่อคิวตัดต่อหลักแน่น
                </div>
              </div>
            </div>

            <div className="example-doc">
              <div className="example-doc-header">
                <div>
                  <span className="example-doc-badge">SAMPLE OUTPUT 05 • GEAR, PRINCIPAL SHOOT &amp; BACKUP EDIT LOG</span>
                  <h3 className="example-doc-title">ตัวอย่างงานเตรียมอุปกรณ์ ถ่ายทำหลัก และงานตัดต่อวิดีโอรอง</h3>
                  <p className="example-scenario">โจทย์จำลอง: เซ็ตอุปกรณ์ออกกอง ถ่ายทำฟุตเทจ 4K ทุกซีน โอนไฟล์ส่งตัดต่อหลัก และช่วยตัดต่อรองช่วงคิวงานแน่น</p>
                </div>
              </div>

              <div className="sample-sheet">
                <div className="sheet-row">
                  <span className="sheet-key">GEAR &amp; SETUP</span>
                  <div className="sheet-val">
                    <strong>เตรียมอุปกรณ์ทั้งหมด &amp; สถานที่:</strong>
                    จัดชุดกล้อง Cinema 4K เลนส์ 24/50/85mm กิมบอล ไฟ Softbox Key/Fill ไมค์ไวเลส 2 ชุด แบตเตอรี่ การ์ดบันทึกภาพ และประสานจุดตั้งไฟหน้างานครบ 100%
                  </div>
                </div>
                <div className="sheet-row">
                  <span className="sheet-key">MAIN SHOOTING</span>
                  <div className="sheet-val">
                    <strong>ถ่ายทำหลักหน้ากอง &amp; สำรองข้อมูล (Lead Camera &amp; DIT):</strong>
                    เป็นตากล้องหลักถ่ายทำทุกฉาก คุมแสง มุมกล้อง การเคลื่อนกล้อง Pan / Dolly In เช็กคลื่นเสียงพูดคมชัดร่วมกับผู้กำกับหลัก (คุณนฤเบศ) และสำรองฟุตเทจส่งต่อครบถ้วน
                  </div>
                </div>
                <div className="sheet-row">
                  <span className="sheet-key">BACKUP EDIT</span>
                  <div className="sheet-val">
                    <strong>งานตัดต่อวิดีโอรอง (Sub / Backup Editor):</strong>
                    เมื่อคิวตัดต่อหลักของคุณนฤเบศมีหลายโปรเจกต์ชนกัน คุณเอิร์ธรับหน้าที่ขึ้นโครง Rough Cut หรือตัดคลิปย่อย Teaser 15 วินาทีเสริมทันที ไม่ให้งานส่งลูกค้าล่าช้า <span className="status-pill-ok">✓ พร้อมซัพพอร์ต</span>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    {/* SECTION 3: END-TO-END WORKFLOW */}
    <section id="workflow">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">END-TO-END PRODUCTION PIPELINE</div>
          <h2 className="section-title">ลำดับขั้นตอน<span>การส่งต่องานในทีม</span></h2>
          <p className="section-desc">
            กระบวนการทำงานมาตรฐานครบวงจร 6 ขั้นตอน ตั้งแต่คิดเรื่องและนัดนักแสดง ออกกอง ตัดต่อหลัก/รอง ตรวจความพร้อมก่อนโพสต์ ไปจนถึงวัดผลสถิติหลังโพสต์แล้วส่งฟีดแบคกลับมาพัฒนาคลิปรอบถัดไป
          </p>
        </div>

        <div className="workflow-track">
          <div className="workflow-step">
            <div className="step-number"><span>STEP 01</span><span>→</span></div>
            <h3 className="step-title">คิดคอนเทนต์ เส้นเรื่อง &amp; Storyboard</h3>
            <div className="step-owner">ผู้รับผิดชอบหลัก: คุณเอกลักษณ์</div>
            <p className="step-detail">
              รับโจทย์การตลาด (จากคุณอัจฉรา) และ Insight สถิติรอบก่อน (จากคุณฐานิตา) มาพัฒนาเส้นเรื่องและวาด Storyboard แยกรายฉากครบถ้วน
            </p>
          </div>

          <div className="workflow-step">
            <div className="step-number"><span>STEP 02</span><span>→</span></div>
            <h3 className="step-title">วางตัวนัดนักแสดง &amp; เตรียมอุปกรณ์</h3>
            <div className="step-owner">คุณเอกลักษณ์ &amp; คุณภานุพงศ์ (เอิร์ธ)</div>
            <p className="step-detail">
              <strong>คุณเอกลักษณ์</strong> วางตัว ประสานคนมาแสดงและนัดหมายคิว ควบคู่กับ <strong>คุณภานุพงศ์ (เอิร์ธ)</strong> เตรียมอุปกรณ์ทั้งหมดและประสานสถานที่
            </p>
          </div>

          <div className="workflow-step">
            <div className="step-number"><span>STEP 03</span><span>→</span></div>
            <h3 className="step-title">กำกับหลักหน้ากอง &amp; ถ่ายทำหลัก</h3>
            <div className="step-owner">คุณนฤเบศ &amp; คุณภานุพงศ์ (เอิร์ธ)</div>
            <p className="step-detail">
              <strong>คุณนฤเบศ</strong> กำกับหลักหน้าเซ็ต คุมการแสดงและคัดเทค โดยมี <strong>คุณภานุพงศ์ (เอิร์ธ)</strong> เป็นตากล้องถ่ายทำหลัก จัดไฟ คุมเสียง และสำรองฟุตเทจ
            </p>
          </div>

          <div className="workflow-step">
            <div className="step-number"><span>STEP 04</span><span>→</span></div>
            <h3 className="step-title">ตัดต่อวิดีโอหลัก (&amp; ตัดต่อรอง)</h3>
            <div className="step-owner">หลัก: คุณนฤเบศ | รอง: คุณภานุพงศ์ (เอิร์ธ)</div>
            <p className="step-detail">
              <strong>คุณนฤเบศ</strong> ตัดต่อหลัก เกรดสี ใส่กราฟิก/ซับ/เสียงจนจบไฟล์ Master โดยมี <strong>คุณภานุพงศ์ (เอิร์ธ)</strong> เป็นมือตัดต่อรองช่วยซัพพอร์ตยามคิวงานแน่น
            </p>
          </div>

          <div className="workflow-step">
            <div className="step-number"><span>STEP 05</span><span>→</span></div>
            <h3 className="step-title">ตรวจความพร้อมก่อนโพสต์ / ก่อนใช้งาน</h3>
            <div className="step-owner">ผู้รับผิดชอบหลัก: คุณอัจฉรา (การตลาด)</div>
            <p className="step-detail">
              <strong>คุณอัจฉรา</strong> ตรวจคุณภาพเนื้อหา Key Message การตลาด ภาพลักษณ์แบรนด์ ซับไตเติล และข้อกฎหมายโฆษณา ก่อนอนุมัตินำวิดีโอไปโพสต์หรือใช้งานจริง
            </p>
          </div>

          <div className="workflow-step">
            <div className="step-number"><span>STEP 06</span><span>↺</span></div>
            <h3 className="step-title">เก็บข้อมูลสถิติหลังโพสต์ &amp; ส่งฟีดแบค</h3>
            <div className="step-owner">ผู้รับผิดชอบหลัก: คุณฐานิตา (Data)</div>
            <p className="step-detail">
              <strong>คุณฐานิตา</strong> ติดตามข้อมูลและสถิติจริงหลังการโพสต์/ใช้งาน (Hook, Retention, CTR, Conversion) แล้วสรุปฟีดแบคส่งกลับให้ทั้งทีมพัฒนาคลิปชุดถัดไป
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* SECTION 4: RACI MATRIX & KPI SUMMARY TABLE */}
    <section id="raci">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">GOVERNANCE, ACCOUNTABILITY &amp; KPIs</div>
          <h2 className="section-title">ตารางสัดส่วนความรับผิดชอบ <span>(RACI) &amp; ตาราง KPI</span></h2>
          <p className="section-desc">
            กำหนดเจ้าภาพหลัก ผู้สนับสนุนสำรอง ผู้อนุมัติก่อนโพสต์ ผู้วิเคราะห์สถิติหลังโพสต์ และตัวชี้วัดผลงาน (KPI) ของแต่ละตำแหน่งอย่างชัดเจน
          </p>
        </div>

        <div className="table-card">
          <div className="table-scroll">
            <table className="raci-table">
              <thead>
                <tr>
                  <th scope="col">ภารกิจหลักในกระบวนการผลิตวิดีโอ</th>
                  <th scope="col" className="center">คุณอัจฉรา<br /><small>(Pre-Publish / การตลาด)</small></th>
                  <th scope="col" className="center">คุณฐานิตา<br /><small>(Post-Publish / Data)</small></th>
                  <th scope="col" className="center">คุณเอกลักษณ์<br /><small>(Story &amp; Casting)</small></th>
                  <th scope="col" className="center">คุณนฤเบศ<br /><small>(กำกับหลัก &amp; ตัดต่อหลัก)</small></th>
                  <th scope="col" className="center">คุณภานุพงศ์ (เอิร์ธ)<br /><small>(อุปกรณ์ ถ่ายหลัก &amp; ตัดต่อรอง)</small></th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">1. คิดคอนเทนต์ วางโครงเรื่อง เส้นเรื่อง และเขียน Storyboard รายฉาก</th>
                  <td className="center"><span className="raci-badge raci-a">A</span></td>
                  <td className="center"><span className="raci-badge raci-c">C</span></td>
                  <td className="center"><span className="raci-badge raci-r">R</span></td>
                  <td className="center"><span className="raci-badge raci-c">C</span></td>
                  <td className="center"><span className="raci-i">I</span></td>
                </tr>
                <tr>
                  <th scope="row">2. วางตัวนักแสดง ประสานงานคนมาแสดง และนัดหมายคิวถ่ายทำ</th>
                  <td className="center"><span className="raci-badge raci-c">C</span></td>
                  <td className="center"><span className="raci-i">I</span></td>
                  <td className="center"><span className="raci-badge raci-r">R</span></td>
                  <td className="center"><span className="raci-badge raci-c">C</span></td>
                  <td className="center"><span className="raci-i">I</span></td>
                </tr>
                <tr>
                  <th scope="row">3. เตรียมอุปกรณ์ทั้งหมด ประสานงานสถานที่ ถ่ายทำหลัก และสำรองฟุตเทจ</th>
                  <td className="center"><span className="raci-i">I</span></td>
                  <td className="center"><span className="raci-i">I</span></td>
                  <td className="center"><span className="raci-i">I</span></td>
                  <td className="center"><span className="raci-badge raci-c">C</span></td>
                  <td className="center"><span className="raci-badge raci-r">R</span></td>
                </tr>
                <tr>
                  <th scope="row">4. กำกับหลักหน้ากอง ควบคุมการแสดง และคัดเลือกเทค (Lead Directing)</th>
                  <td className="center"><span className="raci-i">I</span></td>
                  <td className="center"><span className="raci-i">I</span></td>
                  <td className="center"><span className="raci-badge raci-c">C</span></td>
                  <td className="center"><span className="raci-badge raci-r">R</span></td>
                  <td className="center"><span className="raci-badge raci-c">C</span></td>
                </tr>
                <tr>
                  <th scope="row">5. ตัดต่อวิดีโอ เกรดสี ใส่กราฟิก/ซับไตเติล (หลัก / รอง)</th>
                  <td className="center"><span className="raci-i">I</span></td>
                  <td className="center"><span className="raci-i">I</span></td>
                  <td className="center"><span className="raci-i">I</span></td>
                  <td className="center"><span className="raci-badge raci-r" title="ตัดต่อหลัก (Primary)">R1</span></td>
                  <td className="center"><span className="raci-badge raci-b" title="ตัดต่อรอง (Backup)">R2</span></td>
                </tr>
                <tr>
                  <th scope="row">6. ตรวจความพร้อม คุณภาพเนื้อหา และอนุมัติก่อนโพสต์/ก่อนนำวิดีโอไปใช้ (Pre-Publish QA)</th>
                  <td className="center"><span className="raci-badge raci-r">R/A</span></td>
                  <td className="center"><span className="raci-i">I</span></td>
                  <td className="center"><span className="raci-i">I</span></td>
                  <td className="center"><span className="raci-badge raci-c">C</span></td>
                  <td className="center"><span className="raci-badge raci-c">C</span></td>
                </tr>
                <tr>
                  <th scope="row">7. ติดตามข้อมูล-สถิติหลังโพสต์/หลังใช้งานจริง และสรุปฟีดแบคกลับทีม (Post-Publish Data &amp; Feedback)</th>
                  <td className="center"><span className="raci-badge raci-c">C</span></td>
                  <td className="center"><span className="raci-badge raci-r">R/A</span></td>
                  <td className="center"><span className="raci-badge raci-c">C</span></td>
                  <td className="center"><span className="raci-badge raci-c">C</span></td>
                  <td className="center"><span className="raci-i">I</span></td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="raci-legend">
            <span><strong>R / R1 (Responsible)</strong> = ผู้รับผิดชอบปฏิบัติหลัก</span>
            <span><strong>R2 (Backup Responsible)</strong> = ผู้รับผิดชอบรอง (ตัดต่อรอง)</span>
            <span><strong>A (Accountable)</strong> = ผู้อนุมัติกำกับดูแล</span>
            <span><strong>C (Consulted)</strong> = ผู้ร่วมประสานงาน / รับฟีดแบคปรับปรุง</span>
            <span><strong>I (Informed)</strong> = ผู้รับทราบข้อมูล</span>
          </div>
        </div>

        {/* KPI SUMMARY TABLE */}
        <div className="kpi-table-wrap" id="kpi-table">
          <h3 className="kpi-table-heading">
            <span>KPI MATRIX</span> • ตารางสรุปตัวชี้วัดความสำเร็จรายตำแหน่ง (Key Performance Indicators)
          </h3>
          <div className="table-card">
            <div className="table-scroll">
              <table className="raci-table">
                <thead>
                  <tr>
                    <th scope="col">ผู้รับผิดชอบ</th>
                    <th scope="col">บทบาทหลักในทีมวิดีโอ</th>
                    <th scope="col">ช่วงเวลารับผิดชอบ</th>
                    <th scope="col">ตัวชี้วัดความสำเร็จ (KPIs หลัก)</th>
                    <th scope="col" className="center">เป้าหมายมาตรฐาน</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">คุณอัจฉรา โคตรก่ำ<br /><small style={{ color: "var(--text-muted)", fontWeight: 400 }}>สายการตลาด</small></th>
                    <td>ตรวจมาตรฐานเนื้อหา แบรนด์ และความพร้อมก่อนโพสต์/ก่อนใช้งาน</td>
                    <td>ก่อนโพสต์ / ก่อนใช้งาน (Pre-Publish)</td>
                    <td>ความถูกต้องของ Key Message, Brand Voice, ข้อกฎหมายโฆษณา และลดอัตราการแก้ไขซ้ำจากลูกค้า</td>
                    <td className="center"><span className="kpi-target-pill">QC ผ่าน 100% ก่อนโพสต์</span></td>
                  </tr>
                  <tr>
                    <th scope="row">คุณฐานิตา กิจศิริ<br /><small style={{ color: "var(--text-muted)", fontWeight: 400 }}>วิศวกรรมอุตสาหการ / Data</small></th>
                    <td>วิเคราะห์ข้อมูล-สถิติหลังโพสต์/หลังใช้งาน และสรุปฟีดแบคพัฒนาทีม</td>
                    <td>หลังโพสต์ / หลังใช้งาน (Post-Publish)</td>
                    <td>รายงานสถิติครบทุกแคมเปญ (Hook Rate, Watch Time, CTR, Conversion) พร้อมส่ง Data Feedback Loop ให้ทีม</td>
                    <td className="center"><span className="kpi-target-pill">Report + Feedback 100%</span></td>
                  </tr>
                  <tr>
                    <th scope="row">คุณเอกลักษณ์ กันยวม<br /><small style={{ color: "var(--text-muted)", fontWeight: 400 }}>สายการตลาด</small></th>
                    <td>คิดคอนเทนต์ เขียน Storyboard รายฉาก วางตัวและนัดหมายนักแสดง</td>
                    <td>ต้นน้ำก่อนออกกอง (Pre-Production)</td>
                    <td>ความครบถ้วนของ Storyboard รายฉาก และความตรงต่อเวลา/ตรงคาแรกเตอร์ของนักแสดงที่นัดหมาย</td>
                    <td className="center"><span className="kpi-target-pill">พร้อมถ่ายตรงเวลา 100%</span></td>
                  </tr>
                  <tr>
                    <th scope="row">คุณนฤเบศ ปริญญานันทการ<br /><small style={{ color: "var(--text-muted)", fontWeight: 400 }}>นิเทศศาสตร์ / ผลิตสื่อ</small></th>
                    <td><strong>ผู้กำกับหลัก</strong>หน้ากองถ่าย &amp; <strong>ฝ่ายตัดต่อวิดีโอหลัก</strong></td>
                    <td>หน้ากอง + ตัดต่อหลัก (Production &amp; Lead Edit)</td>
                    <td>คุมการแสดงและอารมณ์ภาพหน้าเซ็ตครบทุกฉากตามแผน และส่งมอบไฟล์ตัดต่อหลัก (Master) ตรงกำหนดพร้อมตรวจก่อนโพสต์</td>
                    <td className="center"><span className="kpi-target-pill">On-Time Master ≥ 95%</span></td>
                  </tr>
                  <tr>
                    <th scope="row">คุณภานุพงศ์ เศษวงศ์ (เอิร์ธ)<br /><small style={{ color: "var(--text-muted)", fontWeight: 400 }}>เทคโนโลยีสารสนเทศ</small></th>
                    <td>เตรียมอุปกรณ์ <strong>ถ่ายทำหลัก</strong>หน้ากอง &amp; <strong>ฝ่ายตัดต่อวิดีโอรอง</strong></td>
                    <td>หน้ากอง + ซัพพอร์ตตัดต่อรอง (Shoot &amp; Backup Edit)</td>
                    <td>อุปกรณ์/สถานที่พร้อมใช้งาน 100%, ฟุตเทจภาพ-เสียงคมชัด สำรองไฟล์ครบ และซัพพอร์ตตัดต่อรองได้ทันทีเมื่อคิวหลักแน่น</td>
                    <td className="center"><span className="kpi-target-pill">Zero Gear / Queue Delay</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>

  {/* Native Dialog Modal for KPI / Role Details */}
      <dialog
        className="jd-modal"
        ref={jdDialogRef}
        aria-labelledby="modal-title"
        onClick={(e) => {
          if (e.target === jdDialogRef.current) closeMemberModal();
        }}
        onClose={() => setActiveMember(null)}
      >
        {activeMember && (
          <div className="modal-inner">
            <div className="modal-top">
              <div>
                <div className="eyebrow">{activeMember.code}</div>
                <h3 id="modal-title" className="vts-modal-title">
                  {activeMember.name}
                </h3>
                <p className="vts-modal-role">{activeMember.role}</p>
              </div>
              <button
                type="button"
                className="modal-close"
                onClick={closeMemberModal}
              >
                ปิดหน้าต่าง ✕
              </button>
            </div>
            <p className="vts-modal-discipline">{activeMember.discipline}</p>
            <div className="modal-kpi-box">
              <h4>ตัวชี้วัดความสำเร็จของตำแหน่ง (Key Performance Indicators)</h4>
              <p>{activeMember.kpi}</p>
            </div>
            <div className="modal-kpi-box">
              <h4>การทำงานประสานร่วมกับสมาชิกในทีม (Cross-Team Synergy)</h4>
              <p>{activeMember.synergy}</p>
            </div>
          </div>
        )}
      </dialog>

      {/* Full-Size Image Lightbox Dialog */}
      <dialog
        className="img-lightbox"
        ref={lightboxDialogRef}
        aria-labelledby="lightbox-caption"
        onClick={(e) => {
          if (e.target === lightboxDialogRef.current) closeLightbox();
        }}
        onClose={() => setLightbox(null)}
      >
        {lightbox && (
          <>
            <div className="lightbox-bar">
              <strong id="lightbox-caption" className="vts-lightbox-caption">
                {lightbox.title}
              </strong>
              <button
                type="button"
                className="modal-close"
                onClick={closeLightbox}
              >
                ปิดภาพขยาย ✕
              </button>
            </div>
            <img
              src={lightbox.src}
              alt={lightbox.title}
              className="lightbox-img"
            />
          </>
        )}
      </dialog>

  <footer className="site-footer">
    <div className="container">
      <p>
        <strong>{selectedTeam.en}</strong> • โครงสร้างทีมผลิตสื่อวิดีโอภายใต้โทนอัตลักษณ์
        <strong>PD Marketing Innovate</strong>
      </p>
    </div>
  </footer>
    </div>
  );
}
