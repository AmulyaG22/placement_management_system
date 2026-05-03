import "./LandingPage.css";
export default function LandingPage({ navigate }) {
  return (
    <div className="landing-root">
      <div className="orb orb-1"/><div className="orb orb-2"/><div className="orb orb-3"/>
      <div className="grid-overlay"/>
      <header className="landing-header">
        <div className="logo"><span className="logo-icon">◈</span><span className="logo-text">PlacementPortal</span></div>
        <nav className="header-nav">
        <button className="btn-primary" onClick={() => navigate("login-admin")}>
    👨‍💼 Admin Sign In
  </button>
</nav>
      </header>
      <main className="landing-hero">
        <div className="hero-badge"><span className="badge-dot"/>Campus Placement Management System</div>
        <h1 className="hero-title">Your Career Journey<br/><span className="hero-accent">Starts Here</span></h1>
        <p className="hero-desc">Connect students with top companies. Manage placement drives, track applications, and streamline campus recruitment — all in one elegant platform.</p>
        <div className="hero-cta">
  <button
    className="btn-primary hero-btn"
    onClick={() => navigate("register")}
  >
    🎓 Student Register
  </button>

  <button
    className="btn-secondary hero-btn"
    onClick={() => navigate("login-student")}
  >
    🔐 Student Sign In
  </button>
</div>
        <div className="hero-stats">
          <div className="stat-card glass"><div className="stat-number">500+</div><div className="stat-label">Placements</div></div>
          <div className="stat-card glass"><div className="stat-number">50+</div><div className="stat-label">Companies</div></div>
          <div className="stat-card glass"><div className="stat-number">1200+</div><div className="stat-label">Students</div></div>
        </div>
      </main>
      <footer className="landing-footer"><p>© 2025 PlacementPortal · Built for Campus Excellence</p></footer>
    </div>
  );
}
