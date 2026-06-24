
import { useState, useEffect, useRef, useCallback } from "react";
import avatar from "./assets/avatar.png";


// ─── THEME TOKENS ────────────────────────────────────────────────────────────
const DARK = {
  bg: "#060D1F",
  bgCard: "#0C1631",
  bgCardHover: "#0F1C3F",
  bgNav: "rgba(6,13,31,0.88)",
  border: "#1A2B52",
  borderHover: "#2563EB",
  blue: "#2563EB",
  blueLight: "#3B82F6",
  accent: "#60A5FA",
  white: "#F8FAFC",
  muted: "#94A3B8",
  skillBg: "#0A1428",
  tagBg: "#0A1428",
  dot: "#1E3A6E",
  shadow: "0 20px 60px rgba(37,99,235,0.15)",
  modalBg: "rgba(4,9,20,0.92)",
  shimmer: "linear-gradient(90deg, #2563EB, #60A5FA, #6366F1)",
};
const LIGHT = {
  bg: "#F1F5F9",
  bgCard: "#FFFFFF",
  bgCardHover: "#F8FAFF",
  bgNav: "rgba(241,245,249,0.92)",
  border: "#CBD5E1",
  borderHover: "#2563EB",
  blue: "#2563EB",
  blueLight: "#3B82F6",
  accent: "#1D4ED8",
  white: "#0F172A",
  muted: "#475569",
  skillBg: "#EFF6FF",
  tagBg: "#EFF6FF",
  dot: "#CBD5E1",
  shadow: "0 20px 60px rgba(37,99,235,0.08)",
  modalBg: "rgba(15,23,42,0.88)",
  shimmer: "linear-gradient(90deg, #2563EB, #6366F1, #0EA5E9)",
};

// ─── DATA ─────────────────────────────────────────────────────────────────────
const skills = {
  "Flutter & Mobile": ["Flutter", "Dart", "GetX", "Riverpod", "Clean Architecture", "Material 3", "AdMob", "In-App Purchases", "Google Maps SDK"],
  "Backend & Cloud": ["Firebase", "AWS Amplify", "DynamoDB", "Cloudflare Workers", "REST APIs", "WebSockets", "Hono"],
  "AI Integration": ["Gemini API", "Imagen", "Hugging Face", "Ollama", "Gemma (on-device)"],
  "Blockchain": ["Solidity", "Ethereum", "ERC-20/721", "DeFi", "OpenZeppelin", "Hardhat"],
};

const projects = [
  {
    id: "artnie",
    name: "Artnie",
    tagline: "AI-powered graphic design app",
    desc: "Canva-style Flutter creative tool with drag-and-drop canvas, SVG/PNG templates, Hugging Face image generation, Gemini AI, Cloudflare R2, Cloudflare D1/D2, Cloudflare Workers, AdMob & in-app purchases. Independently built and published on Google Play.",
    link: "https://play.google.com/store/apps/details?id=com.inkkaro.app",
    tags: ["Flutter", "Gemini", "Hugging Face", "Cloudflare R2", "Cloudflare D1/D2", "Cloudflare Workers", "Imagen"],
    gradient: "linear-gradient(135deg, #6366F1, #2563EB)",
    icon: "✦",
    // 👇 Replace these placeholder URLs with your real screenshot URLs
    images: [
      "https://pub-94643d56f8ad4ae882998abb17157dee.r2.dev/artnie_home.jpg",
      "https://pub-94643d56f8ad4ae882998abb17157dee.r2.dev/artnie_canvas.jpg",
      "https://pub-94643d56f8ad4ae882998abb17157dee.r2.dev/artnie_editor.jpg",
      "https://pub-94643d56f8ad4ae882998abb17157dee.r2.dev/artnie_ai.jpg",
    ],
  },
  {
    id: "bnq",
    name: "BNQ Global",
    tagline: "Professional crypto trading platform",
    desc: "Full-featured exchange with spot, futures & P2P trading, real-time order books, low-latency execution, and secure digital asset management built with Flutter + AWS Amplify.",
    link: "https://play.google.com/store/apps/details?id=com.bitnasdaq.exchange",
    tags: ["Flutter", "AWS Amplify", "DynamoDB", "WebSockets"],
    gradient: "linear-gradient(135deg, #0EA5E9, #2563EB)",
    icon: "◈",
    images: [
      "https://pub-94643d56f8ad4ae882998abb17157dee.r2.dev/bnq1.jpg",
      "https://pub-94643d56f8ad4ae882998abb17157dee.r2.dev/bnq_market.jpg",
    ],
  },
  {
    id: "ourwallet",
    name: "OurWallet",
    tagline: "Multi-currency crypto wallet",
    desc: "Send, receive, store & swap crypto with real-time market tracking and secure key management. Supports multiple chains with a clean, intuitive interface.",
    link: "https://play.google.com/store/apps/details?id=com.ourwallet.app",
    tags: ["Flutter", "Firebase", "Ethereum"],
    gradient: "linear-gradient(135deg, #10B981, #0EA5E9)",
    icon: "◎",
    images: [
      "https://placehold.co/400x700/060D1F/10B981?text=Wallet+Screen+1",
      "https://placehold.co/400x700/060D1F/10B981?text=Wallet+Screen+2",
    ],
  },
  {
    id: "noncustodial",
    name: "Non-Custodial Wallet",
    tagline: "Self-sovereign Ethereum wallet",
    desc: "Private key management, ERC-20/721 token support, and DeFi integrations. Built entirely with Solidity and OpenZeppelin — no third-party custody, full on-chain control.",
    link: null,
    tags: ["Solidity", "Ethereum", "OpenZeppelin", "Hardhat"],
    gradient: "linear-gradient(135deg, #F59E0B, #EF4444)",
    icon: "⬡",
    images: [
      "https://pub-94643d56f8ad4ae882998abb17157dee.r2.dev/wallet1.jpg",
      "https://pub-94643d56f8ad4ae882998abb17157dee.r2.dev/wallet2.jpg",
    ],
  },
  {
    id: "timeword",
    name: "TimeWord",
    tagline: "Word puzzle game",
    desc: "Flutter word-wrap puzzle game with time-based challenges, adaptive difficulty, and a competitive scoring system. Lightweight, fun, and polished.",
    link: "https://play.google.com/store/apps/details?id=com.timeword.game",
    tags: ["Flutter", "GetX", "Game Dev"],
    gradient: "linear-gradient(135deg, #A855F7, #6366F1)",
    icon: "⬟",
    images: [
      "https://pub-94643d56f8ad4ae882998abb17157dee.r2.dev/timeword1.png",
      "https://pub-94643d56f8ad4ae882998abb17157dee.r2.dev/timeword2.png",
    ],
  },
];

