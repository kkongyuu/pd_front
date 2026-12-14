import { Link } from "react-router-dom";
import "../components/sitemap/SitemapWidget.css"; // สไตล์ของลิงก์ .footer-sitemap-link

function Footer() {
  return (
    <footer>
      <small>&copy; 2025 PD Marketing Innovate. All rights reserved.</small>
      <Link to="/sitemap" className="footer-sitemap-link">
        แผนผังเว็บไซต์
      </Link>
    </footer>
  );
}
export default Footer;
