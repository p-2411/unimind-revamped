function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        {/* Left: logo / brand */}
        <div className="header-logo">
          <span className="logo-mark">U</span>
          <span className="logo-text">UniMind</span>
        </div>

        {/* Right: nav links */}
        <nav className="header-nav">
          <a href="#faq" className="nav-link">
            FAQ
          </a>
          <a href="#login" className="nav-link">
            Login
          </a>
          <button className="nav-cta">
            Sign up free
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Header;
