function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <p className="hero-tag">YOUR PERFECT SETUP STARTS HERE</p>
        <h2 className="hero-title">
          Build. Buy. <br /> Game. <span>Repeat.</span>
        </h2>
        <p className="hero-desc">
          Top quality PC parts, powerful laptops and cool gadgets,
          everything you need in one place.
        </p>
        <div className="hero-buttons">
          <a className="btn secondary" href="#shop">
            SHOP NOW
          </a>
        </div>
      </div>
      <div className="hero-image">
        <img
          src="https://backend.pcd.com.sa/uploads/Gemini_Generated_Image_uvkmcsuvkmcsuvkm_a945361b97.jpeg"
          alt="pc"
        />
      </div>
    </section>
  );
}

export default Hero;