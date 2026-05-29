import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import "@fontsource/nunito";

import roomBg from "../assets/Room/Base.png";
import lamp from "../assets/Room/LampOff.png";
import mug from "../assets/Props/Coffee_mug.png";
import steam from "../assets/Props/Steam.png";
import papers from "../assets/Props/Research.png";
import desk from "../assets/Desk/Desk.png";
import emptyCanvas from "../assets/Paintings/EmptyCanvases.png";
import scamPainting from "../assets/Paintings/ScamSleuth.png";
import sskPainting from "../assets/Paintings/SSK.png";
import noirPainting from "../assets/Paintings/NoirLedger.png";
import Neutral from "../assets/Character/Neutral.png";
import paints from "../assets/Character/Paints.png";
import smile from "../assets/Character/Smile.png";
import photo1 from "../assets/about/photo1.jpeg";
import photo2 from "../assets/about/photo2.jpeg";
import photo3 from "../assets/about/photo3.jpeg";
import ssk1 from "../assets/ElementVisuals/SSK/photo1.png";
import ssk2 from "../assets/ElementVisuals/SSK/photo2.png";
import ssk3 from "../assets/ElementVisuals/SSK/photo3.png";
import ssk4 from "../assets/ElementVisuals/SSK/photo4.png";
import scam1 from "../assets/ElementVisuals/ScamSleuth/photo1.png";
import scam2 from "../assets/ElementVisuals/ScamSleuth/photo2.png";
import noir1 from "../assets/ElementVisuals/NoirLedger/photo1.png";
import intern1 from "../assets/ElementVisuals/internship/photo1.jpeg";
import intern2 from "../assets/ElementVisuals/internship/photo2.jpeg";
import intern3 from "../assets/ElementVisuals/internship/photo3.jpeg";
import research1 from "../assets/ElementVisuals/Research/photo1.jpeg";
import research2 from "../assets/ElementVisuals/Research/visual2.mp4";
import research3 from "../assets/ElementVisuals/Research/visual3.mp4";
import RoomCurtainMax from "../assets/Room/RoomCurtainMax.png";
import RoomCurtainMid from "../assets/Room/RoomCurtainMid.png";
import RoomCurtainMin from "../assets/Room/RoomCurtainMin.png";
import cert1 from "../assets/ElementVisuals/Certificates/photo1.png";
import cert2 from "../assets/ElementVisuals/Certificates/photo2.png";
import cert3 from "../assets/ElementVisuals/Certificates/photo3.png";
import deskDrawer from "../assets/Desk/DeskDrawer.png";
import musicTrack from "../assets/Music/musictrack.mp3";

const BASE_W = 1750;
const BASE_H = 790;

const PROJECT_URLS = {
  ssk:  "https://anja-naahh.itch.io/soch-samajh-ke",
  scam: "https://scamsleuth-xrncbyiezrnfxtxs8di9bh.streamlit.app/",
};

/* ── VISUAL PANEL ── */
function VisualPanel({ visuals, projectUrl }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef(null);
  const current = visuals[index];
  const go = (next) => setIndex((next + visuals.length) % visuals.length);

  useEffect(() => {
    if (current.type === "video") return;
    if (paused) return;
    timerRef.current = setTimeout(() => go(index + 1), 1500);
    return () => clearTimeout(timerRef.current);
  }, [index, paused, current.type]);

  const videoCallbackRef = (node) => {
    if (!node) return;
    node.onended = null;
    node.onended = () => go(index + 1);
  };

  const handleVisualClick = () => {
    if (projectUrl) window.open(projectUrl, "_blank", "noreferrer");
  };

  return (
    <div
      style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", gap: "12px" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        style={{ flex: 1, position: "relative", overflow: "hidden", background: "transparent", cursor: projectUrl ? "pointer" : "default" }}
        onClick={handleVisualClick}
        title={projectUrl ? "Open project ↗" : undefined}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}
          >
            {current.type === "image" ? (
              <img src={current.src} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} draggable={false} />
            ) : (
              <video ref={videoCallbackRef} autoPlay muted playsInline
                style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }}
                onClick={(e) => e.stopPropagation()}>
                <source src={current.src} type="video/mp4" />
              </video>
            )}
          </motion.div>
        </AnimatePresence>
        {projectUrl && (
          <div style={{ position: "absolute", top: "10px", right: "10px", background: "rgba(0,0,0,0.45)", color: "rgba(255,240,220,0.9)", fontSize: "10px", fontFamily: "'Nunito', sans-serif", padding: "3px 8px", borderRadius: "999px", pointerEvents: "none", zIndex: 3 }}>
            click to open ↗
          </div>
        )}
        {visuals.length > 1 && (
          <>
            <button onClick={(e) => { e.stopPropagation(); go(index - 1); }}
              style={{ position: "absolute", left: "10px", top: "50%", transform: "translateY(-50%)", width: "32px", height: "32px", borderRadius: "999px", border: "none", background: "rgba(0,0,0,0.4)", color: "white", cursor: "pointer", fontSize: "18px", zIndex: 4 }}>‹</button>
            <button onClick={(e) => { e.stopPropagation(); go(index + 1); }}
              style={{ position: "absolute", right: "10px", top: "50%", transform: "translateY(-50%)", width: "32px", height: "32px", borderRadius: "999px", border: "none", background: "rgba(0,0,0,0.4)", color: "white", cursor: "pointer", fontSize: "18px", zIndex: 4 }}>›</button>
          </>
        )}
      </div>
      <AnimatePresence mode="wait">
        {current.caption && (
          <motion.p key={"cap-" + index}
            initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.5 }}
            style={{ margin: 0, fontSize: "12px", color: "rgba(255,240,230,0.7)", fontStyle: "italic", textAlign: "center", lineHeight: "1.5", fontFamily: "'Nunito', sans-serif" }}>
            {current.caption}
          </motion.p>
        )}
      </AnimatePresence>
      {visuals.length > 1 && (
        <div style={{ display: "flex", justifyContent: "center", gap: "7px" }}>
          {visuals.map((_, i) => (
            <div key={i} onClick={() => setIndex(i)}
              style={{ width: i === index ? "18px" : "7px", height: "7px", borderRadius: "999px", background: i === index ? "rgba(255,220,180,0.9)" : "rgba(255,200,150,0.3)", cursor: "pointer", transition: "all 0.35s ease" }} />
          ))}
        </div>
      )}
    </div>
  );
}

