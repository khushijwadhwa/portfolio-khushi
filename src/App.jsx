import { useState, useEffect, useRef } from "react";

const G = {
  bg: "#fdf8f6", bgWarm: "#faf4f1",
  blush: "#e8b4a0", blushLight: "#f5ddd4", blushDeep: "#c9816a",
  rose: "#b5604a", ink: "#1a1410", inkMid: "#4a3c35",
  inkLight: "#8a7068", line: "#e8ddd8", white: "#ffffff",
  dark: "#1e1410", darkMid: "#2e2420", darkLine: "#3a2e28",
};

const Style = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Outfit:wght@300;400;500;600&display=swap');
    *,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
    html{scroll-behavior:smooth;overflow-x:hidden;max-width:100%}
    body{background:${G.bg};color:${G.ink};font-family:'Outfit',sans-serif;font-weight:300;-webkit-font-smoothing:antialiased;overflow-x:hidden;max-width:100%}
    ::-webkit-scrollbar{width:3px}
    ::-webkit-scrollbar-track{background:${G.blushLight}}
    ::-webkit-scrollbar-thumb{background:${G.blush};border-radius:2px}
    .cormorant{font-family:'Cormorant Garamond',serif}
    a{color:inherit;text-decoration:none}

    @keyframes fadeUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
    @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
    @keyframes whooshLeft{from{opacity:0;transform:translateX(-60px)}to{opacity:1;transform:translateX(0)}}
    @keyframes whooshRight{from{opacity:0;transform:translateX(60px)}to{opacity:1;transform:translateX(0)}}
    @keyframes whooshUp{from{opacity:0;transform:translateY(50px)}to{opacity:1;transform:translateY(0)}}
    @keyframes scaleIn{from{opacity:0;transform:scale(0.92)}to{opacity:1;transform:scale(1)}}
    @keyframes slideInLeft{from{opacity:0;transform:translateX(-80px) skewX(3deg)}to{opacity:1;transform:translateX(0) skewX(0)}}
    @keyframes slideInRight{from{opacity:0;transform:translateX(80px) skewX(-3deg)}to{opacity:1;transform:translateX(0) skewX(0)}}
    @keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
    @keyframes pulse{0%,100%{opacity:.4}50%{opacity:1}}
    @keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
    @keyframes numberReveal{from{opacity:0;transform:translateY(40px) scale(0.8)}to{opacity:.06;transform:translateY(0) scale(1)}}

    .fu1{animation:fadeUp .7s ease .1s forwards;opacity:0}
    .fu2{animation:fadeUp .7s ease .22s forwards;opacity:0}
    .fu3{animation:fadeUp .7s ease .36s forwards;opacity:0}
    .fu4{animation:fadeUp .7s ease .5s forwards;opacity:0}
    .fu5{animation:fadeUp .7s ease .64s forwards;opacity:0}

    .nav-link{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:${G.inkLight};transition:color .25s;cursor:pointer;font-weight:400}
    .nav-link:hover,.nav-link.active{color:${G.rose}}

    /* FIXED: removed top padding offset — pages start right below nav */
    .section{padding:60px 0 80px}
    .container{max-width:1060px;margin:0 auto;padding:0 48px}
    .section-label{font-size:10px;letter-spacing:.22em;text-transform:uppercase;color:${G.blushDeep};font-weight:500;display:flex;align-items:center;gap:12px;margin-bottom:10px}
    .section-label::before{content:'';width:28px;height:1px;background:${G.blushDeep}}

    .skill-pill{display:inline-block;background:${G.blushLight};color:${G.inkMid};border-radius:100px;padding:5px 14px;font-size:12px;font-weight:400;transition:background .25s,color .25s;cursor:default}
    .skill-pill:hover{background:${G.blush};color:${G.white}}

    .tag{font-size:11px;color:${G.blushDeep};background:#fdeee8;border-radius:6px;padding:3px 10px;display:inline-block}
    .tag-dark{font-size:11px;color:#f5c9b8;background:rgba(255,180,140,.12);border-radius:6px;padding:3px 10px;display:inline-block}

    .edu-card{background:${G.white};border-left:3px solid ${G.blush};border-radius:0 12px 12px 0;padding:28px 36px;transition:border-color .3s,box-shadow .3s}
    .edu-card:hover{border-color:${G.rose};box-shadow:4px 0 30px rgba(200,100,70,.08)}

    .extra-card{background:${G.white};border:1px solid ${G.line};border-radius:14px;padding:24px 26px;transition:transform .3s,box-shadow .3s;display:flex;flex-direction:column;position:relative;overflow:hidden}
    .extra-card::after{content:'';position:absolute;bottom:0;left:0;right:0;height:3px;background:${G.blush};transform:scaleX(0);transform-origin:left;transition:transform .35s cubic-bezier(.34,1.56,.64,1)}
    .extra-card:hover{transform:translateY(-4px);box-shadow:0 16px 48px rgba(200,120,90,.11)}
    .extra-card:hover::after{transform:scaleX(1)}

    .cert-card{background:${G.white};border:1px solid ${G.line};border-radius:14px;overflow:hidden;transition:transform .3s,box-shadow .3s;display:flex;flex-direction:column}
    .cert-card:hover{transform:translateY(-4px);box-shadow:0 16px 40px rgba(200,120,90,.12)}

    .media-slot{width:100%;border-radius:12px;border:2px dashed ${G.line};background:${G.blushLight}22;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;color:${G.inkLight};font-size:12px;letter-spacing:.06em;text-align:center;padding:20px;cursor:default;transition:border-color .3s}
    .media-slot:hover{border-color:${G.blush}}
    .media-slot-dark{border-color:${G.darkLine};background:rgba(255,255,255,.03);color:#8a7068}

    .img-frame{width:100%;border-radius:12px;overflow:hidden;border:1px solid ${G.line};background:#f8f8f8;display:flex;align-items:center;justify-content:center}
    .img-frame-dark{border-color:${G.darkLine};background:#0d0a08}

    .btn-main{background:${G.rose};color:#fff;border:none;padding:13px 34px;border-radius:100px;font-family:'Outfit',sans-serif;font-size:13px;font-weight:400;letter-spacing:.06em;cursor:pointer;transition:background .3s,transform .3s}
    .btn-main:hover{background:${G.blushDeep};transform:translateY(-2px)}
    .btn-outline{background:transparent;color:${G.inkMid};border:1px solid ${G.line};padding:12px 30px;border-radius:100px;font-family:'Outfit',sans-serif;font-size:13px;cursor:pointer;letter-spacing:.04em;transition:border-color .3s,color .3s}
    .btn-outline:hover{border-color:${G.blush};color:${G.rose}}
    .btn-ghost-dark{background:transparent;color:#e8c4b4;border:1px solid #5a4a42;padding:12px 28px;border-radius:100px;font-family:'Outfit',sans-serif;font-size:13px;cursor:pointer;letter-spacing:.04em;transition:border-color .3s,color .3s,background .3s}
    .btn-ghost-dark:hover{border-color:${G.blush};color:#fff;background:rgba(255,255,255,.05)}

    /* Projects page */
    .proj-section{display:flex;align-items:center;position:relative;overflow:hidden;padding:72px 0;width:100%;max-width:100vw}
    .proj-section-light{background:${G.bg}}
    .proj-section-warm{background:${G.bgWarm}}
    .proj-section-dark{background:${G.dark}}
    .proj-section-darkMid{background:${G.darkMid}}

    .proj-inner{max-width:1160px;margin:0 auto;padding:0 48px;display:grid;gap:56px;align-items:center;width:100%}
    .proj-inner-normal{grid-template-columns:1fr 1fr}
    .proj-inner-reverse{grid-template-columns:1fr 1fr;direction:rtl}
    .proj-inner-reverse > *{direction:ltr}

    .proj-big-num{position:absolute;font-family:'Cormorant Garamond',serif;font-size:clamp(100px,14vw,220px);font-weight:600;line-height:1;pointer-events:none;user-select:none;opacity:.05;color:${G.rose};bottom:-10px;right:0;letter-spacing:-.04em;overflow:hidden;white-space:nowrap;max-width:45vw;text-overflow:clip}
    .proj-big-num-dark{color:#ffffff;opacity:.04}

    .proj-tag-bar{display:flex;gap:8px;flex-wrap:wrap;margin:16px 0 24px}

    .feature-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:24px}
    .feature-chip{background:${G.blushLight};border-radius:10px;padding:12px 14px;display:flex;gap:10px;align-items:flex-start}
    .feature-chip-dark{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:12px 14px;display:flex;gap:10px;align-items:flex-start}

    .stat-pill{background:${G.rose};color:#fff;border-radius:100px;padding:4px 14px;font-size:12px;font-weight:500;display:inline-flex;align-items:center;gap:6px}

    .screenshots-2{display:grid;grid-template-columns:1fr 1fr;gap:10px}
    .screenshots-1{display:grid;grid-template-columns:1fr;gap:10px}

    /* FIXED: hero grid tighter for 100% zoom */
    .hero-grid{display:grid;grid-template-columns:240px 1fr;gap:56px;align-items:center}
    .about-grid{display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:start}
    .footer-row{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px}

    /* Scroll reveal */
    .reveal{opacity:0;transition:opacity .8s cubic-bezier(.25,.46,.45,.94),transform .8s cubic-bezier(.34,1.2,.64,1)}
    .reveal.from-left{transform:translateX(-40px)}
    .reveal.from-right{transform:translateX(40px)}
    .reveal.from-bottom{transform:translateY(40px)}
    .reveal.scale-up{transform:scale(0.92)}
    .reveal.visible{opacity:1;transform:none}

    .reveal-d1{transition-delay:.05s}
    .reveal-d2{transition-delay:.15s}
    .reveal-d3{transition-delay:.25s}
    .reveal-d4{transition-delay:.35s}
    .reveal-d5{transition-delay:.45s}

    /* Extracurriculars */
    .cert-grid-2{display:grid;grid-template-columns:repeat(2,1fr);gap:20px}
    .activity-grid-3{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
    .cert-thumb-wrap{height:140px;overflow:hidden;background:#f8f4f2;display:flex;align-items:center;justify-content:center;border-bottom:1px solid ${G.line};cursor:zoom-in}
    .cert-thumb-wrap img{width:100%;height:100%;object-fit:contain;transition:transform .4s ease}
    .cert-thumb-wrap:hover img{transform:scale(1.05)}

    /* Progress bar */
    .prog-bar-bg{height:4px;background:${G.line};border-radius:2px;overflow:hidden;margin-top:8px}
    .prog-bar-fill{height:100%;background:linear-gradient(90deg,${G.blush},${G.rose});border-radius:2px;transition:width 1.2s cubic-bezier(.34,1.2,.64,1)}
    .prog-bar-fill-dark{background:linear-gradient(90deg,#e8a090,#f5c9b8)}

    @media(max-width:1400px){
      .proj-inner{padding:0 40px;gap:52px}
      .hero-grid{gap:48px}
    }
    @media(max-width:1366px){
      .proj-inner{padding:0 36px;gap:48px}
      .hero-grid{grid-template-columns:220px 1fr;gap:40px}
      .container{padding:0 40px}
    }
    @media(max-width:1200px){
      .hero-grid{grid-template-columns:210px 1fr;gap:40px}
      .proj-inner{padding:0 32px;gap:44px}
      .container{padding:0 36px}
    }
    @media(max-width:1024px){
      .proj-inner{padding:0 28px;gap:40px}
      .hero-grid{grid-template-columns:200px 1fr;gap:32px}
    }
    @media(max-width:900px){
      .hero-grid{grid-template-columns:1fr;text-align:center;gap:40px}
      .hero-photo{margin:0 auto!important}
      .hero-social{justify-content:center!important}
      .hero-buttons{justify-content:center!important}
      .hero-chips{justify-content:center!important}
      .about-grid{grid-template-columns:1fr;gap:40px}
      .proj-inner-normal,.proj-inner-reverse{grid-template-columns:1fr;direction:ltr}
      .proj-inner{padding:0 24px;gap:36px}
      .proj-section{padding:56px 0}
      .proj-big-num{font-size:100px;opacity:.04}
      .cert-grid-2{grid-template-columns:1fr}
      .activity-grid-3{grid-template-columns:1fr 1fr}
    }
    @media(max-width:768px){
      .container{padding:0 20px}
      .section{padding:44px 0 36px}
      .nav-links{display:none!important}
      .proj-inner{padding:0 16px;gap:28px}
      .edu-card{padding:16px 18px!important}
      .extra-card{padding:16px 18px!important}
      .feature-grid{grid-template-columns:1fr}
      .footer-row{flex-direction:column;text-align:center;gap:8px}
      .screenshots-2{grid-template-columns:1fr 1fr}
    }
    @media(max-width:480px){
      .screenshots-2{grid-template-columns:1fr}
      .activity-grid-3{grid-template-columns:1fr}
      .hero-grid{gap:24px}
      .proj-section{padding:40px 0}
      .proj-inner{padding:0 16px}
      .container{padding:0 16px}
      .proj-big-num{display:none}
    }
  `}</style>
);

/* ── SCROLL REVEAL HOOK ── */
function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  });
}

/* ── MEDIA SLOT ── */
function MediaSlot({ src, alt, type = "image", height = 220, hint, dark = false }) {
  const [loaded, setLoaded] = useState(false);
  const [err, setErr] = useState(false);
  if (type === "video") {
    return (
      <div>
        <div style={{ fontSize: 10, letterSpacing: ".12em", textTransform: "uppercase", color: dark ? "#8a7068" : G.inkLight, marginBottom: 10 }}>{hint || "Project Demo"}</div>
        {src && !err ? (
          <video src={src} controls style={{ width: "100%", borderRadius: 12, border: `1px solid ${dark ? G.darkLine : G.line}`, maxHeight: height }} onError={() => setErr(true)} />
        ) : (
          <div className={`media-slot ${dark ? "media-slot-dark" : ""}`} style={{ height }}>
            <span style={{ fontSize: 28 }}>🎬</span>
            <span>Add: <strong>public/{src || "demo.mp4"}</strong></span>
          </div>
        )}
      </div>
    );
  }
  return (
    <div>
      {hint && <div style={{ fontSize: 10, letterSpacing: ".12em", textTransform: "uppercase", color: dark ? "#8a7068" : G.inkLight, marginBottom: 10 }}>{hint}</div>}
      {src && !err ? (
        <div className={`img-frame ${dark ? "img-frame-dark" : ""}`} style={{ height }}>
          <img src={src} alt={alt || ""} style={{ width: "100%", height: "100%", objectFit: "contain", display: loaded ? "block" : "none" }}
            onLoad={() => setLoaded(true)} onError={() => setErr(true)} />
          {!loaded && <div className={`media-slot ${dark ? "media-slot-dark" : ""}`} style={{ height }}><span>⏳</span></div>}
        </div>
      ) : (
        <div className={`media-slot ${dark ? "media-slot-dark" : ""}`} style={{ height }}>
          <span style={{ fontSize: 28 }}>🖼️</span>
          <span>Add: <strong>public/{src || "screenshot.png"}</strong></span>
        </div>
      )}
    </div>
  );
}

/* ── NAV ── */
function Nav({ page, setPage }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  const links = ["Home", "About", "Projects", "Education", "Extracurriculars"];
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 999,
      padding: "0 clamp(16px, 4vw, 48px)", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between",
      background: scrolled ? "rgba(253,248,246,0.93)" : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: scrolled ? `1px solid ${G.line}` : "none",
      transition: "all .4s ease",
    }}>
      <div className="cormorant" onClick={() => setPage("Home")} style={{ fontSize: 22, fontWeight: 600, color: G.rose, cursor: "pointer" }}>KW</div>
      <div className="nav-links" style={{ display: "flex", gap: 32, alignItems: "center" }}>
        {links.map(l => (
          <span key={l} className={`nav-link ${page === l ? "active" : ""}`} onClick={() => setPage(l)}>{l}</span>
        ))}
      </div>
      <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
        {[["GitHub", "https://github.com/khushijwadhwa"], ["LinkedIn", "https://linkedin.com/in/khushi-wadhwa-540262364"]].map(([label, href]) => (
          <a key={label} href={href} target="_blank" rel="noreferrer" style={{ fontSize: 12, color: G.inkLight, letterSpacing: ".08em", transition: "color .2s" }}
            onMouseEnter={e => e.target.style.color = G.rose}
            onMouseLeave={e => e.target.style.color = G.inkLight}>{label} ↗</a>
        ))}
      </div>
    </nav>
  );
}

/* ── HOME ── */
function Home({ setPage }) {
  return (
    <section style={{ paddingTop: 80, paddingBottom: 60, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: -80, right: 0, width: 420, height: 420, borderRadius: "50%", background: `radial-gradient(circle,${G.blushLight} 0%,transparent 70%)`, pointerEvents: "none", animation: "float 8s ease-in-out infinite", transform: "translateX(30%)" }} />
      <div style={{ position: "absolute", bottom: 40, left: 0, width: 260, height: 260, borderRadius: "50%", background: "radial-gradient(circle,#fde8e0 0%,transparent 70%)", pointerEvents: "none", animation: "float 10s ease-in-out 2s infinite", transform: "translateX(-30%)" }} />
      <div className="container" style={{ position: "relative", height: "100%", display: "flex", alignItems: "center" }}>
        <div className="hero-grid fu1" style={{ width: "100%" }}>
          {/* LEFT: Photo */}
          <div className="hero-photo" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
            <div style={{ position: "relative", width: 220, height: 280, borderRadius: 24, overflow: "hidden", boxShadow: `0 30px 80px rgba(200,120,90,.15), 0 0 0 6px ${G.white}, 0 0 0 7px ${G.line}`, background: G.blushLight, flexShrink: 0 }}>
              <img src="/me.jpg" alt="Khushi Wadhwa" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center", position: "absolute", inset: 0, zIndex: 2 }} onError={e => e.currentTarget.style.display = "none"} />
              <div style={{ position: "absolute", inset: 0, zIndex: 1, background: `linear-gradient(160deg,${G.blushLight},#fde8e0)`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10 }}>
                <span style={{ fontSize: 48 }}>🌸</span>
                <span style={{ fontSize: 10, color: G.inkLight, letterSpacing: ".1em", textAlign: "center" }}>ADD PHOTO<br />public/me.jpg</span>
              </div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div className="cormorant" style={{ fontSize: 18, fontWeight: 500, color: G.ink }}>Khushi Wadhwa</div>
              <div style={{ fontSize: 11, color: G.inkLight, letterSpacing: ".12em", textTransform: "uppercase", marginTop: 4 }}>Mumbai, India</div>
            </div>
            <div className="hero-social" style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center" }}>
              {[["GitHub", "https://github.com/khushijwadhwa"], ["LinkedIn", "https://linkedin.com/in/khushi-wadhwa-540262364"]].map(([label, href]) => (
                <a key={label} href={href} target="_blank" rel="noreferrer">
                  <span style={{ fontSize: 11, padding: "5px 14px", borderRadius: 100, border: `1px solid ${G.line}`, color: G.inkMid, background: G.white, cursor: "pointer", letterSpacing: ".04em", display: "block", transition: "border-color .2s,color .2s" }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = G.blush; e.currentTarget.style.color = G.rose; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = G.line; e.currentTarget.style.color = G.inkMid; }}
                  >{label} ↗</span>
                </a>
              ))}
            </div>
          </div>

          {/* RIGHT: Text */}
          <div>
            <div className="section-label fu2">Computer Engineering Student</div>
            <h1 className="cormorant fu3" style={{ fontSize: "clamp(42px,5vw,72px)", fontWeight: 300, lineHeight: 1.0, letterSpacing: "-.01em", color: G.ink, marginTop: 8 }}>
              Hello, I'm<br /><span style={{ color: G.rose, fontStyle: "italic" }}>Khushi.</span>
            </h1>
            <p className="fu3" style={{ marginTop: 24, fontSize: 14, lineHeight: 1.95, color: G.inkMid, maxWidth: 480 }}>
              Third-year Computer Engineering student at SPIT with an 8.33 CGPA with a strong interest in the intersection of technology and business. Keen to explore and learn roles across sales, marketing, and management.
            </p>
            <div className="fu4 hero-buttons" style={{ display: "flex", gap: 14, marginTop: 36, flexWrap: "wrap" }}>
              <button className="btn-main" onClick={() => setPage("Projects")}>View Projects</button>
              <button className="btn-outline" onClick={() => setPage("Education")}>Education</button>
            </div>
            {/* REMOVED: hero stats section (8.33 CGPA / 4 Projects / 5+ Activities) */}
            <div className="fu5 hero-chips" style={{ marginTop: 36, paddingTop: 24, borderTop: `1px solid ${G.line}`, display: "flex", gap: 28, flexWrap: "wrap" }}>
              {[["🎓", "SPIT, Mumbai"], ["🌱", "Minors in Banking"], ["💡", "ML · Full Stack · Mgmt"]].map(([icon, txt]) => (
                <div key={txt} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 15 }}>{icon}</span>
                  <span style={{ fontSize: 12, color: G.inkMid }}>{txt}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── ABOUT ── */
function About() {
  useScrollReveal();
  const skills = {
    "Languages": ["Python", "C", "SQL", "Java", "JavaScript", "HTML/CSS"],
    "Technologies": ["DBMS", "OOPs", "Data Visualization", "Operating Systems", "Computer Networks"],
    "Libraries & Tools": ["NumPy", "Pandas", "Scikit-learn", "Matplotlib", "Git", "VS Code", "Google Colab"],
  };
  return (
    <section className="section" style={{ background: G.bgWarm }}>
      <div className="container">
        <div className="about-grid">
          <div className="reveal from-left">
            <div className="section-label">About Me</div>
            <h2 className="cormorant" style={{ fontSize: 44, fontWeight: 300, lineHeight: 1.15, marginTop: 8, marginBottom: 28 }}>
              Building bridges between<br /><em style={{ color: G.rose }}>technology & strategy</em>
            </h2>
            <p style={{ fontSize: 14, lineHeight: 1.95, color: G.inkMid, marginBottom: 20 }}>
              I'm a third-year Computer Engineering student developing strong analytical and problem-solving skills through technical coursework and hands-on projects.
            </p>
            <p style={{ fontSize: 14, lineHeight: 1.95, color: G.inkMid, marginBottom: 20 }}>
              I'm deeply interested in pursuing a Master's in Management to broaden my perspective on business operations, leadership, and strategic decision-making.
            </p>
            <p style={{ fontSize: 14, lineHeight: 1.95, color: G.inkMid }}>
              Outside academics, I mentor children at Abhudyay (SPJIMR) and led Public Relations for the Sports Committee at SPIT.
            </p>
          </div>
          <div className="reveal from-right">
            <div className="section-label" style={{ marginBottom: 28 }}>Technical Skills</div>
            {Object.entries(skills).map(([cat, items]) => (
              <div key={cat} style={{ marginBottom: 28 }}>
                <div style={{ fontSize: 11, letterSpacing: ".1em", textTransform: "uppercase", color: G.inkLight, marginBottom: 12, fontWeight: 400 }}>{cat}</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {items.map(s => <span key={s} className="skill-pill">{s}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── PROJECT SECTION COMPONENT ── */
function ProjectSection({ number, dark, reverse, children }) {
  useScrollReveal();
  const bgMap = {
    light: G.bg,
    warm: G.bgWarm,
    dark: G.dark,
    darkMid: G.darkMid,
  };
  const bg = bgMap[dark] || G.bg;
  return (
    <div className="proj-section" style={{ background: bg, width: "100%" }}>
      <div className={`proj-big-num ${dark === "dark" || dark === "darkMid" ? "proj-big-num-dark" : ""}`}>{number}</div>
      <div className={`proj-inner ${reverse ? "proj-inner-reverse" : "proj-inner-normal"}`}>
        {children}
      </div>
    </div>
  );
}

/* ── PROJECTS ── */
function Projects() {
  useScrollReveal();
  return (
    <div style={{ width: "100%", overflowX: "hidden" }}>
      {/* ── Header ── */}
      <div style={{ background: G.bg, padding: "48px clamp(16px,5vw,64px) 40px", width: "100%" }}>
        <div style={{ maxWidth: 1160, margin: "0 auto" }}>
          <div className="reveal from-bottom section-label">Work</div>
          <h2 className="cormorant reveal from-bottom reveal-d1" style={{ fontSize: "clamp(48px,6vw,88px)", fontWeight: 300, lineHeight: 1, marginTop: 10 }}>
            Selected <em style={{ color: G.rose }}>Projects</em>
          </h2>
          <p className="reveal from-bottom reveal-d2" style={{ fontSize: 14, color: G.inkMid, marginTop: 20, maxWidth: 480, lineHeight: 1.8 }}>
            Four projects spanning machine learning, full-stack engineering, AR/mobile, and student utility tools.
          </p>
        </div>
      </div>

      {/* ══ PROJECT 01 — AR Navigation (WARM) ══ */}
      <ProjectSection number="01" dark="warm" reverse={false}>
        {/* LEFT: Info */}
        <div className="reveal from-left">
          <span style={{ fontSize: 10, letterSpacing: ".18em", textTransform: "uppercase", color: G.blushDeep, fontWeight: 500 }}>Full Stack · Mobile</span>
          <h3 className="cormorant" style={{ fontSize: "clamp(32px,3.5vw,52px)", fontWeight: 300, color: G.ink, marginTop: 8, lineHeight: 1.1 }}>
            AR-Based Indoor<br /><em style={{ color: G.rose }}>Navigation</em>
          </h3>
          <p style={{ fontSize: 13.5, lineHeight: 1.9, color: G.inkMid, marginTop: 20, marginBottom: 8 }}>
            Real-time AR-based indoor route assistance with a React Native mobile interface and Node.js backend for dynamic path rendering and location-based instructions.
          </p>
          <div className="proj-tag-bar">
            {["React Native", "Expo AR", "Node.js", "Express"].map(t => <span key={t} className="tag">{t}</span>)}
          </div>
          <div className="feature-grid">
            {[["📍", "Live AR overlays", "Real-time route rendering in camera view"],
              ["🗺️", "Dynamic pathfinding", "Location-aware navigation instructions"],
              ["📱", "React Native UI", "Smooth cross-platform mobile experience"],
              ["⚙️", "Node.js backend", "Express REST API for route & map data"]
            ].map(([icon, title, desc]) => (
              <div key={title} className="feature-chip">
                <span style={{ fontSize: 18, flexShrink: 0 }}>{icon}</span>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 500, color: G.ink }}>{title}</div>
                  <div style={{ fontSize: 11, color: G.inkLight, marginTop: 2, lineHeight: 1.5 }}>{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* RIGHT: Media */}
        <div className="reveal from-right reveal-d2" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div className="screenshots-2">
            <div className="img-frame" style={{ height: 200 }}>
              <img src="/projects/AR-SCREEN1.png" alt="AR screen 1" style={{ width: "100%", height: "100%", objectFit: "contain" }} onError={e => e.currentTarget.parentNode.innerHTML = '<div class="media-slot" style="height:200px"><span style="font-size:24px">🖼️</span><span style="font-size:11px">AR-SCREEN1.png</span></div>'} />
            </div>
            <div className="img-frame" style={{ height: 200 }}>
              <img src="/projects/AR-SCREEN2.png" alt="AR screen 2" style={{ width: "100%", height: "100%", objectFit: "contain" }} onError={e => e.currentTarget.parentNode.innerHTML = '<div class="media-slot" style="height:200px"><span style="font-size:24px">🖼️</span><span style="font-size:11px">AR-SCREEN2.png</span></div>'} />
            </div>
          </div>
          <MediaSlot src="/projects/AR-DEMO.mp4" type="video" height={200} hint="Live Demo" />
        </div>
      </ProjectSection>

      {/* ══ PROJECT 02 — Attendance Tracker (DARK) ══ */}
      <ProjectSection number="02" dark="dark" reverse={true}>
        {/* RIGHT (rendered left due to reverse): Info */}
        <div className="reveal from-right">
          <span style={{ fontSize: 10, letterSpacing: ".18em", textTransform: "uppercase", color: G.blush, fontWeight: 500 }}>Student Utility · Firebase</span>
          <h3 className="cormorant" style={{ fontSize: "clamp(32px,3.5vw,52px)", fontWeight: 300, color: "#fff", marginTop: 8, lineHeight: 1.1 }}>
            Student Attendance<br /><em style={{ color: G.blush }}>Tracker</em>
          </h3>
          <p style={{ fontSize: 13.5, lineHeight: 1.9, color: "#c8b0a8", marginTop: 20, marginBottom: 4 }}>
            A smart, student-first attendance tool powered by Firebase. Students set their own <strong style={{ color: "#e8c4b4", fontWeight: 500 }}>required attendance threshold</strong> and instantly simulate how skipping upcoming lectures would affect their standing — so they can make informed decisions before missing class.
          </p>
          <div style={{ marginTop: 14, marginBottom: 4, padding: "14px 18px", borderRadius: 12, background: "rgba(232,180,160,.08)", border: "1px solid rgba(232,180,160,.18)" }}>
            <div style={{ fontSize: 11, letterSpacing: ".1em", textTransform: "uppercase", color: G.blush, marginBottom: 10, fontWeight: 500 }}>Key Student Features</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {[
                ["🎯", "Set your own target attendance % — personalised per student"],
                ["📉", "Skip simulator — enter N lectures to skip, see your projected %"],
                ["📊", "Subject-wise breakdown with live Firebase sync"],
              ].map(([icon, text]) => (
                <div key={text} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <span style={{ fontSize: 15, flexShrink: 0, marginTop: 1 }}>{icon}</span>
                  <span style={{ fontSize: 12.5, color: "#c8b0a8", lineHeight: 1.6 }}>{text}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="proj-tag-bar" style={{ marginTop: 16 }}>
            {["Firebase Realtime DB", "Firebase Auth", "JavaScript", "HTML/CSS"].map(t => <span key={t} className="tag-dark">{t}</span>)}
          </div>
        </div>
        {/* LEFT (rendered right due to reverse): Media */}
        <div className="reveal from-left reveal-d2" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {/* REPLACED: 2-screenshot grid with 3 screenshots including the new one */}
          <div className="screenshots-2">
            <div className="img-frame img-frame-dark" style={{ height: 210 }}>
              <img src="/projects/ATTENDANCE-SCREEN1.png" alt="Attendance tracker screen 1" style={{ width: "100%", height: "100%", objectFit: "contain" }} onError={e => e.currentTarget.parentNode.innerHTML = '<div class="media-slot media-slot-dark" style="height:210px"><span style="font-size:24px">🖼️</span><span style="font-size:11px;color:#8a7068">ATTENDANCE-SCREEN1.png</span></div>'} />
            </div>
            <div className="img-frame img-frame-dark" style={{ height: 210 }}>
              <img src="/projects/ATTENDANCE-SCREEN2.png" alt="Attendance tracker screen 2" style={{ width: "100%", height: "100%", objectFit: "contain" }} onError={e => e.currentTarget.parentNode.innerHTML = '<div class="media-slot media-slot-dark" style="height:210px"><span style="font-size:24px">🖼️</span><span style="font-size:11px;color:#8a7068">ATTENDANCE-SCREEN2.png</span></div>'} />
            </div>
          </div>
          {/* NEW: Third screenshot slot */}
          <div className="img-frame img-frame-dark" style={{ height: 210 }}>
            <img src="/projects/ATTENDANCE-SCREEN3.png" alt="Attendance tracker screen 3" style={{ width: "100%", height: "100%", objectFit: "contain" }} onError={e => e.currentTarget.parentNode.innerHTML = '<div class="media-slot media-slot-dark" style="height:210px;border-radius:12px"><span style="font-size:24px">🖼️</span><span style="font-size:11px;color:#8a7068">ATTENDANCE-SCREEN3.png</span></div>'} />
          </div>
        </div>
      </ProjectSection>

      {/* ══ PROJECT 03 — InstaCare (LIGHT) ══ */}
      <ProjectSection number="03" dark="light" reverse={false}>
        {/* LEFT: Info */}
        <div className="reveal from-left">
          <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 6, flexWrap: "wrap" }}>
            <span style={{ fontSize: 10, letterSpacing: ".18em", textTransform: "uppercase", color: G.blushDeep, fontWeight: 500 }}>Software Engineering · Unit Testing</span>
            <span className="stat-pill">✓ 17/17 Tests</span>
          </div>
          <h3 className="cormorant" style={{ fontSize: "clamp(32px,3.5vw,52px)", fontWeight: 300, color: G.ink, marginTop: 8, lineHeight: 1.1 }}>
            InstaCare —<br /><em style={{ color: G.rose }}>Healthcare System</em>
          </h3>
          <p style={{ fontSize: 13.5, lineHeight: 1.9, color: G.inkMid, marginTop: 20, marginBottom: 8 }}>
            Full-stack Healthcare Appointment Management System with JWT role access across Patient, Doctor, and Admin tiers. Features real-time conflict detection, smart scheduling, and an admin analytics dashboard.
          </p>
          <p style={{ fontSize: 13.5, lineHeight: 1.9, color: G.inkMid, marginBottom: 8 }}>
            A comprehensive Jest & Supertest test suite achieved a perfect <strong style={{ fontWeight: 500, color: G.rose }}>17/17 pass rate</strong> across Authorization, Registration, Appointments & Analytics modules.
          </p>
          <div className="proj-tag-bar">
            {["Node.js", "Express", "Firebase", "Jest", "Supertest", "JWT"].map(t => <span key={t} className="tag">{t}</span>)}
          </div>
          {/* REMOVED: "Instant alerts" chip — now only 3 feature chips */}
          <div className="feature-grid">
            {[["🔐", "JWT Auth", "Role-based access: Patient · Doctor · Admin"],
              ["📅", "Smart Scheduling", "Real-time conflict detection & resolution"],
              ["📊", "Analytics", "Admin dashboard with key health metrics"],
              ["🧪", "17/17 Tests", "Full Jest + Supertest coverage suite"]
            ].map(([icon, title, desc]) => (
              <div key={title} className="feature-chip">
                <span style={{ fontSize: 18, flexShrink: 0 }}>{icon}</span>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 500, color: G.ink }}>{title}</div>
                  <div style={{ fontSize: 11, color: G.inkLight, marginTop: 2, lineHeight: 1.5 }}>{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* RIGHT: Media */}
        <div className="reveal from-right reveal-d2" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div className="screenshots-2">
            <div className="img-frame" style={{ height: 200 }}>
              <img src="/projects/INSTACARE-UI.png" alt="InstaCare UI" style={{ width: "100%", height: "100%", objectFit: "contain" }} onError={e => e.currentTarget.parentNode.innerHTML = '<div class="media-slot" style="height:200px"><span style="font-size:24px">🖼️</span><span style="font-size:11px">INSTACARE-UI.png</span></div>'} />
            </div>
            <div className="img-frame" style={{ height: 200 }}>
              <img src="/projects/INSTACARE-JEST.png" alt="Jest test output" style={{ width: "100%", height: "100%", objectFit: "contain" }} onError={e => e.currentTarget.parentNode.innerHTML = '<div class="media-slot" style="height:200px"><span style="font-size:24px">🖼️</span><span style="font-size:11px">INSTACARE-JEST.png</span></div>'} />
            </div>
          </div>
          {/* Test results widget */}
          <div style={{ background: G.bgWarm, border: `1px solid ${G.line}`, borderRadius: 14, padding: "16px 20px" }}>
            <div style={{ fontSize: 11, letterSpacing: ".1em", textTransform: "uppercase", color: G.blushDeep, marginBottom: 12, fontWeight: 500 }}>Test Coverage</div>
            {[["Authorization", 4, 4], ["Registration", 4, 4], ["Appointments", 5, 5], ["Analytics", 4, 4]].map(([mod, pass, total]) => (
              <div key={mod} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <span style={{ fontSize: 12, color: G.inkMid }}>{mod}</span>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ display: "flex", gap: 3 }}>
                    {Array.from({ length: total }).map((_, i) => (
                      <div key={i} style={{ width: 10, height: 10, borderRadius: 2, background: i < pass ? "#7bbf7b" : G.line }} />
                    ))}
                  </div>
                  <span style={{ fontSize: 11, color: "#7bbf7b", fontWeight: 500 }}>{pass}/{total}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </ProjectSection>

      {/* ══ PROJECT 04 — Fraud Detection (DARK) ══ */}
      <ProjectSection number="04" dark="darkMid" reverse={true}>
        {/* RIGHT (rendered left due to reverse): Info */}
        <div className="reveal from-right">
          <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 6, flexWrap: "wrap" }}>
            <span style={{ fontSize: 10, letterSpacing: ".18em", textTransform: "uppercase", color: G.blush, fontWeight: 500 }}>Machine Learning · Python</span>
            <span className="stat-pill" style={{ background: "rgba(232,180,160,.15)", color: G.blush, border: "1px solid rgba(232,180,160,.25)" }}>★ AUC 0.9981</span>
          </div>
          <h3 className="cormorant" style={{ fontSize: "clamp(32px,3.5vw,52px)", fontWeight: 300, color: "#fff", marginTop: 8, lineHeight: 1.1 }}>
            Payment Fraud<br /><em style={{ color: G.blush }}>Detection</em>
          </h3>
          <p style={{ fontSize: 13.5, lineHeight: 1.9, color: "#c8b0a8", marginTop: 20, marginBottom: 8 }}>
            ML system to detect fraudulent online payment transactions on a 50,000-row Kaggle dataset. Applied preprocessing, EDA with correlation heatmaps, and one-hot encoding before training four models.
          </p>
          <p style={{ fontSize: 13.5, lineHeight: 1.9, color: "#c8b0a8", marginBottom: 8 }}>
            XGBoost achieved a validation AUC of <strong style={{ color: "#e8c4b4", fontWeight: 500 }}>0.9981</strong>. Guided by Prof. Nikita Mishra, SPIT.
          </p>
          <div className="proj-tag-bar">
            {["Python", "XGBoost", "Random Forest", "SVM", "Scikit-learn", "Seaborn"].map(t => <span key={t} className="tag-dark">{t}</span>)}
          </div>
          {/* AUC score grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 4 }}>
            {[["0.9981", "XGBoost", true], ["0.9892", "Random Forest", false], ["0.9812", "SVC", false], ["0.9703", "Logistic Reg.", false]].map(([val, label, highlight]) => (
              <div key={label} style={{ background: highlight ? "rgba(232,180,160,.12)" : "rgba(255,255,255,.04)", border: `1px solid ${highlight ? "rgba(232,180,160,.3)" : "rgba(255,255,255,.07)"}`, borderRadius: 10, padding: "14px 12px", textAlign: "center" }}>
                <div className="cormorant" style={{ fontSize: 24, fontWeight: highlight ? 500 : 300, color: highlight ? G.blush : "#c8b0a8" }}>{val}</div>
                <div style={{ fontSize: 10, color: "#7a6060", marginTop: 4 }}>{label}</div>
                {highlight && <div style={{ fontSize: 9, color: G.blush, letterSpacing: ".08em", marginTop: 4, textTransform: "uppercase" }}>Best</div>}
              </div>
            ))}
          </div>
        </div>
        {/* LEFT (rendered right due to reverse): Charts */}
        <div className="reveal from-left reveal-d2" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div className="img-frame img-frame-dark" style={{ height: 230 }}>
            <img src="/projects/fraud_model_comparison.png" alt="Model comparison chart"
              style={{ width: "100%", height: "100%", objectFit: "contain" }}
              onError={e => e.currentTarget.parentNode.innerHTML = '<div class="media-slot media-slot-dark" style="height:230px"><span style="font-size:24px">📊</span><span style="font-size:11px;color:#8a7068">fraud_model_comparison.png</span></div>'} />
          </div>
          <div className="img-frame img-frame-dark" style={{ height: 230 }}>
            <img src="/projects/fraud_roc_curves.png" alt="ROC curves"
              style={{ width: "100%", height: "100%", objectFit: "contain" }}
              onError={e => e.currentTarget.parentNode.innerHTML = '<div class="media-slot media-slot-dark" style="height:230px"><span style="font-size:24px">📈</span><span style="font-size:11px;color:#8a7068">fraud_roc_curves.png</span></div>'} />
          </div>
        </div>
      </ProjectSection>
    </div>
  );
}

/* ── EDUCATION ── */
const edu = [
  { school: "Sardar Patel Institute of Technology", degree: "B.Tech in Computer Engineering", detail: "Minors in Banking by Barclays", period: "Aug 2023 – Present", score: "8.33 CGPA" },
  { school: "Alpha Jr. College of Science and Commerce", degree: "Higher Secondary Education (Science)", detail: "MHT-CET Percentile: 99.82  ·  CET Rank: 371  ·  JEE Percentile: 98.18", period: "Aug 2021 – Jun 2023", score: "99.82 %ile" },
  { school: "Cambridge School", degree: "Secondary School Certificate (Class X)", detail: "Percentage: 98.575%", period: "Completed 2021", score: "98.575%" },
];
function Education() {
  useScrollReveal();
  return (
    <section className="section" style={{ background: G.bgWarm }}>
      <div className="container">
        <div style={{ marginBottom: 48 }}>
          <div className="section-label reveal from-bottom">Academic Background</div>
          <h2 className="cormorant reveal from-bottom reveal-d1" style={{ fontSize: 44, fontWeight: 300, marginTop: 8 }}><em style={{ color: G.rose }}>Education</em></h2>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {edu.map((e, i) => (
            <div key={i} className={`edu-card reveal from-left reveal-d${i + 1}`}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <h3 className="cormorant" style={{ fontSize: 22, fontWeight: 400, color: G.ink }}>{e.school}</h3>
                  <div style={{ fontSize: 13, color: G.inkMid, marginTop: 6 }}>{e.degree}</div>
                  <div style={{ fontSize: 12, color: G.inkLight, marginTop: 4 }}>{e.detail}</div>
                </div>
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <div className="cormorant" style={{ fontSize: 22, fontWeight: 600, color: G.rose }}>{e.score}</div>
                  <div style={{ fontSize: 12, color: G.inkLight, marginTop: 4 }}>{e.period}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── EXTRACURRICULARS ── */
const certItems = [
  { icon: "🔷", title: "Deloitte — Data Analytics Job Simulation", desc: "Practical tasks in data analysis and forensic technology via Forage.", year: "Feb 2026", img: "/certs/deloitte.png" },
  { icon: "✈️", title: "British Airways — Engineering Job Simulation", desc: "Defect investigation, fix tasks and forecast material requirements & maintenance planning via Forage.", year: "Jan 2026", img: "/certs/british-airways.png" },
  { icon: "☁️", title: "Google Cloud — Intro to Generative AI Studio", desc: "Certification in Generative AI fundamentals and Google Cloud AI tools.", year: "Feb 2026", img: "/certs/google-cloud.png" },
  { icon: "🐍", title: "Python Data Structures & Algorithms", desc: "From Rajesh Patkar Institute of Software Engineering covering core DSA concepts in Python.", year: "Sep 2025", img: "/certs/python-dsa.png" },
  { icon: "☕", title: "Java Bootcamp: Learn Java with 100+ Projects", desc: "Udemy — 29.5 hours covering Java OOP and 100+ hands-on projects.", year: "Apr 2025", img: "/certs/java.png" },
];

const activityItems = [
  { icon: "🤝", accent: "#7a9e7e", cat: "Community", title: "Mentor at Abhudyay, SPJIMR", desc: "Mentoring underprivileged children — teaching foundational skills and supporting personal development.", year: "Ongoing" },
  { icon: "👑", accent: G.rose, cat: "Leadership", title: "Head of Public Relations", desc: "Sports Committee, S.P.I.T — managed communications, outreach, and event promotion.", year: "Aug 2024 – Jul 2025" },
  { icon: "🏫", accent: G.blushDeep, cat: "Leadership", title: "Student Council Leader", desc: "Cambridge School — representing student interests, organising events, coordinating between students and faculty.", year: "2020–2021" },
];

function Extracurriculars() {
  useScrollReveal();
  const [enlarged, setEnlarged] = useState(null);
  return (
    <section className="section">
      <div className="container">
        <div style={{ marginBottom: 60 }}>
          <div className="section-label reveal from-bottom">Beyond Academics</div>
          <h2 className="cormorant reveal from-bottom reveal-d1" style={{ fontSize: 44, fontWeight: 300, marginTop: 8 }}>
            Extracurriculars &<br /><em style={{ color: G.rose }}>Certifications</em>
          </h2>
        </div>

        {/* ── Certifications ── */}
        <div style={{ marginBottom: 60 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 28 }}>
            <div style={{ fontSize: 10, letterSpacing: ".18em", textTransform: "uppercase", color: G.blushDeep, fontWeight: 500 }}>Certifications</div>
            <div style={{ flex: 1, height: 1, background: G.line }} />
            <div style={{ fontSize: 11, color: G.inkLight }}>{certItems.length} certificates</div>
          </div>
          <div className="cert-grid-2">
            {certItems.map((c, i) => (
              <div key={i} className={`cert-card reveal from-bottom reveal-d${(i % 3) + 1}`}>
                <div className="cert-thumb-wrap" onClick={() => c.img && setEnlarged(c)} style={{ cursor: c.img ? "zoom-in" : "default" }}>
                  {c.img ? (
                    <img src={c.img} alt={c.title} style={{ width: "100%", height: "100%", objectFit: "contain" }}
                      onError={e => {
                        e.currentTarget.parentNode.innerHTML = `<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;gap:8px;color:#8a7068"><span style="font-size:28px">${c.icon}</span><span style="font-size:10px;letter-spacing:.06em;text-align:center;padding:0 12px">${c.title}</span></div>`;
                      }} />
                  ) : (
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, color: G.inkLight }}>
                      <span style={{ fontSize: 32 }}>{c.icon}</span>
                      <span style={{ fontSize: 10, letterSpacing: ".06em" }}>Add certificate image</span>
                    </div>
                  )}
                </div>
                <div style={{ padding: "16px 18px 20px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8, marginBottom: 8 }}>
                    <div style={{ fontSize: 13, fontWeight: 500, color: G.ink, lineHeight: 1.4, flex: 1 }}>{c.title}</div>
                    <span style={{ fontSize: 10, color: G.blushDeep, background: "#fdeee8", padding: "3px 10px", borderRadius: 100, letterSpacing: ".05em", whiteSpace: "nowrap", flexShrink: 0 }}>{c.year}</span>
                  </div>
                  <p style={{ fontSize: 12, color: G.inkMid, lineHeight: 1.7 }}>{c.desc}</p>
                  {c.img && <div style={{ fontSize: 10, color: G.blush, marginTop: 10, letterSpacing: ".06em", cursor: "pointer" }} onClick={() => setEnlarged(c)}>View certificate ↗</div>}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Activities & Leadership ── */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 28 }}>
            <div style={{ fontSize: 10, letterSpacing: ".18em", textTransform: "uppercase", color: G.rose, fontWeight: 500 }}>Community & Leadership</div>
            <div style={{ flex: 1, height: 1, background: G.line }} />
            <div style={{ fontSize: 11, color: G.inkLight }}>{activityItems.length} activities</div>
          </div>
          <div className="activity-grid-3">
            {activityItems.map((a, i) => (
              <div key={i} className={`extra-card reveal from-bottom reveal-d${i + 1}`} style={{ "--accent": a.accent }}>
                <style>{`.extra-card:hover::after{background:${a.accent}}`}</style>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: `${a.accent}18`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>{a.icon}</div>
                  <span style={{ fontSize: 10, color: a.accent, background: `${a.accent}14`, padding: "3px 10px", borderRadius: 100, letterSpacing: ".06em", marginTop: 2 }}>{a.cat}</span>
                </div>
                <div style={{ fontSize: 14, fontWeight: 500, color: G.ink, lineHeight: 1.4, marginBottom: 8 }}>{a.title}</div>
                <p style={{ fontSize: 12, color: G.inkMid, lineHeight: 1.75, flex: 1 }}>{a.desc}</p>
                <div style={{ fontSize: 11, color: G.inkLight, marginTop: 14, paddingTop: 12, borderTop: `1px solid ${G.line}` }}>{a.year}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {enlarged && (
        <div onClick={() => setEnlarged(null)} style={{ position: "fixed", inset: 0, zIndex: 9999, background: "rgba(26,20,16,0.88)", backdropFilter: "blur(10px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24, cursor: "zoom-out" }}>
          <div onClick={e => e.stopPropagation()} style={{ maxWidth: 860, width: "100%", position: "relative" }}>
            <img src={enlarged.img} alt={enlarged.title} style={{ width: "100%", borderRadius: 16, boxShadow: "0 32px 80px rgba(0,0,0,.5)", display: "block" }} />
            <div style={{ textAlign: "center", marginTop: 16, color: "#fff", fontSize: 13, opacity: .8 }}>{enlarged.title} · {enlarged.year}</div>
            <button onClick={() => setEnlarged(null)} style={{ position: "absolute", top: -16, right: -16, background: G.rose, color: "#fff", border: "none", borderRadius: "50%", width: 36, height: 36, fontSize: 18, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 12px rgba(0,0,0,.3)" }}>×</button>
          </div>
        </div>
      )}
    </section>
  );
}

/* ── FOOTER ── */
function Footer({ setPage }) {
  return (
    <footer style={{ padding: "28px clamp(16px,4vw,48px)", borderTop: `1px solid ${G.line}`, background: G.bg, fontSize: 12, color: G.inkLight }}>
      <div className="footer-row">
        <span className="cormorant" style={{ fontSize: 18, color: G.rose, cursor: "pointer" }} onClick={() => setPage("Home")}>Khushi Wadhwa</span>
        <span>© 2026 · Computer Engineering Student · SPIT Mumbai</span>
        <a href="mailto:khushijwadhwa@gmail.com" style={{ color: G.blushDeep, transition: "color .2s" }}
          onMouseEnter={e => e.currentTarget.style.color = G.rose}
          onMouseLeave={e => e.currentTarget.style.color = G.blushDeep}>khushijwadhwa@gmail.com</a>
      </div>
    </footer>
  );
}

/* ── PAGE TRANSITION ── */
function PageWrapper({ children, k }) {
  const [vis, setVis] = useState(false);
  useEffect(() => {
    setVis(false);
    const t = setTimeout(() => setVis(true), 40);
    return () => clearTimeout(t);
  }, [k]);
  return (
    <div style={{ opacity: vis ? 1 : 0, transform: vis ? "translateY(0)" : "translateY(16px)", transition: "opacity .5s ease,transform .5s ease", width: "100%" }}>
      {children}
    </div>
  );
}

/* ── APP ── */
export default function App() {
  const [page, setPage] = useState("Home");
  const map = { Home, About, Projects, Education, Extracurriculars };
  const Page = map[page] || Home;
  return (
    <div style={{ minHeight: "100vh", background: G.bg, overflowX: "hidden", width: "100%" }}>
      <Style />
      <Nav page={page} setPage={setPage} />
      <div style={{ paddingTop: 64, width: "100%" }}>
        <PageWrapper k={page}>
          <Page setPage={setPage} />
        </PageWrapper>
      </div>
      <Footer setPage={setPage} />
    </div>
  );
}