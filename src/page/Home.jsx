import Hero from "../components/Hero";
import Services from "../components/Services";
import Team from "../components/Team";
import Contact from "../components/Contact";
import VideoHome from "../components/VideoHome";
import Working_with from "../components/content/Homes/workingwith";

// ครอบแต่ละส่วนด้วย <div id="..."> เพื่อให้ลิงก์ /#services, /#team ฯลฯ เลื่อนมาที่ส่วนนั้นได้
// (การเลื่อนทำโดย ScrollManager ใน App.jsx)
function Home() {
  return (
    <main>
      <Hero />
      <div id="services">
        <Services />
      </div>
      <div id="working-with">
        <Working_with />
      </div>
      <div id="video">
        <VideoHome />
      </div>
      <div id="team">
        <Team />
      </div>
      <div id="contact">
        <Contact />
      </div>
    </main>
  );
}

export default Home;