/* ── PROJECT OVERLAY ── */
function ProjectOverlay({ cardContent, visuals, cardPlacement, onClose, projectUrl }) {
  const cardStyle = {
    position: "absolute",
    padding: "24px 26px",
    borderRadius: "22px",
    background: cardContent.bg,
    color: cardContent.color,
    boxShadow: "0 8px 48px rgba(0,0,0,0.35)",
    fontFamily: "sans-serif",
    overflowY: "auto",
    zIndex: 30,
  };
  const placements = {
    "top-left":     { top: "4%",    left: "3%",   width: "320px", maxHeight: "70vh" },
    "top-right":    { top: "4%",    right: "3%",  width: "320px", maxHeight: "70vh" },
    "bottom-left":  { bottom: "4%", left: "3%",   width: "320px", maxHeight: "68vh" },
    "bottom-right": { bottom: "4%", right: "3%",  width: "320px", maxHeight: "68vh" },
    "left-panel":   { top: "4%",    left: "1%",   width: "280px", maxHeight: "92vh" },
    "right-panel":  { top: "4%",    right: "1%",  width: "280px", maxHeight: "92vh" },
  };
  const visualZones = {
    "top-left":     { top: "4%", right: "3%",   left: "360px",  bottom: "4%" },
    "top-right":    { top: "4%", left: "3%",    right: "360px", bottom: "4%" },
    "bottom-left":  { top: "4%", right: "3%",   left: "360px",  bottom: "4%" },
    "bottom-right": { top: "4%", left: "3%",    right: "360px", bottom: "4%" },
    "left-panel":   { top: "4%", left: "300px", right: "3%",    bottom: "4%" },
    "right-panel":  { top: "4%", left: "3%",    right: "300px", bottom: "4%" },
  };
  const pos = placements[cardPlacement] || placements["top-left"];
  const viz = visualZones[cardPlacement] || visualZones["top-left"];
  return (
    <>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={onClose}
        style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.52)", zIndex: 20, cursor: "pointer" }} />
      <motion.div
        initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        style={{ ...cardStyle, ...pos }}
      >
        <h1 style={{ margin: 0, fontSize: "22px", lineHeight: 1.2 }}>{cardContent.title}</h1>
        {cardContent.subtitle && (
          <p style={{ margin: "5px 0 0", fontSize: "11px", opacity: 0.55, fontStyle: "italic" }}>{cardContent.subtitle}</p>
        )}
        <p style={{ marginTop: "12px", lineHeight: "1.7", fontSize: "13px", whiteSpace: "pre-line" }}>{cardContent.body}</p>
        <div style={{ marginTop: "14px", display: "flex", gap: "7px", flexWrap: "wrap" }}>
          {cardContent.tags.map((tag) => (
            <div key={tag} style={{ padding: "5px 11px", borderRadius: "999px", background: "#e8d1c7", fontSize: "11px", color: "#5a3020" }}>{tag}</div>
          ))}
        </div>
        <button onClick={onClose}
          style={{ marginTop: "18px", border: "none", background: "#d89b8d", color: "white", padding: "9px 16px", borderRadius: "12px", cursor: "pointer", fontSize: "12px", fontFamily: "'Nunito', sans-serif" }}>
          Close
        </button>
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        style={{ position: "absolute", zIndex: 29, ...viz }}
      >
        <VisualPanel visuals={visuals} projectUrl={projectUrl} />
      </motion.div>
    </>
  );
}

/* ── CERTIFICATIONS DRAWER OVERLAY ── */
function CertificationsDrawer({ onClose }) {
  const certVisuals = [
    { type: "image", src: cert1, caption: "NSD Certified Basics of Information Security (NCBIS) · Cadet Level · Dec 2025" },
    { type: "image", src: cert2, caption: "NSD Certified Forensics Investigator (NCFI) · Cadet Level · Dec 2025" },
    { type: "image", src: cert3, caption: "Forensic Psychology: Criminal Profiling · Udemy · July 2025" },
  ];
  return (
    <>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={onClose}
        style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.52)", zIndex: 20, cursor: "pointer" }} />
      <motion.div
        initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        style={{ position: "absolute", bottom: "4%", left: "3%", width: "320px", maxHeight: "68vh", padding: "24px 26px", borderRadius: "22px", background: "#f4dfd3", color: "#5a3c2e", boxShadow: "0 8px 48px rgba(0,0,0,0.35)", fontFamily: "sans-serif", overflowY: "auto", zIndex: 30 }}
      >
        <h1 style={{ margin: 0, fontSize: "22px", lineHeight: 1.2 }}>Certifications</h1>
        <p style={{ margin: "5px 0 0", fontSize: "11px", opacity: 0.55, fontStyle: "italic" }}>Things I picked up along the way</p>
        <p style={{ marginTop: "12px", lineHeight: "1.7", fontSize: "13px" }}>
          Two NSD certifications from ISAC — a government-partnered international cybersecurity non-profit — both earned at Cadet level through MIT Manipal. One in information security basics, one in forensics investigation. Plus a Udemy cert in forensic psychology and criminal profiling, because apparently I also wanted to understand how criminals think. It all connects, I promise.
        </p>
        <div style={{ marginTop: "14px", display: "flex", gap: "7px", flexWrap: "wrap" }}>
          {["Cybersecurity", "NSD · ISAC", "Forensics", "MIT Manipal", "Udemy"].map((tag) => (
            <div key={tag} style={{ padding: "5px 11px", borderRadius: "999px", background: "#e8d1c7", fontSize: "11px", color: "#5a3020" }}>{tag}</div>
          ))}
        </div>
        <button onClick={onClose}
          style={{ marginTop: "18px", border: "none", background: "#d89b8d", color: "white", padding: "9px 16px", borderRadius: "12px", cursor: "pointer", fontSize: "12px", fontFamily: "'Nunito', sans-serif" }}>
          Close
        </button>
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        style={{ position: "absolute", zIndex: 29, top: "4%", left: "360px", right: "3%", bottom: "4%" }}
      >
        <VisualPanel visuals={certVisuals} projectUrl={null} />
      </motion.div>
    </>
  );
}