const experience = [
  {
    role: "Senior Flutter Developer",
    company: "Devcubix",
    period: "Oct 2025 – Present",
    type: "Part-time",
    emoji: "🚀",
    points: [
      "Managing Flutter applications end-to-end — from development to Play Store and App Store deployment.",
      "Collaborating on UI implementation and API integration for client projects.",
    ],
  },
  {
    role: "Senior Flutter Developer",
    company: "DigitalCode",
    period: "Aug 2022 – Sep 2025",
    type: "Full-time · Islamabad",
    emoji: "💼",
    points: [
      "Built BNQ Global — a crypto exchange supporting spot, futures, and P2P trading with real-time order books.",
      "Integrated REST APIs using AWS Amplify and DynamoDB with low-latency real-time features.",
    ],
  },
  {
    role: "Junior Flutter Developer",
    company: "Esols Technologies",
    period: "Feb 2021 – Apr 2022",
    type: "Full-time · Islamabad",
    emoji: "⚡",
    points: [
      "Built and published multiple Flutter apps using clean architecture and GetX state management.",
      "Integrated Firebase, RESTful APIs, AdMob, and custom payment checkout flows.",
    ],
  },
];

const NAV_LINKS = ["About", "Skills", "Work", "Projects", "Contact"];

// ─── UTILS ───────────────────────────────────────────────────────────────────
function smoothScrollTo(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 72;
  window.scrollTo({ top, behavior: "smooth" });
}

// ─── SMALL COMPONENTS ────────────────────────────────────────────────────────
function DotGrid({ style, color }) {
  return (
    <svg style={{ position: "absolute", pointerEvents: "none", ...style }} width="180" height="180" viewBox="0 0 180 180">
      {Array.from({ length: 9 }).map((_, r) =>
        Array.from({ length: 9 }).map((_, c) => (
          <circle key={`${r}-${c}`} cx={c * 20 + 10} cy={r * 20 + 10} r="1.4" fill={color} opacity="0.55" />
        ))
      )}
    </svg>
  );
}

function useFadeIn(threshold = 0.1) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function Fade({ children, delay = 0, up = 28 }) {
  const [ref, visible] = useFadeIn();
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : `translateY(${up}px)`,
      transition: `opacity 0.65s cubic-bezier(.22,1,.36,1) ${delay}s, transform 0.65s cubic-bezier(.22,1,.36,1) ${delay}s`,
    }}>{children}</div>
  );
}

// ─── THEME TOGGLE ─────────────────────────────────────────────────────────────
function ThemeToggle({ dark, onToggle, C }) {
  return (
    <button
      onClick={onToggle}
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
      style={{
        width: 44, height: 24, borderRadius: 12, border: `1.5px solid ${C.border}`,
        background: dark ? C.blue : "#E2E8F0",
        cursor: "pointer", position: "relative", transition: "all 0.3s", flexShrink: 0,
        display: "flex", alignItems: "center", padding: "0 3px",
      }}
    >
      <div style={{
        width: 18, height: 18, borderRadius: "50%",
        background: "#fff",
        transform: dark ? "translateX(20px)" : "translateX(0)",
        transition: "transform 0.3s cubic-bezier(.34,1.56,.64,1)",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 10, boxShadow: "0 1px 4px rgba(0,0,0,0.25)",
      }}>
        {dark ? "🌙" : "☀️"}
      </div>
    </button>
  );
}

