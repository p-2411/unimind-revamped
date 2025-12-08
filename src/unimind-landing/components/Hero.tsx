function Hero() {
  return (
    <section className="hero">
      <div className="page hero-inner columns columns-2">

        <div className="hero-left">
          <h1>UniMind</h1>
          <h2>Your learning assistant</h2>
          <p className="hero-sub">
            So you get smarter while you scroll.
          </p>

          <button className="hero-cta">Sign up free</button>

          <p className="hero-desc">
            UniMind turns blocked sites into quick learning questions 
            so you stay sharp without even trying.
          </p>
        </div>

        <div className="hero-right">
          <div className="hero-illustration">
            {/* Replace this with a real image later */}
            [ laptop image here ]
          </div>
        </div>

      </div>
    </section>
  );
}
export default Hero;