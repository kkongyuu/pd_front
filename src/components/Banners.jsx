import bannerImage from "../assets/img/banner/banner.webp";

function Banner() {
  return (
    <img
      src={bannerImage}
      alt="PD Marketing Innovate"
      className="banner-img"
      width="1440"
      height="440"
      fetchPriority="high"
      decoding="async"
    />
  );
}

export default Banner;