/* ── ABOUT SLIDESHOW ── */
function AboutSlideshow({ onClose }) {
  const [slide, setSlide] = useState(0);
  const [fading, setFading] = useState(false);
  const slides = [
    { photo: photo1, heading: "Hello!", body: "Seems like I've interested you enough.. thank you for your patience. Meet me... Anjana V Acharya.", socials: false },
    { photo: photo2, heading: null, body: "I'm a first year CS & FinTech student at MIT Manipal, currently a research fellow and ex-compliance intern who somehow ended up loving both. I like building things that sit at the edge of serious and creative, systems that work, stories that stick.", socials: false },
    { photo: photo3, heading: null, body: "If any of this felt like your kind of thing..\nI'm not hard to find. Let's talk.\n\n(also..this is how you'll usually find me.\nMe and my panda keychain against the world 🐼)", socials: true },
  ];
  const goTo = (next) => { setFading(true); setTimeout(() => { setSlide(next); setFading(false); }, 400); };
  const current = slides[slide];
  return (
    <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", fontFamily: "'Nunito', sans-serif", background: "linear-gradient(135deg, #f9dded 0%, #f5c8de 30%, #fce8f0 60%, #f0d0e8 100%)" }}>
      <div style={{ position: "absolute", top: "-10%", left: "-5%", width: "400px", height: "400px", borderRadius: "50%", background: "rgba(240,160,200,0.25)", filter: "blur(60px)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "-10%", right: "-5%", width: "350px", height: "350px", borderRadius: "50%", background: "rgba(220,140,180,0.2)", filter: "blur(60px)", pointerEvents: "none" }} />
      <motion.img key={slide} src={current.photo}
        initial={{ opacity: 0, scale: 1.03 }}
        animate={{ opacity: fading ? 0 : 0.88, scale: fading ? 1.03 : 1 }}
        transition={{ duration: 0.55, ease: "easeInOut" }}
        style={{ position: "absolute", width: "100%", height: "100%", objectFit: "contain", objectPosition: "center center" }}
      />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(180,80,120,0.55) 0%, transparent 55%)", zIndex: 1, pointerEvents: "none" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(240,180,210,0.3) 0%, transparent 30%)", zIndex: 1, pointerEvents: "none" }} />
      <motion.div key={"text-" + slide}
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: fading ? 0 : 1, x: fading ? -60 : 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        style={{ position: "absolute", bottom: current.socials ? "18%" : "12%", left: "6%", right: "6%", zIndex: 2, maxWidth: "560px" }}
      >
        {current.heading && (
          <p style={{ margin: "0 0 10px", fontSize: "44px", fontWeight: "800", color: "#6b1a3a", lineHeight: 1.1, textShadow: "0 2px 20px rgba(255,200,220,0.5)" }}>{current.heading}</p>
        )}
        <p style={{ margin: 0, fontSize: "17px", fontWeight: "700", color: "#4a0e28", lineHeight: "1.75", textShadow: "0 1px 8px rgba(255,200,220,0.4)" }}>{current.body}</p>
        {current.sub && (
          <p style={{ margin: "10px 0 0", fontSize: "14px", fontWeight: "600", color: "#8b3060", fontStyle: "italic", lineHeight: "1.6" }}>{current.sub}</p>
        )}
        {current.socials && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.6 }}
            style={{ marginTop: "20px", display: "flex", gap: "12px", flexWrap: "wrap" }}>
            {[
              { label: "LinkedIn", href: "https://www.linkedin.com/in/acharyaanjanav" },
              { label: "GitHub", href: "https://github.com/Anja-naahh" },
              { label: "Email", href: "mailto:acharyaanjanav@gmail.com" },
            ].map(({ label, href }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer"
                style={{ color: "#4a0e28", fontSize: "13px", fontWeight: "700", textDecoration: "none", padding: "9px 22px", borderRadius: "999px", border: "2px solid rgba(180,80,120,0.4)", background: "rgba(255,255,255,0.55)", backdropFilter: "blur(8px)" }}>
                {label}
              </a>
            ))}
          </motion.div>
        )}
      </motion.div>
      <div style={{ position: "absolute", bottom: "5%", left: "50%", transform: "translateX(-50%)", zIndex: 3, display: "flex", gap: "10px" }}>
        {slides.map((_, i) => (
          <div key={i} onClick={() => goTo(i)}
            style={{ width: i === slide ? "24px" : "8px", height: "8px", borderRadius: "999px", background: i === slide ? "#8b3060" : "rgba(140,60,90,0.35)", cursor: "pointer", transition: "all 0.35s ease" }} />
        ))}
      </div>
      {slide > 0 && (
        <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={() => goTo(slide - 1)}
          style={{ position: "absolute", left: "3%", top: "50%", transform: "translateY(-50%)", zIndex: 3, background: "rgba(255,255,255,0.35)", border: "2px solid rgba(180,80,120,0.3)", color: "#4a0e28", borderRadius: "999px", padding: "10px 16px", cursor: "pointer", fontSize: "18px", backdropFilter: "blur(6px)" }}>‹</motion.button>
      )}
      {slide < slides.length - 1 && (
        <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={() => goTo(slide + 1)}
          style={{ position: "absolute", right: "3%", top: "50%", transform: "translateY(-50%)", zIndex: 3, background: "rgba(255,255,255,0.35)", border: "2px solid rgba(180,80,120,0.3)", color: "#4a0e28", borderRadius: "999px", padding: "10px 16px", cursor: "pointer", fontSize: "18px", backdropFilter: "blur(6px)" }}>›</motion.button>
      )}
      <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} onClick={onClose}
        style={{ position: "absolute", top: "24px", right: "28px", zIndex: 3, background: "rgba(255,255,255,0.45)", border: "1px solid rgba(180,80,120,0.3)", color: "#4a0e28", borderRadius: "999px", padding: "8px 18px", cursor: "pointer", fontSize: "13px", fontWeight: "700", backdropFilter: "blur(6px)", fontFamily: "'Nunito', sans-serif" }}>
        ← back to studio
      </motion.button>
    </div>
  );
}

