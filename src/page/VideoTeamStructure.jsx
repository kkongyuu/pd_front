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
    code: "DIV 01 • EXECUTIVE CONTENT QA",
    name: "คุณอัจฉรา โคตรก่ำ",
    role: "หัวหน้าฝ่ายตรวจสอบคุณภาพเนื้อหาและมาตรฐานแบรนด์",
    discipline:
      "สายวิชา/ความเชี่ยวชาญ: นิเทศศาสตร์ การสื่อสารการตลาด และกลยุทธ์คอนเทนต์แบรนด์",
    kpi: "ความแม่นยำของ Key Message และ Brand Voice 100%, ลดอัตราการแก้ไขงานซ้ำจากลูกค้า และรักษามาตรฐานภาษา/เนื้อหาของทุกบริษัทที่ดูแล",
    synergy:
      "ตรวจรับทิศทางเนื้อหาตั้งแต่ขั้นโครงเรื่องของคุณเอกลักษณ์ และตรวจผลงานตัดต่อฉบับสมบูรณ์จากคุณภานุพงศ์ (หรือคุณนฤเบศ) คู่กับคุณฐานิตาก่อนส่งมอบลูกค้า",
  },
  thanita: {
    code: "DIV 01 • EXECUTIVE DATA & COMMERCIAL QA",
    name: "คุณฐานิตา กิจศิริ",
    role: "หัวหน้าฝ่ายตรวจมาตรฐานผลงานเชิงกลยุทธ์ดิจิทัลและข้อมูล",
    discipline:
      "คุณวุฒิสายวิชา: หลักสูตรวิศวกรรมศาสตรบัณฑิต สาขาวิชาวิศวกรรมอุตสาหการ — เชี่ยวชาญระบบควบคุมมาตรฐานคุณภาพ (QA/QC) การวิเคราะห์ข้อมูลเชิงตัวเลข และการเพิ่มประสิทธิภาพผลงาน",
    kpi: "ประสิทธิภาพของคลิปหลังเผยแพร่ (Hook Rate, Watch Time, Engagement & Conversion) และความถูกต้องของฟอร์แมตแต่ละแพลตฟอร์มของบริษัทลูกค้า",
    synergy:
      "ทำงานคู่ขนานกับคุณอัจฉราในการตรวจผลงานบริษัทต่างๆ พร้อมส่ง Insight ข้อมูลผลลัพธ์กลับให้ทีมครีเอทีฟและทีมตัดต่อพัฒนาคลิปชุดถัดไป",
  },
  ekkalak: {
    code: "DIV 02 • CREATIVE, STORYBOARD & CASTING",
    name: "คุณเอกลักษณ์ กันยวม",
    role: "ฝ่ายพัฒนาคอนเทนต์ สตอรี่บอร์ด และวางตัวประสานงานนักแสดง",
    discipline:
      "คุณวุฒิสายวิชา: หลักสูตรบริหารธุรกิจบัณฑิต สาขาวิชาการตลาด — เชื่อมโยงกลยุทธ์การตลาดสู่โครงเรื่อง Storyboard และการเลือกนักแสดงที่ตรงกลุ่มเป้าหมาย",
    kpi: "Storyboard รายฉากชัดเจนครบถ้วน 100% และวางตัวประสานนัดหมายนักแสดงได้ตรงคาแรกเตอร์พร้อมเข้ากองตรงเวลาทุกโปรเจกต์",
    synergy:
      "ส่งมอบบท Storyboard และคิวนักแสดงที่นัดหมายเรียบร้อยแล้วให้คุณนฤเบศเตรียมกำกับหน้าเซ็ต และให้คุณภานุพงศ์จัดเตรียมอุปกรณ์/สถานที่ให้พร้อม",
  },
  naruebet: {
    code: "DIV 02 • DIRECTOR & BACKUP EDITOR",
    name: "คุณนฤเบศ ปริญญานันทการ",
    role: "ผู้กำกับภาพยนตร์โฆษณาและฝ่ายตัดต่อวิดีโอสำรอง",
    discipline:
      "คุณวุฒิสายวิชา: หลักสูตรนิเทศศาสตรบัณฑิต สาขาวิชานวัตกรรมการออกแบบสื่อและการผลิตสื่อ — เชี่ยวชาญการกำกับสื่อหน้ากองและการลำดับภาพตัดต่อสำรอง",
    kpi: "ควบคุมคุณภาพการแสดงและอารมณ์ภาพหน้าเซ็ตได้ครบทุกฉากตามเวลาออกกอง พร้อมซัพพอร์ตงานตัดต่อสำรองได้ทันทีโดยไม่เกิดคอขวดในทีม",
    synergy:
      "กำกับหน้ากองร่วมกับคุณภานุพงศ์ (ตากล้องหลัก) คัดเทคที่ดีที่สุดส่งตัดต่อ และสลับเข้าช่วยตัดต่อสำรองเมื่อคิวตัดต่อหลักของคุณภานุพงศ์มีงานเร่งด่วนซ้อนกัน",
  },
  phanuphong: {
    code: "DIV 02 • GEAR, LEAD CAMERA & LEAD EDITOR",
    name: "คุณภานุพงศ์ เศษวงศ์",
    role: "ผู้ดูแลอุปกรณ์ ถ่ายทำหลัก และตัดต่อวิดีโอหลัก",
    discipline:
      "คุณวุฒิสายวิชา: หลักสูตรวิทยาศาสตรบัณฑิต สาขาวิชาเทคโนโลยีสารสนเทศ — เชี่ยวชาญระบบเทคนิคอุปกรณ์ดิจิทัล การถ่ายทำหลัก Data Workflow และซอฟต์แวร์ตัดต่อหลัก",
    kpi: "อุปกรณ์และสถานที่พร้อมใช้งาน 100%, คุณภาพฟุตเทจภาพ-เสียงคมชัดระดับมืออาชีพ และส่งงานตัดต่อหลักตรงตามกำหนดเวลาพร้อมเข้าตรวจ QC",
    synergy:
      "ถ่ายทำหลักหน้ากองตามการกำกับของคุณนฤเบศ นำฟุตเทจกลับมาตัดต่อหลักจนจบสมบูรณ์ (โดยมีคุณนฤเบศช่วยตัดต่อสำรองยามคิวแน่น) ก่อนส่งให้คุณอัจฉราและคุณฐานิตาตรวจรับ",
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
          <li><a href="#raci">ตาราง RACI</a></li>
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
          ไปจนถึงการกำกับหน้าเซ็ต การดูแลอุปกรณ์ ถ่ายทำหลัก และตัดต่อหลัก/ตัดต่อสำรอง
          พร้อมระบบตรวจรับมาตรฐานผลงานของบริษัทลูกค้าแบบ 2 มิติ (เนื้อหาแบรนด์ &amp; ประสิทธิภาพการตลาด)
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
            <div className="stat-value">05</div>
            <div className="stat-label">ขั้นตอนส่งต่องาน (End-to-End Pipeline)</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">2-Layer</div>
            <div className="stat-label">ระบบตรวจรับคุณภาพ (Content &amp; Data QA)</div>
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
            <strong>คณะตรวจมาตรฐานผลงานบริษัทต่างๆ (Executive QA Board)</strong> และ
            <strong>3 สายปฏิบัติการหลัก (Pre-Production &amp; Casting / Directing &amp; Backup Edit / Gear, Filming &amp; Lead Edit)</strong>
          </p>
        </div>

        <div className="org-diagram">
          <div className="org-tier-banner">
            TIER 1 • EXECUTIVE QUALITY ASSURANCE &amp; CLIENT PORTFOLIO AUDIT (ฝ่ายตรวจมาตรฐานผลงานบริษัทต่างๆ)
          </div>

          <div className="org-qa-row">
            <a href="#member-atchara" className="org-node">
              <div className="org-node-top">
                <span className="org-node-code">QA-01 • CONTENT &amp; BRAND</span>
                <span>Executive Review</span>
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
                <div className="org-node-role">Executive Content &amp; Brand QA Lead</div>
                <div className="org-node-major">สายนิเทศศาสตร์ / การตลาดคอนเทนต์และสื่อสารแบรนด์</div>
                <p className="org-node-summary">
                  ตรวจประเมินคุณภาพเนื้อหา ภาพลักษณ์แบรนด์ และความถูกต้องของผลงานวิดีโอบริษัทต่างๆ ก่อนส่งมอบ
                </p>
              </div>
            </a>

            <a href="#member-thanita" className="org-node">
              <div className="org-node-top">
                <span className="org-node-code">QA-02 • DIGITAL &amp; DATA</span>
                <span>Performance Review</span>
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
                <div className="org-node-role">Executive Commercial &amp; Data QA Lead</div>
                <div className="org-node-major">หลักสูตรวิศวกรรมศาสตรบัณฑิต สาขาวิชาวิศวกรรมอุตสาหการ</div>
                <p className="org-node-summary">
                  ตรวจมาตรฐานผลงานบริษัทต่างๆ เชิงประสิทธิภาพการตลาด กลุ่มเป้าหมาย และผลลัพธ์บนแพลตฟอร์มดิจิทัล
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
                <span className="org-node-code">UNIT 02 • DIRECTING &amp; SUB-EDIT</span>
                <span>Director &amp; Backup Edit</span>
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
                <div className="org-node-role">Film Director &amp; Backup Video Editor</div>
                <div className="org-node-major">หลักสูตรนิเทศศาสตรบัณฑิต สาขาวิชานวัตกรรมการออกแบบสื่อและการผลิตสื่อ</div>
                <p className="org-node-summary">
                  กำกับการแสดงและควบคุมภาพรวมหน้าเซ็ตทุกฉาก พร้อมทำหน้าที่ฝ่ายตัดต่อวิดีโอสำรอง (Backup Editor)
                </p>
              </div>
            </a>

            <a href="#member-phanuphong" className="org-node">
              <div className="org-node-top">
                <span className="org-node-code">UNIT 03 • FILMING &amp; MAIN EDIT</span>
                <span>Gear • Shoot • Lead Edit</span>
              </div>
              <div className="org-node-media">
                <img
                  src={imgPhanuphong}
                  alt="คุณภานุพงศ์ เศษวงศ์"
                  width="1000"
                  height="600"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="org-node-body">
                <div className="org-node-role">Gear, Lead Cinematographer &amp; Lead Editor</div>
                <div className="org-node-major">หลักสูตรวิทยาศาสตรบัณฑิต สาขาวิชาเทคโนโลยีสารสนเทศ</div>
                <p className="org-node-summary">
                  ดูแลเตรียมอุปกรณ์และสถานที่ รับผิดชอบถ่ายทำหลักหน้ากอง และเป็นมือตัดต่อวิดีโอหลัก (Lead Editor)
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
                <h3 className="division-title">ฝ่ายกำกับมาตรฐานและตรวจสอบผลงานบริษัทต่างๆ (Executive Quality &amp; Brand Audit)</h3>
                <p className="division-sub">กลั่นกรองคุณภาพเนื้อหา ภาพลักษณ์องค์กร และประสิทธิภาพทางการตลาดก่อนส่งมอบแก่ลูกค้าแต่ละบริษัท</p>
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
                <span className="stage-badge">Executive Content QA</span>
              </div>
              <div className="member-content">
                <div className="member-header">
                  <div className="member-name-row">
                    <h4 className="member-name">คุณอัจฉรา โคตรก่ำ</h4>
                    <span className="member-nickname">Head of Content Marketing</span>
                  </div>
                  <p className="member-video-role">หัวหน้าฝ่ายตรวจสอบคุณภาพเนื้อหาและมาตรฐานแบรนด์</p>
                </div>

                <div className="discipline-box">
                  <div className="discipline-label">สายวิชา / ความเชี่ยวชาญเฉพาะทาง</div>
                  <div className="discipline-value">นิเทศศาสตร์ • กลยุทธ์คอนเทนต์มาร์เก็ตติ้งและการสื่อสารแบรนด์ (Content &amp; Brand Communication)</div>
                </div>

                <div>
                  <div className="duty-section-title">ขอบเขตหน้าที่ความรับผิดชอบเชิงลึก</div>
                  <ul className="duty-list">
                    <li>
                      <strong>ตรวจประเมินผลงานบริษัทต่างๆ ด้านเนื้อหาและแบรนด์:</strong>
                      ตรวจทานวิดีโอทุกรูปแบบของบริษัทลูกค้าให้สื่อสารตรงตามอัตลักษณ์แบรนด์ (Brand Identity &amp; Tone of Voice) และโจทย์ธุรกิจที่ได้รับ
                    </li>
                    <li>
                      <strong>Script-to-Final Audit:</strong>
                      เทียบเคียงความครบถ้วนของประเด็นสำคัญ (Key Message) ตั้งแต่โครงเรื่อง สตอรี่บอร์ด ไปจนถึงงานตัดต่อ Rough Cut และ Final Cut
                    </li>
                    <li>
                      <strong>Editorial &amp; Compliance Quality Control:</strong>
                      ตรวจสอบความถูกต้องของภาษา วลีโฆษณา ซับไตเติล กราฟิกขึ้นจอ และข้อกำหนดทางกฎหมายโฆษณาเฉพาะกลุ่มธุรกิจ (เช่น คลินิก สุขภาพ ความงาม บริการ)
                    </li>
                    <li>
                      <strong>Creative Revision Feedback:</strong>
                      สรุปรายงานข้อเสนอแนะเชิงสร้างสรรค์อย่างเป็นระบบเพื่อยกระดับความประณีตของชิ้นงานก่อนอนุมัติส่งมอบ
                    </li>
                  </ul>
                </div>

                <div className="deliverables-wrap">
                  <div className="deliverables-label">ผลงานส่งมอบหลัก (Key Deliverables)</div>
                  <div className="tag-row">
                    <span className="tag">Content QA Checklist</span>
                    <span className="tag">Brand Alignment Approval</span>
                    <span className="tag">Copy &amp; Subtitle Audit</span>
                    <span className="tag">Final Client Sign-off</span>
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
                <span className="stage-badge">Executive Performance &amp; Data QA</span>
              </div>
              <div className="member-content">
                <div className="member-header">
                  <div className="member-name-row">
                    <h4 className="member-name">คุณฐานิตา กิจศิริ</h4>
                    <span className="member-nickname">Head of Digital Marketing &amp; Data</span>
                  </div>
                  <p className="member-video-role">หัวหน้าฝ่ายตรวจมาตรฐานผลงานเชิงกลยุทธ์ดิจิทัลและข้อมูล</p>
                </div>

                <div className="discipline-box">
                  <div className="discipline-label">สายวิชา / ความเชี่ยวชาญเฉพาะทาง</div>
                  <div className="discipline-value">หลักสูตรวิศวกรรมศาสตรบัณฑิต สาขาวิชาวิศวกรรมอุตสาหการ (Industrial Engineering)<br /><span className="vts-discipline-note">ประยุกต์หลักวิศวกรรมด้านระบบควบคุมคุณภาพ (Systematic QA/QC) การวิเคราะห์ข้อมูลเชิงสถิติ และการวัดประสิทธิภาพ มาตรวจมาตรฐานผลงานบริษัทต่างๆ อย่างเป็นระบบ</span></div>
                </div>

                <div>
                  <div className="duty-section-title">ขอบเขตหน้าที่ความรับผิดชอบเชิงลึก</div>
                  <ul className="duty-list">
                    <li>
                      <strong>ตรวจประเมินผลงานบริษัทต่างๆ เชิงผลลัพธ์การตลาด:</strong>
                      วิเคราะห์ศักยภาพของวิดีโอแต่ละบริษัทในมิติการดึงดูดสายตา 3 วินาทีแรก (Hook) จังหวะเล่าเรื่อง (Pacing) และจุดกระตุ้นยอดขาย (Call-to-Action)
                    </li>
                    <li>
                      <strong>Market &amp; Competitor Portfolio Benchmark:</strong>
                      ตรวจเปรียบเทียบคุณภาพงานวิดีโอกับมาตรฐานอุตสาหกรรมและคู่แข่งของบริษัทลูกค้า เพื่อให้งานมีความได้เปรียบทางการแข่งขัน
                    </li>
                    <li>
                      <strong>Multi-Platform Specification Check:</strong>
                      ตรวจสอบความเหมาะสมของสัดส่วนภาพ ความยาว และโครงสร้างคลิปให้สอดคล้องกับอัลกอริทึมของแต่ละช่องทาง (TikTok, Reels, YouTube, Paid Ads)
                    </li>
                    <li>
                      <strong>Data-Driven Feedback Loop:</strong>
                      ประเมินสถิติหลังเผยแพร่ (View Retention, CTR, Conversion) เพื่อนำข้อมูลจริงกลับมาพัฒนาโจทย์วิดีโอชุดถัดไป
                    </li>
                  </ul>
                </div>

                <div className="deliverables-wrap">
                  <div className="deliverables-label">ผลงานส่งมอบหลัก (Key Deliverables)</div>
                  <div className="tag-row">
                    <span className="tag">Commercial QA Scorecard</span>
                    <span className="tag">Platform Optimization Check</span>
                    <span className="tag">Competitor Benchmark</span>
                    <span className="tag">Performance Insight Report</span>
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
                  alt="คุณนฤเบศ ปริญญานันทการ - Head of Graphic Design"
                  width="1000"
                  height="600"
                  loading="lazy"
                  decoding="async"
                />
                <span className="stage-badge">On-Set Director • Backup Editor</span>
              </div>
              <div className="member-content">
                <div className="member-header">
                  <div className="member-name-row">
                    <h4 className="member-name">คุณนฤเบศ ปริญญานันทการ</h4>
                    <span className="member-nickname">Head of Graphic Design</span>
                  </div>
                  <p className="member-video-role">ผู้กำกับภาพยนตร์โฆษณาและฝ่ายตัดต่อวิดีโอสำรอง (Director &amp; Backup Editor)</p>
                </div>

                <div className="discipline-box">
                  <div className="discipline-label">สายวิชา / ความเชี่ยวชาญเฉพาะทาง</div>
                  <div className="discipline-value">หลักสูตรนิเทศศาสตรบัณฑิต สาขาวิชานวัตกรรมการออกแบบสื่อและการผลิตสื่อ<br /><span className="vts-discipline-note">ใช้ความเชี่ยวชาญตรงสายนิเทศศาสตร์และการผลิตสื่อ กำกับการแสดง คุมองค์ประกอบภาพหน้าเซ็ต และลำดับภาพตัดต่อสำรอง</span></div>
                </div>

                <div>
                  <div className="duty-section-title">ขอบเขตหน้าที่ความรับผิดชอบเชิงลึก</div>
                  <ul className="duty-list">
                    <li>
                      <strong>ตีความบทและวางแผนการกำกับ (Director's Breakdown):</strong>
                      ศึกษาบทและ Storyboard จากคุณเอกลักษณ์ เพื่อวางดีไซน์การแสดง จังหวะอารมณ์ และองค์ประกอบศิลป์ในแต่ละฉาก
                    </li>
                    <li>
                      <strong>กำกับการแสดงและควบคุมหน้ากอง (On-Set Directing):</strong>
                      บรีฟอารมณ์และจังหวะรับ-ส่งบทของนักแสดงหน้าเซ็ต กำกับบล็อกกิ้ง (Blocking) และตรวจมอนิเตอร์ร่วมกับตากล้องหลัก (คุณภานุพงศ์)
                    </li>
                    <li>
                      <strong>คัดเลือกเทคและคุมความต่อเนื่อง (Continuity &amp; Take Selection):</strong>
                      ตัดสินใจเลือกเทคที่ดีที่สุดหน้ากอง (Selected Takes) เพื่อให้ขั้นตอนตัดต่อทำงานได้รวดเร็วและตรงอารมณ์เรื่อง
                    </li>
                    <li>
                      <strong>ตัดต่อวิดีโอสำรอง (Backup Video Editor):</strong>
                      ทำหน้าที่เป็นมือตัดต่อสำรอง ช่วยตัดต่อขึ้นโครง (Rough Cut) ตัดคลิปเสริม/งานด่วน หรือรับช่วงตัดต่อแทนเมื่อคิวตัดต่อหลักมีปริมาณงานสูง
                    </li>
                  </ul>
                </div>

                <div className="deliverables-wrap">
                  <div className="deliverables-label">ผลงานส่งมอบหลัก (Key Deliverables)</div>
                  <div className="tag-row">
                    <span className="tag">On-Set Directing</span>
                    <span className="tag">Actor Performance Coaching</span>
                    <span className="tag">Director's Selected Takes</span>
                    <span className="tag">Backup Video Editing</span>
                  </div>
                  <div className="card-btn-group">
                    <a href="#example-naruebet" className="card-sample-link">ดูภาพประกอบ &amp; ตัวอย่างงานจริง ↓</a>
                    <button type="button" className="card-action-btn" onClick={() => openMemberModal("naruebet")}>ดู KPIs รายตำแหน่ง</button>
                  </div>
                </div>
              </div>
            </article>

            {/* 5. คุณภานุพงศ์ */}
            <article className="member-card" id="member-phanuphong">
              <div className="member-portrait-wrap">
                <img
                  src={imgPhanuphong}
                  alt="คุณภานุพงศ์ เศษวงศ์ - Graphic Designer & Media Producer"
                  width="1000"
                  height="600"
                  loading="lazy"
                  decoding="async"
                />
                <span className="stage-badge">Gear • Lead Camera • Lead Editor</span>
              </div>
              <div className="member-content">
                <div className="member-header">
                  <div className="member-name-row">
                    <h4 className="member-name">คุณภานุพงศ์ เศษวงศ์</h4>
                    <span className="member-nickname">Graphic Designer &amp; Media Producer</span>
                  </div>
                  <p className="member-video-role">ผู้ดูแลอุปกรณ์ ถ่ายทำหลัก และตัดต่อวิดีโอหลัก (Gear, Cinematographer &amp; Lead Editor)</p>
                </div>

                <div className="discipline-box">
                  <div className="discipline-label">สายวิชา / ความเชี่ยวชาญเฉพาะทาง</div>
                  <div className="discipline-value">หลักสูตรวิทยาศาสตรบัณฑิต สาขาวิชาเทคโนโลยีสารสนเทศ<br /><span className="vts-discipline-note">ประยุกต์ทักษะระบบเทคโนโลยี ฮาร์ดแวร์กล้อง-ไฟ-เสียง การจัดการไฟล์ข้อมูลฟุตเทจ ถ่ายทำดิจิทัล และซอฟต์แวร์ตัดต่อหลัก</span></div>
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
                      รับผิดชอบเป็นตากล้องหลัก เซ็ตอัปแสง (Lighting) จัดเฟรมภาพ เคลื่อนกล้อง และควบคุมคุณภาพเสียงบันทึกจริงในทุกซีนร่วมกับผู้กำกับ
                    </li>
                    <li>
                      <strong>ตัดต่อวิดีโอหลัก (Lead Video Editor):</strong>
                      เป็นมือตัดต่อหลักประจำทีม นำฟุตเทจมาลำดับภาพ (Assembly &amp; Fine Cut) คุมจังหวะการเล่าเรื่องให้คมชัดและน่าติดตาม
                    </li>
                    <li>
                      <strong>กราฟิก เกรดสี และผสมเสียงสมบูรณ์ (Motion, Color &amp; Sound Mastering):</strong>
                      ใส่ซับไตเติล โมชันกราฟิก ปรับโทนสีภาพ (Color Grading) มิกซ์เสียงพูด/ดนตรี/ซาวด์เอฟเฟกต์ และสำรองไฟล์ต้นฉบับส่งตรวจ QC
                    </li>
                  </ul>
                </div>

                <div className="deliverables-wrap">
                  <div className="deliverables-label">ผลงานส่งมอบหลัก (Key Deliverables)</div>
                  <div className="tag-row">
                    <span className="tag">Gear &amp; Location Setup</span>
                    <span className="tag">4K Principal Filming</span>
                    <span className="tag">Lead Video Editing</span>
                    <span className="tag">Color, Graphics &amp; Audio Master</span>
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
                onClick={() => openLightbox(imgExample1, "ตัวอย่างงาน คุณอัจฉรา — หน้าจอตรวจรับคุณภาพเนื้อหาและภาพลักษณ์แบรนด์ (Brand &amp; Content QC)")}
              >
                <img
                  src={imgExample1}
                  alt="ภาพประกอบตัวอย่างงานตรวจรับคุณภาพเนื้อหาและแบรนด์โดยคุณอัจฉรา"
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
                  <strong>คุณอัจฉรา โคตรก่ำ • ตรวจผลงานบริษัทต่างๆ (ด้านเนื้อหา &amp; แบรนด์)</strong>
                  ปักหมุดตรวจคลิปที่ตัดต่อเสร็จตามวินาที (Timecode) เช็กคำโฆษณา ซับไตเติล สีแบรนด์ และความครบถ้วนตามบรีฟก่อนกด Approved
                </div>
              </div>
            </div>

            <div className="example-doc">
              <div className="example-doc-header">
                <div>
                  <span className="example-doc-badge">SAMPLE OUTPUT 01 • CONTENT &amp; BRAND QC SHEET</span>
                  <h3 className="example-doc-title">ตัวอย่างใบตรวจรับคุณภาพเนื้อหาวิดีโอบริษัทลูกค้า</h3>
                  <p className="example-scenario">โจทย์จำลอง: ตรวจคลิปตัดต่อสมบูรณ์จากคุณภานุพงศ์ (หรือคุณนฤเบศ) ก่อนส่งมอบให้บริษัทลูกค้า</p>
                </div>
              </div>

              <div className="sample-sheet">
                <div className="sheet-row">
                  <span className="sheet-key">00:00 – 00:03</span>
                  <div className="sheet-val">
                    <strong>ตรวจคำพาดหัวเปิดคลิป &amp; ข้อกฎหมายโฆษณา:</strong>
                    ปรับข้อความบนจอจาก <em>“เห็นผลถาวร 100% ทันที”</em> เป็น <em>“ดูแลฟื้นฟูผิวอย่างตรงจุดโดยทีมผู้เชี่ยวชาญ”</em>
                    เพื่อไม่ให้ผิดเกณฑ์โฆษณาคลินิกและรักษาภาพลักษณ์แบรนด์หรู <span className="status-pill-ok">✓ แก้ไขผ่าน</span>
                  </div>
                </div>
                <div className="sheet-row">
                  <span className="sheet-key">00:15 – 00:28</span>
                  <div className="sheet-val">
                    <strong>ตรวจ Key Message &amp; Brand CI:</strong>
                    บทพูดพรีเซนเตอร์กล่าวจุดเด่นบริการครบ 3 ข้อตรงตาม Brief บริษัทลูกค้า โทนสีป้ายชื่อบริการตรงค่าสีแบรนด์ (Gold &amp; Cream) <span className="status-pill-ok">✓ ตรงมาตรฐาน</span>
                  </div>
                </div>
                <div className="sheet-row">
                  <span className="sheet-key">00:40 – 00:45</span>
                  <div className="sheet-val">
                    <strong>ตรวจตัวสะกด Subtitle &amp; End Card:</strong>
                    เช็กชื่อบริษัท โลโก้ เบอร์ติดต่อ และโปรโมชันท้ายคลิปสะกดถูกต้อง 100% ไม่มีคำตกหล่น → <strong>ลงนามอนุมัติส่งมอบ (Approved)</strong>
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
                onClick={() => openLightbox(imgExample2, "ตัวอย่างงาน คุณฐานิตา — ตรวจมาตรฐานคลิปเชิงการตลาดดิจิทัล Safe Zone 9:16 และกราฟข้อมูล")}
              >
                <img
                  src={imgExample2}
                  alt="ภาพประกอบตัวอย่างงานตรวจประสิทธิภาพการตลาดและข้อมูลโดยคุณฐานิตา"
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
                  <strong>คุณฐานิตา กิจศิริ • ตรวจผลงานบริษัทต่างๆ (ด้านการตลาด &amp; Data)</strong>
                  ตรวจกรอบ 9:16 Safe Zone บนมือถือ วิเคราะห์ความแรงของ Hook 3 วินาทีแรก เทียบคู่แข่ง และเช็กจุดปิดการขาย (CTA)
                </div>
              </div>
            </div>

            <div className="example-doc">
              <div className="example-doc-header">
                <div>
                  <span className="example-doc-badge">SAMPLE OUTPUT 02 • PERFORMANCE &amp; DATA QA SCORECARD</span>
                  <h3 className="example-doc-title">ตัวอย่างใบประเมินประสิทธิภาพคลิปเพื่อยิงแอดและสร้างยอดขาย</h3>
                  <p className="example-scenario">โจทย์จำลอง: ตรวจความพร้อมคลิปแนวตั้ง 9:16 สำหรับลง TikTok / Reels / Facebook Ads ของบริษัทลูกค้า</p>
                </div>
              </div>

              <div className="sample-sheet">
                <div className="sheet-row">
                  <span className="sheet-key">9:16 SAFE ZONE</span>
                  <div className="sheet-val">
                    <strong>ตรวจตำแหน่งกราฟิกบนหน้าจอมือถือ:</strong>
                    จัดวางซับไตเติลให้อยู่ในกรอบปลอดภัย ไม่โดนปุ่มกดหัวใจ/คอมเมนต์ด้านขวา หรือแถบแคปชันด้านล่างของ TikTok &amp; Reels บังข้อความสำคัญ <span className="status-pill-ok">✓ ผ่านเกณฑ์</span>
                  </div>
                </div>
                <div className="sheet-row">
                  <span className="sheet-key">3-SEC HOOK</span>
                  <div className="sheet-val">
                    <strong>ประเมินความน่าดึงดูด 3 วินาทีแรก &amp; Benchmark:</strong>
                    จังหวะตัดภาพไว เปิดด้วยปัญหาที่กลุ่มเป้าหมายอินทันที คาดการณ์และวัดผล Hook Rate ได้ <strong>42%</strong> (สูงกว่าค่าเฉลี่ยคู่แข่งในธุรกิจเดียวกันที่ 30%)
                  </div>
                </div>
                <div className="sheet-row">
                  <span className="sheet-key">CTA &amp; FUNNEL</span>
                  <div className="sheet-val">
                    <strong>ตรวจจุดกระตุ้นยอดขายท้ายคลิป:</strong>
                    วินาทีที่ 00:38 มีประโยคกระตุ้นชัดเจน <em>“ทักแชทรับสิทธิ์ประเมินฟรี 20 ท่านแรก”</em> เชื่อมตรงกับแคมเปญยิงแอดเก็บทักแชทของลูกค้า <span className="status-pill-ok">✓ พร้อมรันแอด</span>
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
                onClick={() => openLightbox(imgExample4, "ตัวอย่างงาน คุณนฤเบศ — จอมอนิเตอร์กำกับการแสดงหน้าเซ็ต (Director) คู่กับชุดตัดต่อวิดีโอสำรอง (Backup Edit)")}
              >
                <img
                  src={imgExample4}
                  alt="ภาพประกอบตัวอย่างงานกำกับหน้ากองและตัดต่อวิดีโอสำรองโดยคุณนฤเบศ"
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
                  <strong>คุณนฤเบศ ปริญญานันทการ • กำกับหน้ากองถ่าย &amp; ตัดต่อวิดีโอสำรอง</strong>
                  คุมการแสดง มุมภาพ และคัดเทคหน้าเซ็ตทุกฉาก พร้อมเป็นกำลังเสริมช่วยตัดต่อสำรอง (Backup Edit) เมื่อมีงานด่วนหรืองานซ้อน
                </div>
              </div>
            </div>

            <div className="example-doc">
              <div className="example-doc-header">
                <div>
                  <span className="example-doc-badge">SAMPLE OUTPUT 04 • ON-SET DIRECTING &amp; BACKUP EDIT LOG</span>
                  <h3 className="example-doc-title">ตัวอย่างบันทึกการกำกับหน้ากอง และงานตัดต่อวิดีโอสำรอง</h3>
                  <p className="example-scenario">โจทย์จำลอง: กำกับนักแสดงหน้าเซ็ตตาม Storyboard ของคุณเอกลักษณ์ และช่วยตัดคลิปสำรองช่วงคิวงานแน่น</p>
                </div>
              </div>

              <div className="sample-sheet">
                <div className="sheet-row">
                  <span className="sheet-key">ON-SET DIRECT</span>
                  <div className="sheet-val">
                    <strong>กำกับการแสดง &amp; บล็อกกิ้งหน้ากอง:</strong>
                    บรีฟอินเนอร์และจังหวะพูดให้นักแสดงดูเป็นธรรมชาติ กำหนดจังหวะเดินเข้าเฟรมให้สอดคล้องกับการเคลื่อนกล้องของคุณภานุพงศ์
                  </div>
                </div>
                <div className="sheet-row">
                  <span className="sheet-key">TAKE SELECT</span>
                  <div className="sheet-val">
                    <strong>เช็กมอนิเตอร์ &amp; เคาะเทคที่ดีที่สุด:</strong>
                    ตรวจอารมณ์ภาพและเสียงหน้ามอนิเตอร์ จดล็อกเทคที่ผ่านทันที (เช่น <code>Scene 2 — Take 3 OK!</code>) ลดเวลาค้นหาไฟล์ตอนตัดต่อ
                  </div>
                </div>
                <div className="sheet-row">
                  <span className="sheet-key">BACKUP EDIT</span>
                  <div className="sheet-val">
                    <strong>งานตัดต่อวิดีโอสำรอง (Sub / Backup Editor):</strong>
                    เมื่อคิวตัดต่อหลักของคุณภานุพงศ์มีหลายโปรเจกต์ชนกัน คุณนฤเบศรับหน้าที่ขึ้นโครง Rough Cut หรือตัดคลิปย่อย Teaser 15 วินาทีเสริมทันที ไม่ให้งานส่งลูกค้าล่าช้า <span className="status-pill-ok">✓ พร้อมซัพพอร์ต</span>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* EXAMPLE 5: คุณภานุพงศ์ */}
          <article className="example-card" id="example-phanuphong">
            <div className="example-visual">
              <button
                type="button"
                className="example-img-btn"
                onClick={() => openLightbox(imgExample5, "ตัวอย่างงาน คุณภานุพงศ์ — ชุดอุปกรณ์และกล้องถ่ายทำหลัก (Camera &amp; Gear) คู่กับสเตชันตัดต่อและเกรดสีหลัก (Lead Edit &amp; Color)")}
              >
                <img
                  src={imgExample5}
                  alt="ภาพประกอบตัวอย่างงานเตรียมอุปกรณ์ ถ่ายทำหลัก และตัดต่อหลักโดยคุณภานุพงศ์"
                  width="960"
                  height="540"
                  loading="lazy"
                />
                <span className="zoom-hint">🔍 คลิกขยายดูภาพตัวอย่าง</span>
              </button>
              <div className="example-caption-box">
                <img
                  src={imgPhanuphong}
                  alt="คุณภานุพงศ์ เศษวงศ์"
                  className="example-mini-avatar"
                />
                <div className="example-caption-text">
                  <strong>คุณภานุพงศ์ เศษวงศ์ • เตรียมอุปกรณ์ ถ่ายทำหลัก &amp; ตัดต่อวิดีโอหลัก</strong>
                  ดูแลครบตั้งแต่จัดเซ็ตอุปกรณ์กล้อง-ไฟ-เสียง ถ่ายทำหลักหน้าเซ็ต ไปจนถึงนั่งแท่นตัดต่อหลัก เกรดสี ใส่กราฟิกและซาวด์จนจบงาน
                </div>
              </div>
            </div>

            <div className="example-doc">
              <div className="example-doc-header">
                <div>
                  <span className="example-doc-badge">SAMPLE OUTPUT 05 • GEAR, PRINCIPAL SHOOT &amp; LEAD EDIT MASTER</span>
                  <h3 className="example-doc-title">ตัวอย่างงานเตรียมอุปกรณ์ ถ่ายทำหลัก และตัดต่อสมบูรณ์หลัก</h3>
                  <p className="example-scenario">โจทย์จำลอง: เซ็ตอุปกรณ์ออกกอง ถ่ายทำฟุตเทจ 4K ทุกซีน และนำกลับมาตัดต่อหลักส่งห้อง QC</p>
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
                    <strong>ถ่ายทำหลักหน้ากอง (Lead Cinematographer):</strong>
                    เป็นตากล้องหลักถ่ายทำทุกฉาก คุมแสง มุมกล้อง การเคลื่อนกล้อง Pan / Dolly In และเช็กคลื่นเสียงพูดคมชัดไร้เสียงรบกวนร่วมกับผู้กำกับ (คุณนฤเบศ)
                  </div>
                </div>
                <div className="sheet-row">
                  <span className="sheet-key">LEAD EDITING</span>
                  <div className="sheet-val">
                    <strong>ตัดต่อวิดีโอหลัก (Lead Post-Production):</strong>
                    เรียงลำดับภาพตามเทคที่เลือก ตัดจังหวะกระชับ ใส่ซับไตเติล/โมชันกราฟิก เกรดสีโทนพรีเมียม ผสมเสียงดนตรีและเอฟเฟกต์ ส่งไฟล์ Master เข้าตรวจ QC <span className="status-pill-ok">✓ Master Ready</span>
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
            กระบวนการทำงานมาตรฐาน 5 ขั้นตอน ตั้งแต่คิดเรื่องและนัดนักแสดง ไปจนถึงออกกอง ตัดต่อหลัก/สำรอง และตรวจรับคุณภาพก่อนส่งลูกค้า
          </p>
        </div>

        <div className="workflow-track">
          <div className="workflow-step">
            <div className="step-number"><span>STEP 01</span><span>→</span></div>
            <h3 className="step-title">คิดคอนเทนต์ เส้นเรื่อง &amp; Storyboard</h3>
            <div className="step-owner">ผู้รับผิดชอบหลัก: คุณเอกลักษณ์</div>
            <p className="step-detail">
              รับโจทย์แบรนด์ พัฒนาไอเดีย วางโครงเรื่อง เส้นเรื่อง และวาด Storyboard แยกรายฉากระบุมุมกล้องครบถ้วน
            </p>
          </div>

          <div className="workflow-step">
            <div className="step-number"><span>STEP 02</span><span>→</span></div>
            <h3 className="step-title">วางตัวนัดนักแสดง &amp; เตรียมอุปกรณ์</h3>
            <div className="step-owner">คุณเอกลักษณ์ &amp; คุณภานุพงศ์</div>
            <p className="step-detail">
              <strong>คุณเอกลักษณ์</strong> วางตัว ประสานคนมาแสดงและนัดหมายคิว ควบคู่กับ <strong>คุณภานุพงศ์</strong> เตรียมอุปกรณ์ทั้งหมดและประสานสถานที่
            </p>
          </div>

          <div className="workflow-step">
            <div className="step-number"><span>STEP 03</span><span>→</span></div>
            <h3 className="step-title">กำกับหน้ากอง &amp; ถ่ายทำหลัก</h3>
            <div className="step-owner">คุณนฤเบศ &amp; คุณภานุพงศ์</div>
            <p className="step-detail">
              <strong>คุณนฤเบศ</strong> กำกับการแสดง บล็อกกิ้ง และคัดเทค โดยมี <strong>คุณภานุพงศ์</strong> เป็นตากล้องถ่ายทำหลัก จัดไฟ และคุมระบบเสียง
            </p>
          </div>

          <div className="workflow-step">
            <div className="step-number"><span>STEP 04</span><span>→</span></div>
            <h3 className="step-title">ตัดต่อวิดีโอหลัก (&amp; ตัดต่อสำรอง)</h3>
            <div className="step-owner">หลัก: คุณภานุพงศ์ | สำรอง: คุณนฤเบศ</div>
            <p className="step-detail">
              <strong>คุณภานุพงศ์</strong> ตัดต่อหลัก เกรดสี ใส่กราฟิก/ซับ/เสียง โดยมี <strong>คุณนฤเบศ</strong> เป็นมือตัดต่อสำรองช่วยซัพพอร์ตยามคิวงานแน่น
            </p>
          </div>

          <div className="workflow-step">
            <div className="step-number"><span>STEP 05</span><span>✓</span></div>
            <h3 className="step-title">ตรวจผลงานบริษัทต่างๆ &amp; อนุมัติ</h3>
            <div className="step-owner">คุณอัจฉรา &amp; คุณฐานิตา</div>
            <p className="step-detail">
              ตรวจมาตรฐานผลงานแต่ละบริษัททั้งด้านความถูกต้องของเนื้อหา/ภาพลักษณ์แบรนด์ และประสิทธิภาพการตลาดดิจิทัลก่อนส่งมอบจริง
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* SECTION 4: RACI MATRIX */}
    <section id="raci">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">GOVERNANCE &amp; ACCOUNTABILITY</div>
          <h2 className="section-title">ตารางสัดส่วนความรับผิดชอบ <span>(RACI Matrix)</span></h2>
          <p className="section-desc">
            กำหนดเจ้าภาพหลัก ผู้สนับสนุนสำรอง และผู้อนุมัติในทุกขั้นตอนอย่างชัดเจน ไม่เกิดงานตกหล่นหรือซ้ำซ้อน
          </p>
        </div>

        <div className="table-card">
          <div className="table-scroll">
            <table className="raci-table">
              <thead>
                <tr>
                  <th scope="col">ภารกิจหลักในกระบวนการผลิตวิดีโอ</th>
                  <th scope="col" className="center">คุณอัจฉรา<br /><small>(Content QA)</small></th>
                  <th scope="col" className="center">คุณฐานิตา<br /><small>(Data/Market QA)</small></th>
                  <th scope="col" className="center">คุณเอกลักษณ์<br /><small>(Story &amp; Casting)</small></th>
                  <th scope="col" className="center">คุณนฤเบศ<br /><small>(Director &amp; Sub-Edit)</small></th>
                  <th scope="col" className="center">คุณภานุพงศ์<br /><small>(Gear, Shoot &amp; Main Edit)</small></th>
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
                  <th scope="row">3. เตรียมอุปกรณ์ทั้งหมด ประสานงานสถานที่ และถ่ายทำหลักหน้ากอง</th>
                  <td className="center"><span className="raci-i">I</span></td>
                  <td className="center"><span className="raci-i">I</span></td>
                  <td className="center"><span className="raci-i">I</span></td>
                  <td className="center"><span className="raci-badge raci-c">C</span></td>
                  <td className="center"><span className="raci-badge raci-r">R</span></td>
                </tr>
                <tr>
                  <th scope="row">4. กำกับการแสดง ควบคุมภาพรวมหน้าเซ็ต และคัดเลือกเทค (Directing)</th>
                  <td className="center"><span className="raci-i">I</span></td>
                  <td className="center"><span className="raci-i">I</span></td>
                  <td className="center"><span className="raci-badge raci-c">C</span></td>
                  <td className="center"><span className="raci-badge raci-r">R</span></td>
                  <td className="center"><span className="raci-badge raci-c">C</span></td>
                </tr>
                <tr>
                  <th scope="row">5. ตัดต่อวิดีโอ เกรดสี ใส่กราฟิก/ซับไตเติล (หลัก / สำรอง)</th>
                  <td className="center"><span className="raci-i">I</span></td>
                  <td className="center"><span className="raci-i">I</span></td>
                  <td className="center"><span className="raci-i">I</span></td>
                  <td className="center"><span className="raci-badge raci-b" title="ตัดต่อสำรอง (Backup)">R2</span></td>
                  <td className="center"><span className="raci-badge raci-r" title="ตัดต่อหลัก (Primary)">R1</span></td>
                </tr>
                <tr>
                  <th scope="row">6. ตรวจผลงานบริษัทต่างๆ และอนุมัติคุณภาพก่อนส่งมอบ (Client Portfolio QA)</th>
                  <td className="center"><span className="raci-badge raci-r">R</span></td>
                  <td className="center"><span className="raci-badge raci-r">R</span></td>
                  <td className="center"><span className="raci-i">I</span></td>
                  <td className="center"><span className="raci-badge raci-c">C</span></td>
                  <td className="center"><span className="raci-badge raci-c">C</span></td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="raci-legend">
            <span><strong>R / R1 (Responsible)</strong> = ผู้รับผิดชอบปฏิบัติหลัก</span>
            <span><strong>R2 (Backup Responsible)</strong> = ผู้รับผิดชอบสำรอง (ตัดต่อสำรอง)</span>
            <span><strong>A (Accountable)</strong> = ผู้อนุมัติกำกับดูแล</span>
            <span><strong>C (Consulted)</strong> = ผู้ร่วมประสานงาน</span>
            <span><strong>I (Informed)</strong> = ผู้รับทราบข้อมูล</span>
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