// ─── PROJECT MODAL ────────────────────────────────────────────────────────────
function ProjectModal({ project, onClose, C }) {
  const [imgIdx, setImgIdx] = useState(0);
  const [imgLoaded, setImgLoaded] = useState(false);

  useEffect(() => {
    setImgIdx(0);
    setImgLoaded(false);
    const handler = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", handler); document.body.style.overflow = ""; };
  }, [project, onClose]);

  if (!project) return null;
  const imgs = project.images || [];

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, zIndex: 1000,
        background: C.modalBg,
        backdropFilter: "blur(20px)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "20px",
        animation: "fadeIn 0.25s ease",
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: C.bgCard,
          border: `1px solid ${C.border}`,
          borderRadius: 24,
          width: "100%", maxWidth: 900,
          maxHeight: "88vh",
          overflow: "hidden",
          display: "flex", flexDirection: "column",
          boxShadow: "0 30px 70px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.05)",
          animation: "slideUp 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        {/* Modal header */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "20px 28px", borderBottom: `1px solid ${C.border}`,
          background: C.bgCard,
          flexShrink: 0,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{
              width: 48, height: 48, borderRadius: 14,
              background: project.gradient,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 22, color: "#fff",
              boxShadow: "0 8px 16px rgba(0,0,0,0.15)",
            }}>{project.icon}</div>
            <div>
              <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 800, fontSize: 22, color: C.white, margin: 0, letterSpacing: "-0.02em" }}>{project.name}</h2>
              <div style={{ fontSize: 13, color: C.blueLight, fontWeight: 600, marginTop: 2 }}>{project.tagline}</div>
            </div>
          </div>
          <button onClick={onClose} style={{
            background: C.bg, border: `1px solid ${C.border}`,
            color: C.muted, width: 36, height: 36, borderRadius: 10,
            cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center",
            transition: "all 0.2s",
          }} onMouseEnter={e => e.currentTarget.style.borderColor = C.blue} onMouseLeave={e => e.currentTarget.style.borderColor = C.border}>✕</button>
        </div>

        {/* Modal body */}
        <div style={{ display: "flex", flex: 1, overflow: "hidden", flexDirection: "row", flexWrap: "wrap" }} className="modal-body">
          {/* Image viewer / Left Panel */}
          {imgs.length > 0 && (
            <div style={{
              flex: "1 1 360px", background: C.bg,
              borderRight: `1px solid ${C.border}`,
              display: "flex", flexDirection: "column", alignItems: "center",
              justifyContent: "center", padding: "28px", gap: 20,
              minWidth: 300,
            }} className="modal-img-panel">
              {/* Realistic Phone Frame Container */}
              <div style={{
                width: "210px",
                height: "420px",
                borderRadius: "36px",
                border: "10px solid #1e293b",
                background: "#0f172a",
                boxShadow: "0 20px 40px rgba(0,0,0,0.4), inset 0 0 10px rgba(0,0,0,0.8)",
                position: "relative",
                overflow: "hidden",
                flexShrink: 0,
              }}>
                {/* Phone Speaker Notch */}
                <div style={{
                  position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)",
                  width: "90px", height: "18px", background: "#1e293b",
                  borderBottomLeftRadius: "12px", borderBottomRightRadius: "12px",
                  zIndex: 10,
                }} />

                {!imgLoaded && (
                  <div style={{
                    position: "absolute", inset: 0,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: C.muted, fontSize: 13, fontFamily: "monospace"
                  }}>LOADING...</div>
                )}
                <img
                  key={imgIdx}
                  src={imgs[imgIdx]}
                  alt={`${project.name} screenshot ${imgIdx + 1}`}
                  onLoad={() => setImgLoaded(true)}
                  style={{
                    width: "100%", height: "100%", objectFit: "cover",
                    opacity: imgLoaded ? 1 : 0,
                    transition: "opacity 0.3s ease",
                  }}
                />
              </div>

              {/* Thumbnails & Nav controls */}
              <div style={{ display: "flex", flexDirection: "column", gap: 12, width: "100%", alignItems: "center" }}>
                {imgs.length > 1 && (
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center" }}>
                    {imgs.map((src, i) => (
                      <button key={i} onClick={() => { setImgLoaded(false); setImgIdx(i); }} style={{
                        width: 44, height: 72, borderRadius: 8, overflow: "hidden",
                        border: `2px solid ${i === imgIdx ? C.blue : "transparent"}`,
                        boxShadow: i === imgIdx ? `0 0 0 2px ${C.blueLight}` : "none",
                        cursor: "pointer", padding: 0, background: C.bgCard,
                        transition: "all 0.2s",
                        flexShrink: 0,
                        opacity: i === imgIdx ? 1 : 0.6,
                      }} onMouseEnter={e => e.currentTarget.style.opacity = "1"} onMouseLeave={e => i !== imgIdx && (e.currentTarget.style.opacity = "0.6")}>
                        <img src={src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                      </button>
                    ))}
                  </div>
                )}

                {imgs.length > 1 && (
                  <div style={{ display: "flex", alignItems: "center", gap: 12, background: C.bgCard, padding: "6px 14px", borderRadius: 20, border: `1px solid ${C.border}` }}>
                    <button onClick={() => { setImgLoaded(false); setImgIdx(i => (i - 1 + imgs.length) % imgs.length); }} style={{
                      background: "transparent", border: "none", color: C.muted,
                      cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center",
                    }}>‹</button>
                    <span style={{ color: C.white, fontSize: 12, fontWeight: 600, fontFamily: "monospace" }}>
                      {imgIdx + 1} / {imgs.length}
                    </span>
                    <button onClick={() => { setImgLoaded(false); setImgIdx(i => (i + 1) % imgs.length); }} style={{
                      background: "transparent", border: "none", color: C.muted,
                      cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center",
                    }}>›</button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Info panel / Right Panel */}
          <div style={{ flex: "1 1 360px", padding: "32px", overflowY: "auto", display: "flex", flexDirection: "column", justifyContent: "space-between", minWidth: 300 }}>
            <div>
              <div style={{ fontSize: 11, color: C.blueLight, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>Project Overview</div>
              <p style={{ fontSize: 14, color: C.muted, lineHeight: 1.8, marginBottom: 28 }}>{project.desc}</p>

              <div style={{ marginBottom: 28 }}>
                <div style={{ fontSize: 11, color: C.blueLight, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>Technologies Used</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {project.tags.map(t => (
                    <span key={t} style={{
                      background: C.tagBg, border: `1px solid ${C.border}`,
                      color: C.white, padding: "6px 14px", borderRadius: 8, fontSize: 12, fontWeight: 600,
                    }}>{t}</span>
                  ))}
                </div>
              </div>
            </div>

            {project.link && (
              <a href={project.link} target="_blank" rel="noreferrer" className="cta-btn" style={{
                display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
                background: C.blue, color: "#fff",
                padding: "14px 28px", borderRadius: 12, fontSize: 14, fontWeight: 700,
                textDecoration: "none", boxShadow: "0 10px 25px rgba(37,99,235,0.3)",
                transition: "all 0.25s",
                marginTop: "auto",
                textAlign: "center"
              }}>
                View on Google Play Store ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}


// ─── MAIN COMPONENT ───────────────────────────────────────────────────────────
export default function Portfolio() {
  const [dark, setDark] = useState(true);
  const [activeSection, setActiveSection] = useState("about");
  const [activeTab, setActiveTab] = useState("All");
  const [hoveredProject, setHoveredProject] = useState(null);
  const [modalProject, setModalProject] = useState(null);
  const [navScrolled, setNavScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Page Loader State
  const [loaderMounted, setLoaderMounted] = useState(false);
  const [loaderVisible, setLoaderVisible] = useState(true);

  useEffect(() => {
    setLoaderMounted(true);
    const timer = setTimeout(() => {
      setLoaderVisible(false);
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  const C = dark ? DARK : LIGHT;
  const tabs = ["All", "Flutter", "AI", "Blockchain"];

  const filtered = activeTab === "All" ? projects :
    projects.filter(p => p.tags.some(t => {
      if (activeTab === "Flutter") return t === "Flutter";
      if (activeTab === "AI") return ["Gemini", "Gemini API", "Imagen", "Hugging Face", "Ollama"].includes(t);
      if (activeTab === "Blockchain") return ["Solidity", "Ethereum", "ERC-20/721"].includes(t);
      return false;
    }));

  // Track scroll for nav highlight + background
  useEffect(() => {
    const onScroll = () => {
      setNavScrolled(window.scrollY > 20);
      const sections = NAV_LINKS.map(l => l.toLowerCase());
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 100) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@400;500;600;700;800&display=swap');
    *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
    html { scroll-behavior: auto; }
    body { overflow-x: hidden; }
    ::-webkit-scrollbar { width: 3px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: #2563EB; border-radius: 2px; }
    @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
    @keyframes pulse-dot { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.6;transform:scale(1.3)} }
    @keyframes shimmer { 0%{background-position:-200% center} 100%{background-position:200% center} }
    @keyframes fadeIn { from{opacity:0} to{opacity:1} }
    @keyframes slideUp { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
    @keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
    @keyframes pulse-whatsapp {
      0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.4); }
      70% { transform: scale(1.05); box-shadow: 0 0 0 12px rgba(34, 197, 94, 0); }
      100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(34, 197, 94, 0); }
    }
    .nav-link-item { position: relative; }
    .nav-link-item::after {
      content: ''; position: absolute; bottom: -4px; left: 0; right: 0;
      height: 2px; border-radius: 2px; background: #2563EB;
      transform: scaleX(0); transform-origin: center;
      transition: transform 0.25s cubic-bezier(.22,1,.36,1);
    }
    .nav-link-item.active::after, .nav-link-item:hover::after { transform: scaleX(1); }
    .project-card { transition: transform 0.28s cubic-bezier(.22,1,.36,1), border-color 0.2s, box-shadow 0.28s !important; }
    .project-card:hover { transform: translateY(-6px) !important; box-shadow: 0 20px 48px rgba(37,99,235,0.18) !important; }
    .skill-pill { transition: all 0.18s !important; }
    .skill-pill:hover { background: #2563EB !important; color: #fff !important; border-color: #2563EB !important; }
    .exp-card { transition: border-color 0.2s, background 0.2s !important; }
    .cta-btn { transition: all 0.22s cubic-bezier(.22,1,.36,1) !important; }
    .cta-btn:hover { transform: translateY(-2px) !important; box-shadow: 0 10px 32px rgba(37,99,235,0.4) !important; }
    .outline-btn { transition: all 0.22s !important; }
    .outline-btn:hover { background: rgba(37,99,235,0.1) !important; }
    .contact-card { transition: transform 0.2s, border-color 0.2s !important; }
    .contact-card:hover { transform: translateX(4px) !important; border-color: #2563EB !important; }
    .contact-form-container {
      display: flex;
      gap: 32px;
      margin-top: 48px;
      text-align: left;
      flex-wrap: wrap;
    }
    .contact-whatsapp-card {
      transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease !important;
    }
    .contact-whatsapp-card:hover {
      transform: translateY(-4px) !important;
      border-color: #22C55E !important;
      box-shadow: 0 20px 40px rgba(34, 197, 94, 0.15) !important;
    }
    @media (max-width: 768px) {
      .hero-grid { flex-direction: column-reverse !important; text-align: center; gap: 32px !important; }
      .hero-text-container { display: flex; flex-direction: column; align-items: center; text-align: center; }
      .hero-text-container > div { display: flex; flex-direction: column; align-items: center; }
      .hero-text-container .stats-row { justify-content: center; }
      .hero-card { display: flex !important; justify-content: center; width: 100% !important; max-width: 310px; margin: 0 auto; }
      .hero-card > div { width: 100% !important; }
      .skills-grid { grid-template-columns: 1fr !important; }
      .projects-grid { grid-template-columns: 1fr !important; }
      .stats-row { gap: 24px !important; justify-content: center !important; }
      .nav-desktop { display: none !important; }
      .nav-mobile-btn { display: flex !important; }
      .modal-body { flex-direction: column !important; }
      .modal-img-panel { flex: none !important; width: 100% !important; border-right: none !important; border-bottom: 1px solid var(--border) !important; }
      .contact-form-container { flex-direction: column !important; }
    }
    @media (min-width: 769px) {
      .nav-mobile-btn { display: none !important; }
      .mobile-menu { display: none !important; }
    }
  `;

  return (
    <>
      <style>{css}</style>
      {loaderVisible && (
        <div style={{
          position: "fixed",
          inset: 0,
          zIndex: 9999,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: C.bg,
          color: C.white,
          fontFamily: "'Space Grotesk', sans-serif",
          opacity: loaderMounted ? 0 : 1,
          transition: "opacity 0.4s ease-in-out",
          pointerEvents: "none",
        }}>
          <div style={{
            width: 50,
            height: 50,
            border: `3px solid ${C.border}`,
            borderTopColor: C.blue,
            borderRadius: "50%",
            animation: "spin 1s linear infinite"
          }} />
          <div style={{ marginTop: 20, fontSize: 14, fontWeight: 500, letterSpacing: "0.05em", color: C.muted }}>LOADING...</div>
        </div>
      )}
      <div style={{ background: C.bg, color: C.white, fontFamily: "'Inter', sans-serif", minHeight: "100vh", transition: "background 0.3s, color 0.3s" }}>

        {/* ── NAV ─────────────────────────────────────────────────────────── */}
        <nav style={{
          position: "fixed", top: 16, left: "5%", right: "5%", zIndex: 200,
          background: navScrolled ? C.bgNav : "rgba(6,13,31,0.25)",
          backdropFilter: "blur(20px)",
          border: `1px solid ${navScrolled ? C.border : "rgba(255,255,255,0.08)"}`,
          borderRadius: 20,
          padding: "0 24px", height: 64,
          display: "flex", alignItems: "center", justifyContent: "space-between",
          boxShadow: navScrolled ? C.shadow : "none",
          transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
        }}>
          {/* Logo */}
          <button onClick={() => smoothScrollTo("about")} style={{
            display: "flex", alignItems: "center", gap: 10,
            background: "none", border: "none", cursor: "pointer", padding: 0,
          }}>
            <div style={{
              width: 34, height: 34, borderRadius: 9,
              background: "linear-gradient(135deg, #6366F1, #2563EB)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "'Space Grotesk',sans-serif", fontWeight: 800, fontSize: 17, color: "#fff",
            }}>A</div>
            <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 16, color: C.white }}>
              Farman<span style={{ color: "#2563EB" }}>.</span>dev
            </span>
          </button>

          {/* Desktop nav */}
          <div className="nav-desktop" style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {NAV_LINKS.map(l => {
              const id = l.toLowerCase();
              const isActive = activeSection === id;
              return (
                <button key={l} onClick={() => { smoothScrollTo(id); }}
                  className={`nav-link-item${isActive ? " active" : ""}`}
                  style={{
                    background: "none", border: "none", cursor: "pointer",
                    color: isActive ? "#2563EB" : C.muted,
                    fontSize: 14, fontWeight: isActive ? 600 : 500,
                    padding: "6px 12px", borderRadius: 6,
                    transition: "color 0.2s",
                  }}>
                  {l}
                </button>
              );
            })}
            <div style={{ width: 1, height: 20, background: C.border, margin: "0 8px" }} />
            <ThemeToggle dark={dark} onToggle={() => setDark(d => !d)} C={C} />
            <a href="mailto:farmanullahk437@gmail.com" className="cta-btn" style={{
              background: "#2563EB", color: "#fff", padding: "8px 18px",
              borderRadius: 8, fontSize: 13, fontWeight: 600, textDecoration: "none",
              boxShadow: "0 4px 16px rgba(37,99,235,0.3)", marginLeft: 8,
            }}>Hire Me</a>
          </div>

          {/* Mobile controls */}
          <div className="nav-mobile-btn" style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <ThemeToggle dark={dark} onToggle={() => setDark(d => !d)} C={C} />
            <button onClick={() => setMobileMenuOpen(o => !o)} style={{
              background: "none", border: `1px solid ${C.border}`, color: C.white,
              width: 36, height: 36, borderRadius: 8, cursor: "pointer",
              display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 5,
            }}>
              {[0, 1, 2].map(i => (
                <span key={i} style={{
                  display: "block", width: 18, height: 1.5, background: C.white, borderRadius: 2,
                  transformOrigin: "center",
                  transform: mobileMenuOpen
                    ? (i === 0 ? "rotate(45deg) translate(3px,3px)" : i === 2 ? "rotate(-45deg) translate(3px,-3px)" : "scaleX(0)")
                    : "none",
                  transition: "transform 0.25s",
                }} />
              ))}
            </button>
          </div>
        </nav>

        {/* Mobile dropdown */}
        {mobileMenuOpen && (
          <div className="mobile-menu" style={{
            position: "fixed", top: 90, left: "5%", right: "5%", zIndex: 199,
            background: C.bgNav, backdropFilter: "blur(20px)",
            border: `1px solid ${C.border}`,
            borderRadius: 20,
            padding: "16px", display: "flex", flexDirection: "column", gap: 4,
            boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
            animation: "slideUp 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
          }}>
            {NAV_LINKS.map(l => (
              <button key={l} onClick={() => { smoothScrollTo(l.toLowerCase()); setMobileMenuOpen(false); }} style={{
                background: activeSection === l.toLowerCase() ? "rgba(37,99,235,0.1)" : "none",
                border: "none", color: activeSection === l.toLowerCase() ? "#2563EB" : C.muted,
                fontSize: 15, fontWeight: 500, padding: "12px 16px", borderRadius: 8,
                cursor: "pointer", textAlign: "left",
              }}>{l}</button>
            ))}
            <a href="mailto:farmanullahk437@gmail.com" style={{
              background: "#2563EB", color: "#fff", padding: "12px 16px",
              borderRadius: 8, fontSize: 14, fontWeight: 600, textDecoration: "none",
              marginTop: 8, textAlign: "center",
            }}>Hire Me</a>
          </div>
        )}

        {/* ── HERO ────────────────────────────────────────────────────────── */}
        <section id="about" style={{ paddingTop: 112, paddingBottom: 80, padding: "112px 5% 80px", position: "relative", overflow: "hidden" }}>
          <DotGrid style={{ top: 48, right: "4%", opacity: dark ? 0.5 : 0.3 }} color={C.dot} />
          <DotGrid style={{ bottom: 32, left: "2%", opacity: dark ? 0.3 : 0.2 }} color={C.dot} />
          <div style={{
            position: "absolute", top: "15%", left: "38%", width: 480, height: 480,
            background: dark ? "radial-gradient(circle, rgba(37,99,235,0.1) 0%, transparent 70%)" : "radial-gradient(circle, rgba(37,99,235,0.06) 0%, transparent 70%)",
            pointerEvents: "none", borderRadius: "50%",
          }} />

          <div className="hero-grid" style={{ display: "flex", alignItems: "center", gap: 60, maxWidth: 1100, margin: "0 auto" }}>
            <div style={{ flex: 1, minWidth: 0 }} className="hero-text-container">
              <Fade>
                <div style={{
                  display: "inline-flex", alignItems: "center", gap: 8,
                  background: C.bgCard, border: `1px solid ${C.border}`,
                  padding: "6px 14px", borderRadius: 20, marginBottom: 24,
                }}>
                  <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#22C55E", display: "inline-block", animation: "pulse-dot 2s ease-in-out infinite" }} />
                  <span style={{ fontSize: 12, color: C.muted, fontWeight: 500 }}>Available for work</span>
                </div>
              </Fade>

              <Fade delay={0.08}>
                <h1 style={{
                  fontFamily: "'Space Grotesk',sans-serif",
                  fontSize: "clamp(2.4rem,5.5vw,4.2rem)",
                  fontWeight: 800, lineHeight: 1.08, marginBottom: 16, color: C.white,
                }}>
                  Senior Flutter<br />
                  <span style={{
                    background: C.shimmer,
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                    backgroundSize: "200% auto",
                    animation: "shimmer 3.5s linear infinite",
                    display: "inline-block",
                  }}>Developer</span>
                </h1>
              </Fade>

              <Fade delay={0.16}>
                <p style={{ fontSize: 15, color: C.muted, lineHeight: 1.85, maxWidth: 480, marginBottom: 36 }}>
                  4+ years shipping production-grade Android & iOS apps. Creator of{" "}
                  <strong style={{ color: "#2563EB" }}>Artnie</strong> — an AI-powered design app on Google Play. Specialised in clean architecture, GetX/Riverpod, Firebase, and integrating AI with Gemini & Hugging Face.
                </p>
              </Fade>

              <Fade delay={0.22}>
                <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 44 }}>
                  <button onClick={() => smoothScrollTo("projects")} className="cta-btn" style={{
                    background: "#2563EB", color: "#fff", padding: "13px 28px",
                    borderRadius: 10, fontSize: 14, fontWeight: 700, border: "none", cursor: "pointer",
                    display: "flex", alignItems: "center", gap: 8,
                    boxShadow: "0 4px 20px rgba(37,99,235,0.35)",
                  }}>
                    View Projects <span>→</span>
                  </button>
                  <a href="mailto:farmanullahk437@gmail.com" className="outline-btn" style={{
                    background: "transparent", color: C.white, padding: "13px 28px",
                    borderRadius: 10, fontSize: 14, fontWeight: 600, textDecoration: "none",
                    border: `1px solid ${C.border}`,
                  }}>Contact Me</a>
                </div>
              </Fade>

              <Fade delay={0.28}>
                <div className="stats-row" style={{ display: "flex", gap: 40, flexWrap: "wrap" }}>
                  {[["4+", "Years Exp"], ["10+", "Apps Built"], ["3", "Live on Play Store"], ["3", "Companies"]].map(([n, l]) => (
                    <div key={l}>
                      <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "1.9rem", fontWeight: 800, color: "#2563EB", lineHeight: 1 }}>{n}</div>
                      <div style={{ fontSize: 12, color: C.muted, marginTop: 4 }}>{l}</div>
                    </div>
                  ))}
                </div>
              </Fade>
            </div>

            {/* Hero card */}
            <Fade delay={0.15}>
              <div className="hero-card" style={{ animation: "float 5s ease-in-out infinite", flexShrink: 0 }}>
                <div style={{
                  width: 310, height: 390,
                  background: `linear-gradient(145deg, ${C.bgCard}, ${C.bgCardHover})`,
                  borderRadius: 24, border: `1px solid ${C.border}`,
                  display: "flex", flexDirection: "column", alignItems: "center",
                  justifyContent: "center", gap: 20, padding: 36,
                  position: "relative", overflow: "hidden",
                  boxShadow: C.shadow,
                }}>
                  <div style={{ position: "absolute", top: -40, right: -40, width: 180, height: 180, borderRadius: "50%", background: "radial-gradient(circle, rgba(37,99,235,0.15), transparent 70%)" }} />
                  <div style={{
                    width: 140, height: 140, borderRadius: "50%",
                    border: `3px solid ${C.blue}`,
                    boxShadow: `0 8px 24px rgba(37,99,235,0.3)`,
                    overflow: "hidden",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    background: C.bgCard,
                    zIndex: 1,
                  }}>
                    <img src={avatar} alt="Farman Ullah" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                  <div style={{ textAlign: "center" }}>
                    <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 21, color: C.white }}>Farman Ullah</div>
                    <div style={{ fontSize: 14, color: "#2563EB", marginTop: 4, fontWeight: 600 }}>Senior Flutter Dev</div>
                    <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>Islamabad, Pakistan</div>
                  </div>
                  <div style={{ display: "flex", gap: 6 }}>
                    {["Flutter", "AI", "Web3"].map(t => (
                      <span key={t} style={{
                        background: dark ? "#1A2B52" : "#EFF6FF",
                        color: "#2563EB", padding: "4px 9px",
                        borderRadius: 6, fontSize: 11, fontWeight: 700,
                      }}>{t}</span>
                    ))}
                  </div>
                  <div style={{
                    position: "absolute", bottom: 14, right: 14,
                    display: "flex", alignItems: "center", gap: 5,
                    background: C.bg, borderRadius: 8, padding: "4px 8px",
                    border: `1px solid ${C.border}`,
                  }}>
                    <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#22C55E", display: "inline-block" }} />
                    <span style={{ fontSize: 10, color: C.muted }}>Open to work</span>
                  </div>
                </div>
              </div>
            </Fade>
          </div>
        </section>

        {/* ── SKILLS ──────────────────────────────────────────────────────── */}
        <section id="skills" style={{ padding: "80px 5%", position: "relative" }}>
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <Fade>
              <div style={{ textAlign: "center", marginBottom: 48 }}>
                <span style={{ fontSize: 11, color: "#2563EB", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase" }}>EXPERTISE</span>
                <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 800, fontSize: "clamp(1.8rem,3vw,2.4rem)", marginTop: 8, color: C.white }}>Technical Skills</h2>
              </div>
            </Fade>
            <div className="skills-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 18 }}>
              {Object.entries(skills).map(([cat, items], i) => (
                <Fade key={cat} delay={i * 0.09}>
                  <div className="exp-card" style={{
                    background: C.bgCard, borderRadius: 16,
                    border: `1px solid ${C.border}`, padding: 26,
                  }}>
                    <div style={{ fontSize: 12, color: "#2563EB", fontWeight: 700, letterSpacing: "0.08em", marginBottom: 14 }}>{cat.toUpperCase()}</div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
                      {items.map(s => (
                        <span key={s} className="skill-pill" style={{
                          background: C.skillBg, border: `1px solid ${C.border}`,
                          color: C.muted, padding: "5px 12px", borderRadius: 6,
                          fontSize: 12, fontWeight: 500, cursor: "default",
                        }}>{s}</span>
                      ))}
                    </div>
                  </div>
                </Fade>
              ))}
            </div>
          </div>
        </section>

        {/* ── EXPERIENCE ──────────────────────────────────────────────────── */}
        <section id="work" style={{ padding: "80px 5%", position: "relative" }}>
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <Fade>
              <div style={{ textAlign: "center", marginBottom: 48 }}>
                <span style={{ fontSize: 11, color: "#2563EB", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase" }}>CAREER</span>
                <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 800, fontSize: "clamp(1.8rem,3vw,2.4rem)", marginTop: 8, color: C.white }}>Work Experience</h2>
              </div>
            </Fade>
            <div style={{ display: "flex", flexDirection: "column", gap: 14, position: "relative" }}>
              <div style={{
                position: "absolute", left: 23, top: 24, bottom: 24, width: 2,
                background: `linear-gradient(to bottom, #2563EB 60%, transparent)`,
              }} />
              {experience.map((e, i) => (
                <Fade key={i} delay={i * 0.1}>
                  <div style={{ display: "flex", gap: 22, alignItems: "flex-start" }}>
                    <div style={{
                      width: 48, height: 48, borderRadius: "50%", flexShrink: 0,
                      background: i === 0 ? "linear-gradient(135deg,#6366F1,#2563EB)" : C.bgCard,
                      border: `2px solid ${i === 0 ? "#2563EB" : C.border}`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 18, zIndex: 1,
                    }}>{e.emoji}</div>
                    <div className="exp-card" style={{
                      flex: 1, background: C.bgCard, borderRadius: 16,
                      border: `1px solid ${C.border}`, padding: 22,
                    }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12, flexWrap: "wrap", gap: 8 }}>
                        <div>
                          <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 17, color: C.white }}>{e.role}</h3>
                          <div style={{ color: "#2563EB", fontWeight: 600, fontSize: 13, marginTop: 2 }}>{e.company}</div>
                        </div>
                        <div style={{ textAlign: "right" }}>
                          <div style={{ background: dark ? "#1A2B52" : "#EFF6FF", color: dark ? "#60A5FA" : "#1D4ED8", padding: "4px 11px", borderRadius: 6, fontSize: 11, fontWeight: 600 }}>{e.period}</div>
                          <div style={{ color: C.muted, fontSize: 11, marginTop: 3 }}>{e.type}</div>
                        </div>
                      </div>
                      <ul style={{ paddingLeft: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 7 }}>
                        {e.points.map((p, j) => (
                          <li key={j} style={{ display: "flex", gap: 9, alignItems: "flex-start" }}>
                            <span style={{ color: "#2563EB", marginTop: 3, flexShrink: 0, fontSize: 11 }}>▸</span>
                            <span style={{ color: C.muted, fontSize: 13, lineHeight: 1.75 }}>{p}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Fade>
              ))}
            </div>
          </div>
        </section>

        {/* ── PROJECTS ────────────────────────────────────────────────────── */}
        <section id="projects" style={{ padding: "80px 5%", position: "relative" }}>
          <DotGrid style={{ top: 0, right: "6%", opacity: dark ? 0.35 : 0.2 }} color={C.dot} />
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <Fade>
              <div style={{ textAlign: "center", marginBottom: 40 }}>
                <span style={{ fontSize: 11, color: "#2563EB", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase" }}>PORTFOLIO</span>
                <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 800, fontSize: "clamp(1.8rem,3vw,2.4rem)", marginTop: 8, color: C.white }}>Featured Projects</h2>
                <p style={{ color: C.muted, fontSize: 14, marginTop: 8 }}>Click any project to view screenshots & details</p>
              </div>
            </Fade>
            <Fade>
              <div style={{ display: "flex", gap: 8, marginBottom: 32, justifyContent: "center", flexWrap: "wrap" }}>
                {tabs.map(t => (
                  <button key={t} onClick={() => setActiveTab(t)} style={{
                    background: activeTab === t ? "#2563EB" : C.bgCard,
                    color: activeTab === t ? "#fff" : C.muted,
                    border: `1px solid ${activeTab === t ? "#2563EB" : C.border}`,
                    padding: "8px 20px", borderRadius: 8, fontSize: 13, fontWeight: 600,
                    cursor: "pointer", transition: "all 0.2s",
                  }}>{t}</button>
                ))}
              </div>
            </Fade>
            <div className="projects-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(310px,1fr))", gap: 18 }}>
              {filtered.map((p, i) => (
                <Fade key={p.id} delay={i * 0.07}>
                  <div
                    className="project-card"
                    onClick={() => setModalProject(p)}
                    onMouseEnter={() => setHoveredProject(p.id)}
                    onMouseLeave={() => setHoveredProject(null)}
                    style={{
                      background: C.bgCard, borderRadius: 16,
                      border: `1px solid ${hoveredProject === p.id ? "#2563EB" : C.border}`,
                      padding: 26, cursor: "pointer",
                      position: "relative", overflow: "hidden",
                    }}>
                    <div style={{
                      position: "absolute", top: 0, left: 0, right: 0, height: 3,
                      background: p.gradient,
                      opacity: hoveredProject === p.id ? 1 : 0.5,
                      transition: "opacity 0.25s",
                    }} />
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                      <div style={{
                        width: 46, height: 46, borderRadius: 12,
                        background: p.gradient,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 20,
                      }}>{p.icon}</div>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        {p.images?.length > 0 && (
                          <span style={{ fontSize: 11, color: C.muted, display: "flex", alignItems: "center", gap: 4 }}>
                            🖼 {p.images.length}
                          </span>
                        )}
                        {p.link && (
                          <a href={p.link} target="_blank" rel="noreferrer"
                            onClick={e => e.stopPropagation()}
                            style={{ color: C.muted, fontSize: 18, textDecoration: "none", lineHeight: 1 }}>↗</a>
                        )}
                      </div>
                    </div>
                    <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 17, color: C.white, marginBottom: 3 }}>{p.name}</h3>
                    <div style={{ fontSize: 12, color: "#2563EB", fontWeight: 600, marginBottom: 10 }}>{p.tagline}</div>
                    <p style={{ fontSize: 13, color: C.muted, lineHeight: 1.7, marginBottom: 18 }}>{p.desc}</p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                      {p.tags.map(t => (
                        <span key={t} style={{
                          background: C.tagBg, border: `1px solid ${C.border}`,
                          color: C.muted, padding: "3px 9px", borderRadius: 5, fontSize: 11, fontWeight: 500,
                        }}>{t}</span>
                      ))}
                    </div>
                    {/* View details hint */}
                    <div style={{
                      marginTop: 16, paddingTop: 14, borderTop: `1px solid ${C.border}`,
                      display: "flex", alignItems: "center", gap: 6,
                      opacity: hoveredProject === p.id ? 1 : 0.45, transition: "opacity 0.25s",
                    }}>
                      <span style={{ fontSize: 12, color: "#2563EB", fontWeight: 600 }}>View screenshots & details</span>
                      <span style={{ color: "#2563EB", fontSize: 14 }}>→</span>
                    </div>
                  </div>
                </Fade>
              ))}
            </div>
          </div>
        </section>

        {/* ── CONTACT ─────────────────────────────────────────────────────── */}
        <section id="contact" style={{ padding: "80px 5% 100px", position: "relative" }}>
          <div style={{ maxWidth: 1000, margin: "0 auto", textAlign: "center" }}>
            <Fade>
              <span style={{ fontSize: 11, color: "#2563EB", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase" }}>GET IN TOUCH</span>
              <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 800, fontSize: "clamp(1.8rem,3vw,2.4rem)", marginTop: 8, marginBottom: 14, color: C.white }}>
                Let's Build Something
              </h2>
              <p style={{ color: C.muted, fontSize: 15, lineHeight: 1.85, marginBottom: 40, maxWidth: 480, margin: "0 auto 40px" }}>
                Open to freelance projects, full-time roles, and collaborations. Let's ship something great together.
              </p>

              <div className="contact-form-container">
                {/* Left side: Contact Info Cards */}
                <div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: 14 }}>
                  {[
                    { icon: "✉️", label: "Email", value: "farmanullahk437@gmail.com", href: "mailto:farmanullahk437@gmail.com" },
                    { icon: "🐙", label: "GitHub", value: "github.com/farmanullahQAU", href: "https://github.com/farmanullahQAU" },
                    { icon: "🔗", label: "LinkedIn", value: "linkedin.com/in/farman4", href: "https://www.linkedin.com/in/farman4" },
                    { icon: "📍", label: "Location", value: "Islamabad, Pakistan", href: null },
                  ].map(item => (
                    item.href
                      ? <a key={item.label} href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
                        className="contact-card exp-card" style={{
                          display: "flex", alignItems: "center", gap: 16,
                          background: C.bgCard, border: `1px solid ${C.border}`,
                          padding: "20px 24px", borderRadius: 16, textDecoration: "none",
                        }}>
                        <span style={{ fontSize: 24 }}>{item.icon}</span>
                        <div style={{ textAlign: "left" }}>
                          <div style={{ fontSize: 11, color: C.muted, fontWeight: 600 }}>{item.label}</div>
                          <div style={{ fontSize: 14, color: C.white, fontWeight: 600, marginTop: 2 }}>{item.value}</div>
                        </div>
                      </a>
                      : <div key={item.label} className="exp-card" style={{
                        display: "flex", alignItems: "center", gap: 16,
                        background: C.bgCard, border: `1px solid ${C.border}`,
                        padding: "20px 24px", borderRadius: 16,
                      }}>
                        <span style={{ fontSize: 24 }}>{item.icon}</span>
                        <div style={{ textAlign: "left" }}>
                          <div style={{ fontSize: 11, color: C.muted, fontWeight: 600 }}>{item.label}</div>
                          <div style={{ fontSize: 14, color: C.white, fontWeight: 600, marginTop: 2 }}>{item.value}</div>
                        </div>
                      </div>
                  ))}
                </div>

                {/* Right side: WhatsApp Direct Chat Card */}
                <div className="contact-whatsapp-card" style={{
                  flex: "1.5 1 360px",
                  background: C.bgCard,
                  border: `1px solid ${C.border}`,
                  padding: "40px 32px",
                  borderRadius: "20px",
                  boxShadow: C.shadow,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  textAlign: "center",
                  gap: 24
                }}>
                  <div style={{
                    width: 72, height: 72, borderRadius: "50%",
                    background: "rgba(34, 197, 94, 0.1)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 36, color: "#22C55E",
                    animation: "pulse-whatsapp 2s infinite"
                  }}>
                    💬
                  </div>
                  <div>
                    <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 800, fontSize: 22, color: C.white, letterSpacing: "-0.02em" }}>Direct WhatsApp Chat</h3>
                    <p style={{ fontSize: 14, color: C.muted, marginTop: 10, lineHeight: 1.7, maxWidth: 360 }}>
                      Have an app idea or need a senior developer? Let's connect directly on WhatsApp for an instant discussion.
                    </p>
                  </div>
                   <a href="https://api.whatsapp.com/send?phone=923049575366" target="_blank" rel="noreferrer" className="cta-btn" style={{
                    display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
                    background: "#22C55E", color: "#fff",
                    padding: "14px 28px", borderRadius: 12, fontSize: 15, fontWeight: 700,
                    textDecoration: "none", boxShadow: "0 10px 25px rgba(34,197,94,0.3)",
                    width: "100%", maxWidth: 300
                  }}>
                    Chat on WhatsApp ↗
                  </a>
                </div>
              </div>
            </Fade>
          </div>
        </section>

        {/* ── FOOTER ──────────────────────────────────────────────────────── */}
        <footer style={{
          borderTop: `1px solid ${C.border}`,
          padding: "24px 5%",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          flexWrap: "wrap", gap: 10,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
            <div style={{
              width: 26, height: 26, borderRadius: 7,
              background: "linear-gradient(135deg,#6366F1,#2563EB)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontWeight: 800, fontSize: 12, color: "#fff",
            }}>A</div>
            <span style={{ fontSize: 13, color: C.muted }}>Farman Ullah</span>
          </div>
          <span style={{ fontSize: 12, color: C.muted }}>© 2026 · All Rights Reserved</span>
        </footer>

        {/* ── PROJECT MODAL ────────────────────────────────────────────────── */}
        {modalProject && (
          <ProjectModal
            project={modalProject}
            onClose={() => setModalProject(null)}
            C={C}
          />
        )}
      </div>
    </>
  );
}