/* ── MAIN SCENE ── */
export default function RoomScene() {
  const [activeProject, setActiveProject] = useState(null);
  const [showAbout, setShowAbout] = useState(false);
  const [girlFrame, setGirlFrame] = useState(Neutral);
  const [isHovered, setIsHovered] = useState(false);
  const [showSteam, setShowSteam] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const audioRef = useRef(null);

  /* ── SCALE TO FIT ANY SCREEN ── */
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const updateScale = () => {
      const safeHeight =
  window.innerHeight < 600
    ? window.innerHeight - 10
    : window.innerHeight;
      const scaleX = window.innerWidth / BASE_W;
      const scaleY = safeHeight / BASE_H;
      const isMobile = window.innerWidth < 1024;

if (isMobile && window.innerWidth > window.innerHeight) {
  // mobile landscape
  setScale(scaleX * 1.005);
} else {
  // desktop/tablet
  setScale(Math.min(scaleX, scaleY));
}
    };
    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, []);

  /* ── MOBILE PORTRAIT DETECTION ── */
  const [isMobilePortrait, setIsMobilePortrait] = useState(false);
  useEffect(() => {
    const checkOrientation = () => {
      const mobile = window.innerWidth < 1024;
      const portrait = window.innerHeight > window.innerWidth;
      setIsMobilePortrait(mobile && portrait);
    };
    checkOrientation();
    window.addEventListener("resize", checkOrientation);
    return () => window.removeEventListener("resize", checkOrientation);
  }, []);

  const curtainFrames = [RoomCurtainMax, RoomCurtainMid, RoomCurtainMin];
  const bubbleProjects = ["rightwindow", "emptycanvas", "coffee"];
  const isZooming = activeProject && activeProject !== "girl" && !bubbleProjects.includes(activeProject);
  const [curtainFrame, setCurtainFrame] = useState(0);

  const startMusic = () => {
    const audio = audioRef.current;
    if (!audio || musicPlaying) return;
    audio.volume = 0.35;
    audio.loop = true;
    audio.play().then(() => setMusicPlaying(true)).catch(() => {});
  };

  const toggleMusic = (e) => {
    e.stopPropagation();
    const audio = audioRef.current;
    if (!audio) return;
    if (musicPlaying) { audio.pause(); setMusicPlaying(false); }
    else { audio.volume = 0.35; audio.loop = true; audio.play().then(() => setMusicPlaying(true)).catch(() => {}); }
  };

  /* ── GLOW SEQUENCE ── */
  const SEQUENCE = ["ssk","scam","internship","research","noir","certifications","girl","emptycanvas","coffee","rightwindow"];
  const [remaining, setRemaining] = useState([...SEQUENCE]);
  const [glowed, setGlowed] = useState(new Set());
  const sequenceDone = remaining.length === 0;
  const currentGlow = remaining[0] ?? null;

  /* ── HINTS: stay until clicked, not time-based ── */
  // sskHintDone = true once ssk has been clicked
  // scamHintDone = true once scam has been clicked
  const sskHintDone = glowed.has("ssk");
  const scamHintDone = glowed.has("scam");
  const showSskHint = !sskHintDone;
  const showScamHint = sskHintDone && !scamHintDone;

  const handleClick = (id) => {
    startMusic();
    if (id === "girl") {
      if (currentGlow !== "girl" && !sequenceDone) return;
      if (currentGlow === "girl" && !glowed.has("girl")) {
        setGlowed((prev) => new Set([...prev, "girl"]));
        setRemaining((prev) => prev.slice(1));
      }
      setShowAbout(true);
      return;
    }
    if (id === "certifications") {
      if (currentGlow !== "certifications" && !sequenceDone && !drawerOpen) return;
      if (currentGlow === "certifications" && !glowed.has("certifications")) {
        setGlowed((prev) => new Set([...prev, "certifications"]));
        setRemaining((prev) => prev.slice(1));
      }
      setDrawerOpen(true);
      setActiveProject("certifications");
      return;
    }
    setActiveProject(id);
    if (currentGlow === id && !glowed.has(id)) {
      setGlowed((prev) => new Set([...prev, id]));
      setRemaining((prev) => prev.slice(1));
    }
  };

  const closeProject = () => setActiveProject(null);

  useEffect(() => {
    if (isHovered) {
      setGirlFrame(smile);
      const t = setTimeout(() => setGirlFrame(Neutral), 1100);
      return () => clearTimeout(t);
    }
    const interval = setInterval(() => setGirlFrame((prev) => prev === Neutral ? paints : Neutral), 2000);
    return () => clearInterval(interval);
  }, [isHovered]);

  useEffect(() => {
    if (isZooming) return;
    const interval = setInterval(() => setCurtainFrame((prev) => (prev + 1) % curtainFrames.length), 2200);
    return () => clearInterval(interval);
  }, [isZooming]);

  useEffect(() => {
    const t = setInterval(() => setShowSteam((prev) => !prev), 2200);
    return () => clearInterval(t);
  }, []);

  const shouldGlow = (id) => currentGlow === id && !glowed.has(id);
  const glow = (id) => shouldGlow(id);
  const glowFilter = (id) => shouldGlow(id) ? "drop-shadow(0px 0px 18px rgba(255,230,180,0.95))" : "drop-shadow(0px 0px 0px rgba(0,0,0,0))";
  const glowScale = (id) => shouldGlow(id) ? 1.05 : 1;
  const hoverGlow = (id, color) => { if (!shouldGlow(id)) return {}; return { scale: 1.03, filter: `drop-shadow(0px 0px 14px ${color})` }; };

  const sskVisuals = [
    { type: "image", src: ssk1, caption: "branching dialogue and character choices" },
    { type: "image", src: ssk2, caption: "Prabha akka teaching finance through interactions" },
    { type: "image", src: ssk3, caption: "Score-based quiz for testing" },
    { type: "image", src: ssk4, caption: "Suggests saving methods" },
  ];
  const scamVisuals = [
    { type: "image", src: scam1, caption: "visualizing risky phrases and phishing patterns" },
    { type: "image", src: scam2, caption: "98.16% accuracy on SMS scam detection" },
  ];
  const noirVisuals = [{ type: "image", src: noir1, caption: "UUID-based transaction logging dashboard" }];
  const internshipVisuals = [
    { type: "image", src: intern1, caption: "representing compliance during NPCI audit" },
    { type: "image", src: intern2, caption: "My first secret santa gift.." },
    { type: "image", src: intern3, caption: "converted from unpaid to paid intern on merit" },
  ];
  const researchVisuals = [
    { type: "image", src: research1, caption: "field study-Puthige village, Karnataka" },
    { type: "video", src: research2, caption: "35 structured interviews, thematic analysis" },
    { type: "video", src: research3, caption: "examining scam fear and digital adoption barriers" },
  ];

  /* ── HINT ARROW SVG ── */
  const HintArrow = () => (
    <svg width="20" height="24" viewBox="0 0 20 24" fill="none">
      <path d="M10 2 L10 18 M4 13 L10 21 L16 13" stroke="rgba(255,230,160,0.95)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );

  return (
    /* ── OUTER SHELL — full viewport, black letterbox ── */
    <div
      style={{ width: "100vw", height: "100vh", overflow: "hidden", background: "black", display: "flex", alignItems: "center", justifyContent: "center" }}
      onClick={startMusic}
    >
      {/* ── PORTRAIT OVERLAY — outside scaling, covers full screen ── */}
      {isMobilePortrait && (
        <div style={{
          position: "fixed", inset: 0, background: "#120d0d", zIndex: 9999,
          display: "flex", flexDirection: "column", alignItems: "center",
          justifyContent: "center", color: "#f4dfd3",
          fontFamily: "'Nunito', sans-serif", textAlign: "center", padding: "8px 16px",
        }}>
          <div style={{ fontSize: "60px", marginBottom: "20px", animation: "spin 2s ease-in-out infinite" }}>📱</div>
          <h1 style={{ margin: 0, fontSize: "28px", marginBottom: "14px" }}>Rotate your device</h1>
          <p style={{ margin: 0, maxWidth: "320px", lineHeight: "1.7", fontSize: "15px", opacity: 0.75 }}>
            This portfolio was designed as an immersive studio experience and is best explored in landscape mode ✨
          </p>
        </div>
      )}

      {/* ── SCALING WRAPPER — always 982×695, scaled to fit any screen ── */}
      <div style={{
        width: `${BASE_W}px`,
        height: `${BASE_H}px`,
        position: "relative",
        transform: `scale(${scale})`,
        transformOrigin: "center center",
        overflow: "hidden",
        flexShrink: 0,
      }}>

        {/* AUDIO */}
        <audio ref={audioRef} src={musicTrack} preload="auto" />

        {/* MUSIC TOGGLE */}
        <motion.button
          onClick={toggleMusic}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}
          style={{
            position: "absolute", top: "5px", left: "16px", zIndex: 50,
            background: "rgba(255,255,255,0.18)", border: "1px solid rgba(255,220,180,0.35)",
            backdropFilter: "blur(6px)", borderRadius: "999px", padding: "7px 14px",
            cursor: "pointer", fontSize: "16px", color: "rgba(255,240,220,0.9)",
            fontFamily: "'Nunito', sans-serif", display: "flex", alignItems: "center", gap: "6px", lineHeight: 1,
          }}
        >
          {musicPlaying ? "🔊" : "🔇"}
          <span style={{ fontSize: "11px", opacity: 0.75 }}>{musicPlaying ? "music on" : "music off"}</span>
        </motion.button>

        {/* ── SSK HINT — stays until ssk is clicked ── */}
        <AnimatePresence>
          {showSskHint && (
            <motion.div
              key="ssk-hint"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.5 }}
              style={{
                position: "absolute",
                top: "7%",
                right: "40%",
                zIndex: 20,
                pointerEvents: "none",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "4px",
              }}
            >
              <p style={{
                margin: 0,
                fontFamily: "'Caveat', 'Nunito', cursive",
                fontSize: "15px",
                color: "rgba(255,240,200,0.95)",
                textShadow: "0 1px 6px rgba(0,0,0,0.6)",
                whiteSpace: "nowrap",
              }}>
                click the glowing object ✨
              </p>
              <HintArrow />
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── SCAM HINT — arrow only, shows after ssk clicked, until scam clicked ── */}
        <AnimatePresence>
          {showScamHint && (
            <motion.div
              key="scam-hint"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.5 }}
              style={{
                position: "absolute",
                top: "10%",
                left: "42%",
                zIndex: 20,
                pointerEvents: "none",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "4px",
              }}
            >
              <HintArrow />
            </motion.div>
          )}
        </AnimatePresence>

        {/* RIGHT WINDOW HITBOX */}
        <motion.div
          onClick={() => handleClick("rightwindow")}
          animate={{
            background: glow("rightwindow") ? "rgba(170,220,255,0.12)" : "transparent",
            boxShadow: glow("rightwindow") ? "0 0 65px rgba(120,210,255,0.55)" : "none",
            filter: glow("rightwindow") ? "drop-shadow(0px 0px 22px rgba(120,210,255,0.95)) drop-shadow(0px 0px 46px rgba(90,170,255,0.75))" : "none",
          }}
          whileHover={{ background: "rgba(180,220,255,0.05)" }}
          transition={{ duration: 0.6 }}
          style={{ position: "absolute", top: "17%", right: "10%", width: "11%", height: "43%", borderRadius: "14px", cursor: "pointer", zIndex: 4 }}
        />

        {/* ZOOMABLE ROOM */}
        <motion.div
          animate={{
            scale: activeProject && activeProject !== "girl" && !bubbleProjects.includes(activeProject) ? 2.1 : 1,
            x: activeProject === "scam" ? 250 : activeProject === "ssk" ? -220 : activeProject === "noir" ? 120 : activeProject === "internship" ? 200 : activeProject === "research" ? -100 : 0,
            y: activeProject === "scam" ? 120 : activeProject === "ssk" ? 120 : activeProject === "noir" ? -100 : activeProject === "internship" ? 50 : activeProject === "research" ? 80 : 0,
          }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          style={{ width: "100%", height: "100%", position: "relative" }}
        >
          <img src={roomBg} style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute" }} />
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at left center, transparent 20%, rgba(0,0,0,0.28) 100%)", zIndex: 1, pointerEvents: "none" }} />
          <img src={lamp} style={{ position: "absolute", top: "-1%", left: "72%", transform: "translateX(-50%)", width: "220px", zIndex: 3 }} />

          {/* ANIMATED LEFT WINDOW / INTERNSHIP */}
          <motion.img
            src={curtainFrames[curtainFrame]}
            onClick={() => handleClick("internship")}
            animate={{
              scale: glow("internship") ? 1.02 : 1,
              filter: glow("internship")
                ? "brightness(1.18) drop-shadow(0px 0px 28px rgba(255,220,100,1)) drop-shadow(0px 0px 60px rgba(255,190,70,0.9)) drop-shadow(0px 0px 100px rgba(255,160,40,0.55))"
                : "brightness(1.0) drop-shadow(0px 0px 0px rgba(0,0,0,0))",
            }}
            transition={{ duration: 0.45, ease: "easeInOut" }}
            style={{ position: "absolute", top: "-15%", left: "-1.2%", width: "40%", zIndex: 2, cursor: "pointer", pointerEvents: "auto" }}
          />

          {/* SCAMSLEUTH */}
          <motion.img
            onClick={() => handleClick("scam")}
            animate={{ scale: glowScale("scam"), filter: glowFilter("scam") }}
            whileHover={hoverGlow("scam", "rgba(255,230,200,0.7)")}
            transition={{ scale: { duration: 0.35 }, filter: { duration: 0.15 } }}
            src={scamPainting}
            style={{ position: "absolute", top: "14%", left: "38%", width: "140px", zIndex: 2, cursor: "pointer" }}
          />

          {/* SOCH SAMAJH KE */}
          <motion.img
            onClick={() => handleClick("ssk")}
            animate={{ scale: glowScale("ssk"), filter: glowFilter("ssk") }}
            whileHover={hoverGlow("ssk", "rgba(255,220,180,0.7)")}
            transition={{ scale: { duration: 0.35 }, filter: { duration: 0.15 } }}
            src={sskPainting}
            style={{ position: "absolute", top: "15%", right: "40%", width: "140px", zIndex: 2, cursor: "pointer" }}
          />

          {/* COFFEE MUG */}
          <motion.img
            src={mug} onClick={() => handleClick("coffee")}
            animate={{ scale: glow("coffee") ? 1.13 : 1, filter: glow("coffee") ? "drop-shadow(0px 0px 18px rgba(255,210,120,0.95)) drop-shadow(0px 0px 38px rgba(255,180,90,0.75))" : "none" }}
            transition={{ duration: 0.6 }}
            style={{ position: "absolute", bottom: "28%", left: "30%", width: "60px", zIndex: 8, cursor: "pointer" }}
          />

          {/* STEAM */}
          <motion.img
            animate={{ opacity: showSteam ? 0.85 : 0, y: showSteam ? -4 : 0 }}
            transition={{ duration: 1.5 }}
            src={steam}
            style={{ position: "absolute", bottom: "34%", left: "30.2%", width: "45px", zIndex: 9, pointerEvents: "none" }}
          />

          {/* EMPTY CANVASES */}
          <motion.img
            src={emptyCanvas} onClick={() => handleClick("emptycanvas")}
            animate={{ scale: glow("emptycanvas") ? 1.06 : 1, filter: glowFilter("emptycanvas") }}
            whileHover={hoverGlow("emptycanvas", "rgba(255,230,200,0.7)")}
            transition={{ scale: { duration: 0.35 }, filter: { duration: 0.15 } }}
            style={{ position: "absolute", bottom: "5%", left: "36%", width: "105px", zIndex: 6, opacity: 0.9, cursor: "pointer" }}
          />

          {/* RESEARCH PAPERS */}
          <motion.img
            onClick={() => handleClick("research")}
            animate={{ scale: glowScale("research"), filter: glow("research") ? "drop-shadow(0px 0px 16px rgba(255,240,220,0.9))" : "drop-shadow(8px 8px 10px rgba(0,0,0,0.18))", rotate: glow("research") ? -2 : 0 }}
            whileHover={glow("research") ? {} : { scale: 1.04, rotate: -2, filter: "drop-shadow(0px 0px 12px rgba(255,240,220,0.45))" }}
            transition={{ scale: { duration: 0.35 }, filter: { duration: 0.15 } }}
            src={papers}
            style={{ position: "absolute", bottom: "29%", left: "36%", width: "120px", zIndex: 6, cursor: "pointer" }}
          />

          {/* NOIR LEDGER */}
          <motion.img
            onClick={() => handleClick("noir")}
            animate={{ scale: glowScale("noir"), filter: glowFilter("noir") }}
            whileHover={hoverGlow("noir", "rgba(220,200,180,0.45)")}
            transition={{ scale: { duration: 0.35 }, filter: { duration: 0.15 } }}
            src={noirPainting}
            style={{ position: "absolute", bottom: "1%", right: "30%", width: "280px", transform: "rotate(-3deg)", zIndex: 3, cursor: "pointer" }}
          />

          {/* DESK */}
          <img src={desk} style={{ position: "absolute", bottom: "-10%", left: "20%", width: "550px", zIndex: 5 }} />

          {/* CERTIFICATE DRAWER */}
          <AnimatePresence>
            {(shouldGlow("certifications") || drawerOpen) && (
              <>
                {shouldGlow("certifications") && !drawerOpen && (
                  <motion.div
                    initial={{ opacity: 0 }} animate={{
  opacity: [0.85, 1, 0.85],
  scale: [1, 1.18, 1],
}} exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    style={{
  position: "absolute",
  bottom: "22%",
  left: "36%",

  width: "170px",
  height: "110px",
  borderRadius: "24px",

  background:
    "radial-gradient(circle, rgba(255,255,180,1) 0%, rgba(255,230,120,0.98) 20%, rgba(255,200,70,0.9) 40%, rgba(255,170,40,0.55) 65%, rgba(255,170,40,0) 100%)",

  filter: "blur(18px)",

  boxShadow: `
    0 0 30px rgba(255,255,180,1),
    0 0 60px rgba(255,230,120,1),
    0 0 100px rgba(255,200,70,0.95),
    0 0 150px rgba(255,170,40,0.85)
  `,

  zIndex: 999,
  pointerEvents: "none",

  mixBlendMode: "screen",
}}
                  />
                )}
                <motion.img
                  src={deskDrawer}
                  onClick={() => handleClick("certifications")}
                  initial={{ opacity: 0, y: 0 }}
                  animate={{ opacity: 1, y: drawerOpen ? -10 : 0, scale: shouldGlow("certifications") && !drawerOpen ? 1.015 : 1, filter: drawerOpen ? "drop-shadow(0px 6px 14px rgba(0,0,0,0.35))" : "none" }}
                  exit={{ opacity: 0 }}
                  whileHover={drawerOpen ? { scale: 1.01, filter: "drop-shadow(0px 6px 16px rgba(0,0,0,0.45))" } : shouldGlow("certifications") ? { scale: 1.02 } : {}}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  style={{ position: "absolute", bottom: "24%", left: "41%", width: "82px", zIndex: 6, cursor: "pointer", transform: "rotate(-3deg)", transformOrigin: "bottom center" }}
                />
              </>
            )}
          </AnimatePresence>0

          {/* GIRL */}
          <motion.img
            src={girlFrame}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            onClick={() => handleClick("girl")}
            animate={{
              filter: glow("girl")
                ? "drop-shadow(0px 0px 22px rgba(255,210,190,0.95)) drop-shadow(18px 24px 18px rgba(0,0,0,0.22))"
                : "drop-shadow(0px 0px 0px rgba(0,0,0,0)) drop-shadow(18px 24px 18px rgba(0,0,0,0.22))",
            }}
            whileHover={{ scale: 1.02 }}
            transition={{ scale: { duration: 0.35 }, filter: { duration: 0.15 } }}
            style={{
              position: "absolute", bottom: "-10%", right: "20%",
              width: girlFrame === Neutral ? "285px" : girlFrame === paints ? "295px" : "245px",
              zIndex: 9, cursor: "pointer",
            }}
          />
        </motion.div>

        {/* PROJECT OVERLAYS */}
        {activeProject === "certifications" && <CertificationsDrawer onClose={() => setActiveProject(null)} />}
        {activeProject === "scam" && (
          <ProjectOverlay onClose={closeProject} cardPlacement="top-right" visuals={scamVisuals} projectUrl={PROJECT_URLS.scam}
            cardContent={{ bg: "#f6e7df", color: "#4a2d24", title: "ScamSleuth", subtitle: "Python · ML · Streamlit · NLP",
              body: "This project started because my grandfather somehow clicked every suspicious link on the internet 😭\n\nSo I built ScamSleuth — a phishing and scam detection system that identifies fake SMS messages, impersonation attempts, and shady financial links before people accidentally trust them.",
              tags: ["Python", "ML", "Streamlit", "NLP", "Fraud Detection"] }} />
        )}
        {activeProject === "ssk" && (
          <ProjectOverlay onClose={closeProject} cardPlacement="bottom-right" visuals={sskVisuals} projectUrl={PROJECT_URLS.ssk}
            cardContent={{ bg: "#f4dfd3", color: "#5a3c2e", title: "Soch Samajh Ke", subtitle: "Godot · Twine · HTML · SugarCube",
              body: "The idea came after visiting my grandparent's village. I started building a story-driven game that teaches budgeting, digital literacy, and scam awareness through characters and choices. Built in Godot from a Twine prototype.\n\n*Flex: it reached the technical round for ANRF Government funding..hehe*",
              tags: ["Godot", "Game Design", "Research", "Storytelling", "Financial Inclusion"] }} />
        )}
        {activeProject === "noir" && (
          <ProjectOverlay onClose={closeProject} cardPlacement="bottom-right" visuals={noirVisuals} projectUrl={null}
            cardContent={{ bg: "#efe2d9", color: "#46332a", title: "Noir Ledger", subtitle: "Spring Boot · Thymeleaf · MySQL",
              body: "Noir Ledger is me pretending I run an entire fintech compliance team at 2am.\n\nIt's an experimental internal workflow concept exploring risk systems, monitoring tools, and product thinking for fintech operations.",
              tags: ["Fintech", "Springboot", "Thymeleaf", "MySQL", "Product Thinking"] }} />
        )}
        {activeProject === "research" && (
          <ProjectOverlay onClose={closeProject} cardPlacement="left-panel" visuals={researchVisuals} projectUrl={null}
            cardContent={{ bg: "#f4e4da", color: "#4e372e", title: "Research Paper", subtitle: "MIT Manipal Research Fellow · 2025-Present",
              body: "Understanding Financial Literacy and Digital Transaction Comfort in Rural Karnataka: Puthige Village.\n\nSomewhere between building projects and overthinking life, I also started writing a research paper. A study on financial literacy and how people of Puthige perceive finance and its digital tools.\n\nPhewww...that was really tiring.",
              tags: ["Research", "Fintech", "Rural Finance", "Behavioral Design", "Qualitative Study"] }} />
        )}
        {activeProject === "internship" && (
          <ProjectOverlay onClose={closeProject} cardPlacement="bottom-left" visuals={internshipVisuals} projectUrl={null}
            cardContent={{ bg: "#f3e0d5", color: "#52362b", title: "My open window: Internship at Card91", subtitle: "Compliance Officer · Monepeak Fintech · Dec 2025 - Jan 2026",
              body: "While I kept building things, I got to intern as a Compliance Officer at Moneypeak Pvt Ltd (Card 91).Represented internal compliance during an NPCI audit, conducted CIA triad risk assessments on APIs and data pipelines, and got converted from unpaid to paid intern on merit.What a beautiful experience.",
              tags: ["Fintech", "Compliance", "Risk Assessment", "NPCI", "Product"] }} />
        )}

        {/* SPEECH BUBBLE: RIGHT WINDOW */}
        {activeProject === "rightwindow" && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={closeProject}
              style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 20, cursor: "pointer" }} />
            <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.35 }}
              style={{ position: "absolute", top: "15%", right: "20%", zIndex: 30, fontFamily: "sans-serif" }}>
              <div style={{ width: "220px", padding: "16px 18px", borderRadius: "18px", background: "#f3e0d5", color: "#52362b", boxShadow: "0 4px 24px rgba(0,0,0,0.22)", position: "relative" }}>
                <div style={{ position: "absolute", right: "-12px", top: "24px", width: 0, height: 0, borderTop: "10px solid transparent", borderBottom: "10px solid transparent", borderLeft: "13px solid #f3e0d5" }} />
                <p style={{ margin: 0, fontSize: "13px", fontWeight: "600", lineHeight: "1.6" }}>What's next?</p>
                <p style={{ margin: "8px 0 0", fontSize: "12px", lineHeight: "1.6" }}>This window is closed for now...but the light is already peeking through. Looking for my next chapter in product and fintech. 🌅</p>
                <div style={{ marginTop: "10px", display: "flex", gap: "6px", flexWrap: "wrap" }}>
                  {["Open to opportunities", "Product", "Fintech"].map((tag) => (
                    <div key={tag} style={{ padding: "4px 10px", borderRadius: "999px", background: "#e6cec1", fontSize: "11px" }}>{tag}</div>
                  ))}
                </div>
                <button onClick={closeProject} style={{ marginTop: "12px", border: "none", background: "#d89b8d", color: "white", padding: "7px 14px", borderRadius: "10px", cursor: "pointer", fontSize: "12px" }}>Close</button>
              </div>
            </motion.div>
          </>
        )}

        {/* SPEECH BUBBLE: EMPTY CANVAS */}
        {activeProject === "emptycanvas" && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={closeProject}
              style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 20, cursor: "pointer" }} />
            <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.35 }}
              style={{ position: "absolute", bottom: "18%", left: "36%", zIndex: 30, fontFamily: "sans-serif" }}>
              <div style={{ width: "210px", padding: "14px 16px", borderRadius: "16px", background: "#f3e0d5", color: "#52362b", boxShadow: "0 4px 24px rgba(0,0,0,0.22)", position: "relative" }}>
                <div style={{ position: "absolute", bottom: "-10px", left: "30px", width: 0, height: 0, borderLeft: "10px solid transparent", borderRight: "10px solid transparent", borderTop: "11px solid #f3e0d5" }} />
                <p style={{ margin: 0, fontSize: "12px", lineHeight: "1.5" }}>Empty canvases... not for long tho..waiting for more crazy late-night systems and stories to map out.</p>
                <button onClick={closeProject} style={{ marginTop: "10px", border: "none", background: "#d89b8d", color: "white", padding: "6px 12px", borderRadius: "8px", cursor: "pointer", fontSize: "11px" }}>Close</button>
              </div>
            </motion.div>
          </>
        )}

        {/* SPEECH BUBBLE: COFFEE */}
        {activeProject === "coffee" && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={closeProject}
              style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 20, cursor: "pointer" }} />
            <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.35 }}
              style={{ position: "absolute", bottom: "34.5%", left: "25.6%", zIndex: 30, fontFamily: "sans-serif" }}>
              <div style={{ width: "180px", padding: "12px 14px", borderRadius: "16px", background: "#f3e0d5", color: "#52362b", boxShadow: "0 4px 24px rgba(0,0,0,0.22)", position: "relative" }}>
                <div style={{ position: "absolute", bottom: "-10px", right: "70px", width: 0, height: 0, borderLeft: "10px solid transparent", borderRight: "10px solid transparent", borderTop: "11px solid #f3e0d5" }} />
                <p style={{ margin: 0, fontSize: "12px", lineHeight: "1.5" }}>Oh this? This is nothing..I just looove coffee so...✨aestheticss✨</p>
                <button onClick={closeProject} style={{ marginTop: "10px", border: "none", background: "#d89b8d", color: "white", padding: "6px 12px", borderRadius: "8px", cursor: "pointer", fontSize: "11px" }}>Close</button>
              </div>
            </motion.div>
          </>
        )}

        {/* ABOUT SLIDESHOW */}
        {showAbout && (
          <div style={{ position: "absolute", inset: 0, zIndex: 100 }}>
            <AboutSlideshow onClose={() => { setShowAbout(false); setActiveProject(null); }} />
          </div>
        )}

      </div>{/* end scaling wrapper */}
    </div>
  );
}