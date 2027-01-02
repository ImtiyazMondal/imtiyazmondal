import { useCallback, useEffect, useRef, useState } from 'react'
import heroImg from './assets/hero.png'
import './App.css'
import Navbar from './Components/Navbar.jsx'
import AmbientBackground from './Components/AmbientBackground.jsx'
import CommandPalette from './Components/CommandPalette.jsx'
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaFacebook,
  FaCheckCircle,
  FaEnvelope,
  FaCss3Alt,
  FaGraduationCap,
  FaBookOpen,
  FaCopy,
  FaCheck,
  FaSpinner,
  FaPaperPlane,
  FaExclamationCircle,
  FaTimes,
  FaUser,
  FaCommentDots,
  FaArrowUp,
  FaRocket
} from 'react-icons/fa'
import { VscVscode } from "react-icons/vsc";
import {
  SiReact,
  SiHtml5,
  SiTailwindcss,
  SiJavascript,
  SiCplusplus,
  SiGit,
  SiGithub,
  SiVercel
} from 'react-icons/si'

const CONTACT_EMAIL = "mondalimtiyaz125@gmail.com";
const CURRENT_YEAR = new Date().getFullYear();
const SECTION_IDS = ["home", "skills", "projects", "education", "contact"];
const HERO_ROLES = [
  "Frontend Developer",
  "React.js Developer",
  "UI Crafter",
  "CSE Student"
];

const SKILL_GROUPS = [
  {
    id: "frontend",
    title: "Frontend",
    icon: SiReact,
    accent: "cyan",
    spanFull: false,
    items: [
      { name: "React", icon: SiReact, color: "#22d3ee" },
      { name: "HTML5", icon: SiHtml5, color: "#f97316" },
      { name: "CSS3", icon: FaCss3Alt, color: "#3b82f6" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06b6d4" }
    ]
  },
  {
    id: "languages",
    title: "Languages",
    icon: SiJavascript,
    accent: "purple",
    spanFull: false,
    items: [
      { name: "JavaScript", icon: SiJavascript, color: "#facc15" },
      { name: "C++", icon: SiCplusplus, color: "#a78bfa" }
    ]
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    icon: SiGithub,
    accent: "indigo",
    spanFull: true,
    items: [
      { name: "Git", icon: SiGit, color: "#f97316" },
      { name: "GitHub", icon: SiGithub, color: "#a5a0ff" },
      { name: "GitHub Copilot", icon: SiGithub, color: "#38bdf8" },
      { name: "Vercel", icon: SiVercel, color: "#c4b5fd" },
      { name: "Vs code", icon: VscVscode, color: "#3b82f6" }
    ]
  }
];

const PROJECTS = [
  {
    id: "currency",
    title: "Currency Converter",
    description:
      "A currency conversion application that allows users to convert between different currencies using exchange-rate data.",
    tech: ["HTML", "CSS", "JavaScript", "API"],
    url: "https://currencyconverter-lovat.vercel.app/",
    bannerGradient: "from-indigo-500 to-purple-600",
    bannerSymbol: "💱",
    bannerClass: "text-5xl transition-transform duration-300 group-hover:scale-115 group-hover:rotate-6",
    spotlightColor: "rgba(129, 140, 248, 0.22)"
  },
  {
    id: "amazon",
    title: "Amazon Clone",
    description:
      "An Amazon-inspired frontend project designed to recreate an online shopping interface.",
    tech: ["HTML", "CSS", "JavaScript"],
    url: "https://amazonclone-self-pi.vercel.app/",
    bannerGradient: "from-orange-400 to-yellow-600",
    bannerSymbol: "🛒",
    bannerClass: "text-5xl transition-transform duration-300 group-hover:scale-115 group-hover:-rotate-6",
    spotlightColor: "rgba(251, 146, 60, 0.22)"
  },
  {
    id: "tictactoe",
    title: "Tic Tac Toe",
    description:
      "A classic two-player Tic Tac Toe game with interactive gameplay and a simple, user-friendly interface.",
    tech: ["HTML", "CSS", "JavaScript"],
    url: "https://tic-tac-toe-eta-eight-52.vercel.app/",
    bannerGradient: "from-pink-500 to-purple-600",
    bannerSymbol: "X O",
    bannerClass: "text-5xl font-bold text-white transition-transform duration-300 group-hover:scale-115",
    spotlightColor: "rgba(236, 72, 153, 0.22)"
  }
];

const EDUCATION_ITEMS = [
  {
    id: "btech",
    title: "B.Tech in Computer Science & Engineering",
    institution: "Greater Kolkata College Of Engineering & Management ,MAKAUT",
    meta: "4th Year | CGPA: 7.74/10",
    badge: "4th Year",
    progress: 77.4,
    icon: FaGraduationCap,
    highlight: true
  },
  {
    id: "hs",
    title: "Higher Secondary Education",
    institution: null,
    meta: "WBCHSE (2023) · Marks: 63.5%",
    badge: "2023",
    progress: 63.5,
    icon: FaBookOpen,
    highlight: false
  },
  {
    id: "secondary",
    title: "Secondary Education",
    institution: null,
    meta: "WBBSE (2021) · Marks: 80%",
    badge: "2021",
    progress: 80,
    icon: FaCheckCircle,
    highlight: false
  }
];

function App() {

  const [darkMode, setDarkMode] = useState(true);

  // Global scroll & navigation state
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Custom smooth page cursor state & refs
  const [cursorEnabled] = useState(() => {
    if (typeof window === "undefined") return false;
    return (
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  });
  const [cursorVisible, setCursorVisible] = useState(false);
  const [cursorHovering, setCursorHovering] = useState(false);
  const [cursorOnText, setCursorOnText] = useState(false);
  const [cursorPressed, setCursorPressed] = useState(false);
  const [cursorRipples, setCursorRipples] = useState([]);
  const cursorDotRef = useRef(null);
  const cursorRingRef = useRef(null);
  const cursorAuraRef = useRef(null);
  const cursorPosRef = useRef({
    targetX: -200,
    targetY: -200,
    ringX: -200,
    ringY: -200,
    auraX: -200,
    auraY: -200
  });
  const rippleTimersRef = useRef([]);

  // Hero 3D tilt state
  const [heroTilt, setHeroTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, active: false });

  // Skills section interactive state
  const [activeSkillCategory, setActiveSkillCategory] = useState("all");
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [cardSpotlights, setCardSpotlights] = useState({});

  // Projects interactive spotlight state
  const [projectSpotlights, setProjectSpotlights] = useState({});

  // Education interactive focus state
  const [activeEducationId, setActiveEducationId] = useState("btech");
  const [educationVisible, setEducationVisible] = useState(false);

  // Ambient background, command palette, toast & interactive events state
  const [particlesEnabled, setParticlesEnabled] = useState(true);
  const [burstSignal, setBurstSignal] = useState(0);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);
  const [resumeFeedback, setResumeFeedback] = useState(false);
  const resumeTimerRef = useRef(null);
  const [magneticOffsets, setMagneticOffsets] = useState({});
  const [typedRole, setTypedRole] = useState(HERO_ROLES[0]);

  // Contact form state
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [formErrors, setFormErrors] = useState({});
  const [formStatus, setFormStatus] = useState("idle"); // idle | sending | success | error
  const [statusMessage, setStatusMessage] = useState("");
  const [emailCopied, setEmailCopied] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const showToast = useCallback((message, tone = "accent") => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), message, tone });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 2600);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    };
  }, []);

  const toggleTheme = useCallback(() => {
    setDarkMode((prevMode) => {
      const nextMode = !prevMode;
      showToast(nextMode ? "Switched to Dark Mode" : "Switched to Light Mode");
      return nextMode;
    });
  }, [showToast]);

  const toggleParticles = useCallback(() => {
    setParticlesEnabled((prev) => {
      const next = !prev;
      showToast(next ? "Starfield resumed" : "Starfield paused");
      return next;
    });
  }, [showToast]);

  const triggerBurst = useCallback(() => {
    if (!particlesEnabled) {
      setParticlesEnabled(true);
    }
    setBurstSignal((prev) => prev + 1);
    showToast("Warp jump triggered");
  }, [particlesEnabled, showToast]);

  const navigateToSection = useCallback((sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const handleMagneticMove = (e, key, strength = 0.24) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setMagneticOffsets((prev) => ({ ...prev, [key]: { x, y } }));
  };

  const handleMagneticLeave = (key) => {
    setMagneticOffsets((prev) => ({ ...prev, [key]: { x: 0, y: 0 } }));
  };

  const getMagneticStyle = (key) => {
    const offset = magneticOffsets[key];
    if (!offset || (offset.x === 0 && offset.y === 0)) return undefined;
    return {
      transform: `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)`
    };
  };

  const triggerResumeDownload = useCallback(() => {
    const link = document.createElement("a");
    link.href = "/imtiyazmondalresume.pdf";
    link.download = "imtiyazmondalresume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setResumeFeedback(true);
    showToast("Downloading resume PDF...", "success");
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = window.setTimeout(() => setResumeFeedback(false), 2400);
  }, [showToast]);

  // Smooth Hero role typing / cycling effect
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      return;
    }

    let roleIdx = 0;
    let charIdx = HERO_ROLES[0].length;
    let isDeleting = false;
    let timeoutId = null;

    const tick = () => {
      const current = HERO_ROLES[roleIdx];

      if (!isDeleting) {
        if (charIdx < current.length) {
          charIdx += 1;
          setTypedRole(current.slice(0, charIdx));
          timeoutId = window.setTimeout(tick, 68);
        } else {
          isDeleting = true;
          timeoutId = window.setTimeout(tick, 1900);
        }
      } else if (charIdx > 0) {
        charIdx -= 1;
        setTypedRole(current.slice(0, charIdx));
        timeoutId = window.setTimeout(tick, 38);
      } else {
        isDeleting = false;
        roleIdx = (roleIdx + 1) % HERO_ROLES.length;
        timeoutId = window.setTimeout(tick, 320);
      }
    };

    timeoutId = window.setTimeout(() => {
      isDeleting = true;
      tick();
    }, 2400);

    return () => {
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, []);

  // Scroll progress & Back-to-Top visibility event
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setScrollProgress(Math.min(100, Math.max(0, progress)));
      setShowBackToTop(scrollTop > 260);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  // Active section spy + scroll reveal observer
  useEffect(() => {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.05 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });

    const revealElements = document.querySelectorAll(".reveal-section");
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            if (entry.target.id === "education") {
              setEducationVisible(true);
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealElements.forEach((el) => revealObserver.observe(el));

    return () => {
      sectionObserver.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  // Whole-page smooth custom cursor, ambient spotlight aura & click ripples (fine pointers only)
  useEffect(() => {
    if (!cursorEnabled) {
      return;
    }

    document.body.classList.add("custom-cursor-active");

    let rafId = null;
    let rippleCounter = 0;

    const animate = () => {
      const pos = cursorPosRef.current;

      pos.ringX += (pos.targetX - pos.ringX) * 0.16;
      pos.ringY += (pos.targetY - pos.ringY) * 0.16;
      pos.auraX += (pos.targetX - pos.auraX) * 0.08;
      pos.auraY += (pos.targetY - pos.auraY) * 0.08;

      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate3d(${pos.targetX}px, ${pos.targetY}px, 0) translate(-50%, -50%)`;
      }
      if (cursorRingRef.current) {
        cursorRingRef.current.style.transform = `translate3d(${pos.ringX}px, ${pos.ringY}px, 0) translate(-50%, -50%)`;
      }
      if (cursorAuraRef.current) {
        cursorAuraRef.current.style.transform = `translate3d(${pos.auraX}px, ${pos.auraY}px, 0) translate(-50%, -50%)`;
      }

      rafId = window.requestAnimationFrame(animate);
    };

    const handleMouseMove = (e) => {
      const pos = cursorPosRef.current;
      if (pos.targetX < -100) {
        pos.ringX = e.clientX;
        pos.ringY = e.clientY;
        pos.auraX = e.clientX;
        pos.auraY = e.clientY;
      }
      pos.targetX = e.clientX;
      pos.targetY = e.clientY;
      setCursorVisible(true);

      const target = e.target;
      const isTextField =
        target instanceof Element &&
        Boolean(target.closest("input, textarea, select, [contenteditable='true']"));
      const isInteractive =
        !isTextField &&
        target instanceof Element &&
        Boolean(target.closest("a, button, [role='button'], [role='tab']"));

      setCursorOnText(isTextField);
      setCursorHovering(isInteractive);
    };

    const handleMouseDown = (e) => {
      setCursorPressed(true);
      const id = ++rippleCounter;
      const x = e.clientX;
      const y = e.clientY;
      setCursorRipples((prev) => [...prev.slice(-4), { id, x, y }]);
      const timer = window.setTimeout(() => {
        setCursorRipples((prev) => prev.filter((r) => r.id !== id));
      }, 680);
      rippleTimersRef.current.push(timer);
    };

    const handleMouseUp = () => {
      setCursorPressed(false);
    };

    const handleMouseLeaveWindow = () => {
      setCursorVisible(false);
      setCursorHovering(false);
      setCursorPressed(false);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("mouseup", handleMouseUp, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeaveWindow);
    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeaveWindow);
      if (rafId) window.cancelAnimationFrame(rafId);
      rippleTimersRef.current.forEach((t) => window.clearTimeout(t));
      rippleTimersRef.current = [];
      document.body.classList.remove("custom-cursor-active");
    };
  }, [cursorEnabled]);

  // Back to Top action
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Hero 3D tilt handlers
  const handleHeroMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setHeroTilt({
      rotateX: (0.5 - py) * 14,
      rotateY: (px - 0.5) * 14,
      glareX: px * 100,
      glareY: py * 100,
      active: true
    });
  };

  const handleHeroMouseLeave = () => {
    setHeroTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, active: false });
  };

  // Skills card mouse-tracking spotlight events
  const handleCardMouseMove = (e, groupId) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCardSpotlights((prev) => ({
      ...prev,
      [groupId]: { x: e.clientX - rect.left, y: e.clientY - rect.top, active: true }
    }));
  };

  const handleCardMouseLeave = (groupId) => {
    setCardSpotlights((prev) => ({
      ...prev,
      [groupId]: { ...(prev[groupId] || { x: 0, y: 0 }), active: false }
    }));
  };

  const handleSkillClick = (skill, groupTitle) => {
    setSelectedSkill((prev) =>
      prev?.name === skill.name && prev?.groupTitle === groupTitle
        ? null
        : { ...skill, groupTitle }
    );
  };

  // Project card mouse-tracking spotlight events
  const handleProjectMouseMove = (e, projectId) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setProjectSpotlights((prev) => ({
      ...prev,
      [projectId]: { x: e.clientX - rect.left, y: e.clientY - rect.top, active: true }
    }));
  };

  const handleProjectMouseLeave = (projectId) => {
    setProjectSpotlights((prev) => ({
      ...prev,
      [projectId]: { ...(prev[projectId] || { x: 0, y: 0 }), active: false }
    }));
  };

  // Contact handlers
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: "" }));
    }
    if (formStatus === "error") {
      setFormStatus("idle");
      setStatusMessage("");
    }
  };

  const validateForm = () => {
    const errors = {};
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName) {
      errors.name = "Please enter your name.";
    }
    if (!trimmedEmail) {
      errors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      errors.email = "Please enter a valid email address.";
    }
    if (!trimmedMessage) {
      errors.message = "Please enter a message.";
    } else if (trimmedMessage.length < 5) {
      errors.message = "Message should be at least 5 characters.";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Portfolio Contact from ${formData.name.trim() || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\nMessage:\n${formData.message.trim()}`
    );
    return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setFormStatus("sending");
    setStatusMessage("");

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
          _subject: `Portfolio Contact from ${formData.name.trim()}`,
          _template: "table"
        })
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || data?.success === "false" || data?.success === false) {
        throw new Error(
          data?.message || "Unable to send your message right now. Please try again or use your email app."
        );
      }

      setFormStatus("success");
      setStatusMessage("Your message has been sent successfully. I'll get back to you soon!");
    } catch (error) {
      setFormStatus("error");
      setStatusMessage(
        error?.message || "Could not send message right now. You can retry or send via your email app below."
      );
    }
  };

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setEmailCopied(true);
      showToast("Email copied to clipboard!", "success");
      setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      const textArea = document.createElement("textarea");
      textArea.value = CONTACT_EMAIL;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setEmailCopied(true);
      showToast("Email copied to clipboard!", "success");
      setTimeout(() => setEmailCopied(false), 2000);
    }
  }, [showToast]);

  // Global keyboard shortcut events (Ctrl/Cmd+K, 1-5, T, P, B, Escape)
  useEffect(() => {
    const handleKeyDown = (e) => {
      const target = e.target;
      const isTyping =
        target instanceof Element &&
        Boolean(target.closest("input, textarea, select, [contenteditable='true']"));

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
        return;
      }

      if (e.key === "Escape") {
        if (paletteOpen) {
          setPaletteOpen(false);
        } else if (selectedSkill) {
          setSelectedSkill(null);
        }
        return;
      }

      if (isTyping || e.ctrlKey || e.metaKey || e.altKey || paletteOpen) {
        return;
      }

      const key = e.key.toLowerCase();
      if (key === "t") {
        e.preventDefault();
        toggleTheme();
      } else if (key === "p") {
        e.preventDefault();
        toggleParticles();
      } else if (key === "b") {
        e.preventDefault();
        triggerBurst();
      } else if (["1", "2", "3", "4", "5"].includes(key)) {
        const index = Number(key) - 1;
        const targetId = SECTION_IDS[index];
        if (targetId) {
          e.preventDefault();
          navigateToSection(targetId);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [paletteOpen, selectedSkill, toggleTheme, toggleParticles, triggerBurst, navigateToSection]);

  const resetContactForm = () => {
    setFormData({ name: "", email: "", message: "" });
    setFormErrors({});
    setFormStatus("idle");
    setStatusMessage("");
    setFocusedField(null);
  };

  const visibleSkillGroups =
    activeSkillCategory === "all"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.id === activeSkillCategory);

  const subtleText = darkMode ? "text-gray-400" : "text-gray-600";

  // SVG progress ring values for sticky Back-to-Top button
  const ringRadius = 22;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference - (scrollProgress / 100) * ringCircumference;

  return (
    <div
      className={`min-h-screen transition-colors duration-500 overflow-x-clip ${
        darkMode
          ? "bg-[#040507] text-white"
          : "bg-[#eaecf4] text-gray-900"
      }`}
    >
      <Navbar
        darkMode={darkMode}
        toggleTheme={toggleTheme}
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main className="min-h-screen relative">

        {/* Multi-layered interactive ambient background (mesh gradient, aurora orbs, grid, constellation canvas & sparks) */}
        <AmbientBackground
          darkMode={darkMode}
          particlesEnabled={particlesEnabled}
          burstSignal={burstSignal}
          cursorAuraRef={cursorAuraRef}
          cursorEnabled={cursorEnabled}
          cursorVisible={cursorVisible}
        />

        {/*-------------------------- Hero Section -----------------------------*/}
        <section
          id="home"
          className="relative z-10 max-w-7xl mx-auto px-6 md:pl-16 lg:pl-24 py-16 md:py-20 grid grid-cols-1 md:grid-cols-2 items-center gap-12"
        >
          {/* Left Hero Content */}
          <div className="space-y-6 animate-fade-slide-up">

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#A5A0FF]/30 bg-[#A5A0FF]/10 hover:bg-[#A5A0FF]/15 transition-colors duration-200">
              <span className="w-2 h-2 rounded-full bg-[#A5A0FF] animate-pulse" />
              <p className="text-[#A5A0FF] text-sm font-medium">
                Hello, I'm
              </p>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight tracking-tight">
              <span
                className={
                  darkMode
                    ? "bg-gradient-to-r from-white via-white to-[#A5A0FF] bg-clip-text text-transparent"
                    : "bg-gradient-to-r from-gray-900 via-gray-800 to-indigo-600 bg-clip-text text-transparent"
                }
              >
                Imtiyaz Mondal
              </span>
            </h1>

            <h2 className="text-2xl md:text-3xl font-semibold text-[#A5A0FF] min-h-[2.25rem] flex items-center">
              <span>{typedRole}</span>
              <span
                aria-hidden="true"
                className="animate-caret inline-block w-[3px] h-7 md:h-8 ml-1 rounded-full bg-cyan-400"
              />
            </h2>

            <p className={`${subtleText} text-base md:text-lg leading-relaxed max-w-xl`}>
              I'm a passionate Frontend Developer and a 4th-year Computer Science & Engineering student who enjoys building modern, responsive, and user-friendly web applications. I work with HTML, CSS, JavaScript, React.js, and Tailwind CSS, along with Git, GitHub, and Vercel.

              I love turning creative ideas into engaging digital experiences through clean code and thoughtful design. I've built projects like a Currency Converter, Tic Tac Toe, and Amazon Clone, strengthening my practical development skills. I'm always eager to learn new technologies, solve problems, and grow as a Frontend Developer.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-3.5 pt-3">

              <a
                href="/imtiyazmondalresume.pdf"
                download
                onClick={() => {
                  setResumeFeedback(true);
                  showToast("Downloading resume PDF...", "success");
                  if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
                  resumeTimerRef.current = window.setTimeout(() => setResumeFeedback(false), 2400);
                }}
                onMouseMove={(e) => handleMagneticMove(e, "resume", 0.18)}
                onMouseLeave={() => handleMagneticLeave("resume")}
                style={getMagneticStyle("resume")}
                className="btn-shine inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#A5A0FF] to-indigo-400 text-[#101116] font-semibold hover:from-[#958fff] hover:to-indigo-300 shadow-lg shadow-[#A5A0FF]/25 hover:shadow-[#A5A0FF]/45 transition-all duration-200"
              >
                {resumeFeedback && <FaCheck className="text-sm animate-gentle-pop" />}
                <span>{resumeFeedback ? "Downloading..." : "Download My Resume"}</span>
              </a>

              {/* GitHub Button */}
              <a
                href="https://github.com/ImtiyazMondal"
                target="_blank"
                rel="noopener noreferrer"
                onMouseMove={(e) => handleMagneticMove(e, "hero-gh", 0.28)}
                onMouseLeave={() => handleMagneticLeave("hero-gh")}
                style={getMagneticStyle("hero-gh")}
                className={`flex items-center justify-center w-12 h-12 rounded-xl border border-[#A5A0FF]/60 text-[#A5A0FF] hover:bg-[#A5A0FF] hover:text-[#101116] transition-all duration-200 ${
                  darkMode ? "bg-[#A5A0FF]/8 backdrop-blur-sm" : "bg-white/85 backdrop-blur-sm shadow-sm"
                }`}
                aria-label="GitHub"
              >
                <FaGithub size={22} />
              </a>

              {/* LinkedIn Button */}
              <a
                href="https://www.linkedin.com/in/imtiyaz07"
                target="_blank"
                rel="noopener noreferrer"
                onMouseMove={(e) => handleMagneticMove(e, "hero-li", 0.28)}
                onMouseLeave={() => handleMagneticLeave("hero-li")}
                style={getMagneticStyle("hero-li")}
                className={`flex items-center justify-center w-12 h-12 rounded-xl border border-[#A5A0FF]/60 text-[#A5A0FF] hover:bg-[#A5A0FF] hover:text-[#101116] transition-all duration-200 ${
                  darkMode ? "bg-[#A5A0FF]/8 backdrop-blur-sm" : "bg-white/85 backdrop-blur-sm shadow-sm"
                }`}
                aria-label="LinkedIn"
              >
                <FaLinkedin size={22} />
              </a>

              {/* Subtle Warp Jump Effect Button */}
              <button
                type="button"
                onClick={triggerBurst}
                title="Trigger warp jump (B)"
                aria-label="Trigger warp jump"
                onMouseMove={(e) => handleMagneticMove(e, "hero-spark", 0.28)}
                onMouseLeave={() => handleMagneticLeave("hero-spark")}
                style={getMagneticStyle("hero-spark")}
                className={`flex items-center justify-center w-12 h-12 rounded-xl border transition-all duration-200 cursor-pointer ${
                  darkMode
                    ? "border-white/15 bg-white/[0.04] text-slate-300 hover:bg-white/12 hover:text-white hover:border-[#A5A0FF]/50"
                    : "border-slate-300 bg-white/85 text-slate-700 hover:bg-slate-800 hover:text-white shadow-sm"
                }`}
              >
                <FaRocket size={16} />
              </button>

            </div>

          </div>

          {/* Right Profile Image with Interactive 3D Tilt & Glare */}
          <div className="flex justify-center md:justify-end md:pr-8">

            <div
              onMouseMove={handleHeroMouseMove}
              onMouseLeave={handleHeroMouseLeave}
              className="group relative w-64 h-72 md:w-80 md:h-[380px] animate-float-slow cursor-pointer"
              style={{ perspective: "900px" }}
            >
              <div
                className="relative w-full h-full transition-transform duration-200 ease-out"
                style={{
                  transform: `rotateX(${heroTilt.rotateX}deg) rotateY(${heroTilt.rotateY}deg)`
                }}
              >
                {/* Soft outer glow */}
                <div className="absolute -inset-4 bg-gradient-to-tr from-[#A5A0FF]/25 via-transparent to-cyan-400/20 rounded-[2rem] blur-2xl opacity-80 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Background Decoration */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#A5A0FF]/30 to-cyan-400/15 rounded-3xl rotate-6 transition-transform duration-500 group-hover:rotate-3 group-hover:scale-[1.02]" />

                {/* Profile Image */}
                <div
                  className={`relative w-full h-full rounded-3xl overflow-hidden border shadow-2xl transition-shadow duration-500 ${
                    darkMode
                      ? "border-[#A5A0FF]/35 shadow-black/40 group-hover:shadow-[#A5A0FF]/20"
                      : "border-white shadow-indigo-200/60 group-hover:shadow-indigo-300/70"
                  }`}
                >
                  <img
                    src={heroImg}
                    alt="Imtiyaz Mondal - Frontend Developer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Subtle cursor glare overlay */}
                  <div
                    className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                    style={{
                      opacity: heroTilt.active ? 0.28 : 0,
                      background: `radial-gradient(circle at ${heroTilt.glareX}% ${heroTilt.glareY}%, rgba(255,255,255,0.65), transparent 60%)`
                    }}
                  />
                </div>
              </div>
            </div>

          </div>

        </section>

        <div className={`relative z-10 max-w-5xl mx-auto px-6 ${darkMode ? "section-divider-dark" : "section-divider-light"}`} />

        {/*-------------------------- Skills Section -----------------------------*/}
        <section
          id="skills"
          className="reveal-section relative z-10 max-w-7xl mx-auto px-6 md:px-16 lg:px-24 py-20"
        >

          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs tracking-[3.5px] text-[#A5A0FF] font-semibold border border-[#A5A0FF]/25 bg-[#A5A0FF]/[0.08] mb-4">
              WHAT I WORK WITH
            </span>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
              <span
                className={
                  darkMode
                    ? "bg-gradient-to-r from-white via-white to-[#A5A0FF] bg-clip-text text-transparent"
                    : "bg-gradient-to-r from-gray-900 via-indigo-900 to-indigo-600 bg-clip-text text-transparent"
                }
              >
                My Skills
              </span>
            </h2>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2.5 mb-8" role="tablist" aria-label="Skill categories">
            {[
              { id: "all", label: "All" },
              ...SKILL_GROUPS.map((g) => ({ id: g.id, label: g.title }))
            ].map((tab) => {
              const isActive = activeSkillCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveSkillCategory(tab.id);
                    setHoveredSkill(null);
                  }}
                  className={`px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200 cursor-pointer active:scale-95 ${
                    isActive
                      ? "bg-[#A5A0FF] text-[#101116] border-[#A5A0FF] shadow-md shadow-[#A5A0FF]/25 scale-[1.03]"
                      : darkMode
                        ? "bg-[#191A23] border-white/10 text-gray-300 hover:border-[#A5A0FF]/50 hover:text-white"
                        : "bg-white border-gray-200 text-gray-600 hover:border-[#A5A0FF]/60 hover:text-gray-900 shadow-sm"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Interactive Active Skill Feedback Bar */}
          {selectedSkill && (
            <div className="flex justify-center mb-8 animate-gentle-pop">
              <div
                className={`inline-flex items-center gap-3 px-4 py-2 rounded-full border backdrop-blur-md text-sm ${
                  darkMode
                    ? "bg-[#191A23]/90 border-[#A5A0FF]/40 text-white shadow-lg shadow-black/25"
                    : "bg-white border-[#A5A0FF]/50 text-gray-900 shadow-md"
                }`}
              >
                <selectedSkill.icon
                  className="text-lg shrink-0"
                  style={{ color: selectedSkill.color }}
                />
                <span className="font-semibold">{selectedSkill.name}</span>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full ${
                    darkMode ? "bg-white/10 text-gray-300" : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {selectedSkill.groupTitle}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedSkill(null)}
                  aria-label="Clear selected skill"
                  className={`p-1 rounded-full transition cursor-pointer ${
                    darkMode
                      ? "hover:bg-white/10 text-gray-400 hover:text-white"
                      : "hover:bg-gray-100 text-gray-500 hover:text-gray-900"
                  }`}
                >
                  <FaTimes size={11} />
                </button>
              </div>
            </div>
          )}

          <div
            key={activeSkillCategory}
            className={`grid grid-cols-1 gap-8 ${
              activeSkillCategory === "all" ? "md:grid-cols-2" : "max-w-3xl mx-auto"
            }`}
          >
            {visibleSkillGroups.map((group) => {
              const GroupIcon = group.icon;
              const isCyan = group.accent === "cyan";
              const spotlight = cardSpotlights[group.id];
              const spotlightColor = isCyan
                ? "rgba(34, 211, 238, 0.14)"
                : "rgba(165, 160, 255, 0.16)";
              const borderHoverClass = isCyan
                ? "border-cyan-500/30 hover:border-cyan-400/60"
                : "border-purple-500/30 hover:border-[#A5A0FF]/60";
              const lightBorderClass = "border-gray-200 hover:border-[#A5A0FF]/50 shadow-sm hover:shadow-md";
              const headingIconClass = isCyan ? "text-cyan-400" : "text-[#A5A0FF]";

              return (
                <div
                  key={group.id}
                  onMouseMove={(e) => handleCardMouseMove(e, group.id)}
                  onMouseLeave={() => handleCardMouseLeave(group.id)}
                  className={`relative overflow-hidden rounded-[28px] border p-6 md:p-8 transition-all duration-300 animate-fade-slide-up backdrop-blur-sm ${
                    group.spanFull && activeSkillCategory === "all" ? "md:col-span-2" : ""
                  } ${
                    darkMode
                      ? `glass-highlight bg-[#171822]/90 shadow-xl shadow-black/25 ${borderHoverClass}`
                      : `bg-white/95 ${lightBorderClass}`
                  }`}
                >
                  {/* Top colored accent ribbon */}
                  <div
                    className={`absolute top-0 inset-x-0 h-[2px] opacity-80 ${
                      isCyan
                        ? "bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
                        : group.id === "languages"
                          ? "bg-gradient-to-r from-transparent via-purple-400 to-transparent"
                          : "bg-gradient-to-r from-transparent via-[#A5A0FF] via-50% to-cyan-400/70"
                    }`}
                  />

                  {/* Subtle faded watermark icon */}
                  <GroupIcon
                    aria-hidden="true"
                    className={`pointer-events-none absolute -bottom-6 -right-6 text-[135px] transition-transform duration-500 ${
                      isCyan
                        ? darkMode ? "text-cyan-400/[0.045]" : "text-cyan-500/[0.06]"
                        : darkMode ? "text-[#A5A0FF]/[0.045]" : "text-indigo-500/[0.055]"
                    }`}
                  />

                  {/* Cursor-tracking spotlight overlay */}
                  <div
                    className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                    style={{
                      opacity: spotlight?.active ? 1 : 0,
                      background: spotlight
                        ? `radial-gradient(280px circle at ${spotlight.x}px ${spotlight.y}px, ${spotlightColor}, transparent 70%)`
                        : "none"
                    }}
                  />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-7">
                      <div className="flex items-center gap-3.5">
                        <div
                          className={`p-2.5 rounded-2xl border ${
                            isCyan
                              ? "bg-cyan-500/12 border-cyan-400/25 shadow-lg shadow-cyan-500/10"
                              : "bg-[#A5A0FF]/12 border-[#A5A0FF]/25 shadow-lg shadow-[#A5A0FF]/10"
                          }`}
                        >
                          <GroupIcon className={`${headingIconClass} text-xl`} />
                        </div>
                        <h3 className="text-xl font-bold tracking-tight">{group.title}</h3>
                      </div>
                      <span
                        className={`text-xs font-mono font-semibold px-3 py-1 rounded-full border ${
                          darkMode
                            ? "bg-white/[0.05] border-white/10 text-gray-300"
                            : "bg-gray-100/90 border-gray-200 text-gray-600"
                        }`}
                      >
                        {String(group.items.length).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      {group.items.map((skill) => {
                        const SkillIcon = skill.icon;
                        const isHovered =
                          hoveredSkill?.groupId === group.id &&
                          hoveredSkill?.name === skill.name;
                        const isSelected =
                          selectedSkill?.groupTitle === group.title &&
                          selectedSkill?.name === skill.name;
                        const isAnotherHoveredInGroup =
                          hoveredSkill?.groupId === group.id &&
                          hoveredSkill?.name !== skill.name;

                        return (
                          <button
                            key={skill.name}
                            type="button"
                            onMouseEnter={() =>
                              setHoveredSkill({ groupId: group.id, name: skill.name })
                            }
                            onMouseLeave={() => setHoveredSkill(null)}
                            onFocus={() =>
                              setHoveredSkill({ groupId: group.id, name: skill.name })
                            }
                            onBlur={() => setHoveredSkill(null)}
                            onClick={() => handleSkillClick(skill, group.title)}
                            aria-pressed={isSelected}
                            className={`relative overflow-hidden flex items-center gap-3 px-4 py-3 rounded-2xl border transition-all duration-200 cursor-pointer active:scale-95 focus:outline-none ${
                              isSelected
                                ? darkMode
                                  ? "bg-[#A5A0FF]/15 border-[#A5A0FF] shadow-lg shadow-[#A5A0FF]/15 -translate-y-0.5 scale-[1.03]"
                                  : "bg-indigo-50 border-[#A5A0FF] shadow-md shadow-[#A5A0FF]/20 -translate-y-0.5 scale-[1.03]"
                                : darkMode
                                  ? "bg-[#11121a]/75 border-white/10 hover:-translate-y-1 hover:shadow-lg"
                                  : "bg-gray-50/90 border-gray-200/90 hover:bg-white hover:-translate-y-1 hover:shadow-md"
                            } ${isAnotherHoveredInGroup && !isSelected ? "opacity-55 scale-[0.98]" : "opacity-100"}`}
                            style={
                              isHovered || isSelected
                                ? {
                                    borderColor: skill.color,
                                    boxShadow: `0 10px 26px -10px ${skill.color}70`
                                  }
                                : undefined
                            }
                          >
                            <span
                              className={`flex items-center justify-center w-8 h-8 rounded-xl transition-all duration-200 ${
                                darkMode ? "bg-white/[0.05]" : "bg-white shadow-xs"
                              }`}
                              style={
                                isHovered || isSelected
                                  ? { backgroundColor: `${skill.color}22` }
                                  : undefined
                              }
                            >
                              <SkillIcon
                                className={`text-lg transition-transform duration-200 ${
                                  isHovered || isSelected ? "scale-120 -rotate-6" : ""
                                }`}
                                style={{
                                  color:
                                    isHovered || isSelected
                                      ? skill.color
                                      : isCyan
                                        ? "#22d3ee"
                                        : "#a5a0ff"
                                }}
                              />
                            </span>
                            <span className="font-semibold text-sm md:text-base tracking-tight">
                              {skill.name}
                            </span>
                            {(isHovered || isSelected) && (
                              <span
                                aria-hidden="true"
                                className="absolute bottom-0 inset-x-3 h-[2px] rounded-full"
                                style={{ backgroundColor: skill.color }}
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <div className={`relative z-10 max-w-5xl mx-auto px-6 ${darkMode ? "section-divider-dark" : "section-divider-light"}`} />

        {/*-------------------------- Projects Section -----------------------------*/}
        <section
          id="projects"
          className={`reveal-section relative z-10 py-20 px-6 ${
            darkMode ? "text-white" : "text-gray-900"
          }`}
        >
          <div className="max-w-6xl mx-auto">

            <div className="text-center mb-14">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs tracking-[3.5px] text-[#A5A0FF] font-semibold border border-[#A5A0FF]/25 bg-[#A5A0FF]/[0.08] mb-4">
                MY RECENT WORK
              </span>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
                <span
                  className={
                    darkMode
                      ? "bg-gradient-to-r from-white via-white to-[#A5A0FF] bg-clip-text text-transparent"
                      : "bg-gradient-to-r from-gray-900 via-indigo-900 to-indigo-600 bg-clip-text text-transparent"
                  }
                >
                  Featured Projects
                </span>
              </h2>
              <p className={`mt-4 ${subtleText} max-w-xl mx-auto text-sm md:text-base`}>
                Some projects I've built while learning and exploring frontend development.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {PROJECTS.map((project, index) => {
                const spotlight = projectSpotlights[project.id];
                return (
                  <div
                    key={project.id}
                    onMouseMove={(e) => handleProjectMouseMove(e, project.id)}
                    onMouseLeave={() => handleProjectMouseLeave(project.id)}
                    className={`group relative flex flex-col rounded-[26px] overflow-hidden border transition-all duration-300 hover:-translate-y-2.5 ${
                      darkMode
                        ? "glass-highlight bg-[#171822]/95 border-white/10 hover:border-[#A5A0FF]/55 shadow-xl shadow-black/30 hover:shadow-2xl hover:shadow-[#A5A0FF]/15"
                        : "bg-white border-gray-200/90 hover:border-[#A5A0FF]/60 shadow-sm hover:shadow-2xl hover:shadow-indigo-200/60"
                    }`}
                  >
                    {/* Cursor-tracking spotlight glow on project card */}
                    <div
                      className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
                      style={{
                        opacity: spotlight?.active ? 1 : 0,
                        background: spotlight
                          ? `radial-gradient(240px circle at ${spotlight.x}px ${spotlight.y}px, ${project.spotlightColor}, transparent 70%)`
                          : "none"
                      }}
                    />

                    {/* Rich decorated preview header */}
                    <div
                      className={`relative h-48 bg-gradient-to-br ${project.bannerGradient} flex items-center justify-center overflow-hidden`}
                    >
                      {/* Decorative translucent geometric rings & dot overlay */}
                      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.22)_1px,transparent_1px)] [background-size:18px_18px] opacity-35" />
                      <div className="pointer-events-none absolute -top-10 -right-10 w-36 h-36 rounded-full border border-white/25 transition-transform duration-500 group-hover:scale-125" />
                      <div className="pointer-events-none absolute -bottom-12 -left-10 w-40 h-40 rounded-full bg-white/10 blur-xl" />

                      {/* Index badge */}
                      <span className="absolute top-3.5 left-3.5 text-[11px] font-mono font-bold tracking-wider px-2.5 py-1 rounded-full bg-black/25 text-white/95 backdrop-blur-md border border-white/20">
                        0{index + 1}
                      </span>

                      {/* Floating frosted-glass symbol medallion */}
                      <div className="relative z-10 flex items-center justify-center w-22 h-22 rounded-3xl bg-white/18 backdrop-blur-md border border-white/30 shadow-2xl shadow-black/20 transition-all duration-300 group-hover:scale-110 group-hover:bg-white/25">
                        <span className={project.bannerClass}>
                          {project.bannerSymbol}
                        </span>
                      </div>
                    </div>

                    <div className="relative z-20 p-6 flex flex-col flex-1">
                      <h3 className="text-xl font-bold mb-2.5 tracking-tight group-hover:text-[#A5A0FF] transition-colors duration-200">
                        {project.title}
                      </h3>
                      <p className={`text-sm ${subtleText} leading-6 mb-5`}>
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className="text-xs font-medium px-3 py-1 rounded-full bg-[#A5A0FF]/12 text-[#A5A0FF] border border-[#A5A0FF]/20 transition-colors duration-200 group-hover:bg-[#A5A0FF]/20 group-hover:border-[#A5A0FF]/35"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <a
                        href={project.url}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-shine mt-auto group/btn flex items-center justify-center gap-2 bg-gradient-to-r from-[#A5A0FF] to-indigo-400 text-[#101116] font-semibold py-2.5 rounded-xl hover:from-[#958fff] hover:to-indigo-300 shadow-lg shadow-[#A5A0FF]/20 hover:shadow-[#A5A0FF]/35 transition-all duration-200"
                      >
                        <span>Live Demo</span>
                        <span className="transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5">
                          ↗
                        </span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <div className={`relative z-10 max-w-5xl mx-auto px-6 ${darkMode ? "section-divider-dark" : "section-divider-light"}`} />

        {/*-------------------------- Education Section -----------------------------*/}
        <section
          id="education"
          className={`reveal-section relative z-10 py-24 px-6 ${
            darkMode ? "text-white" : "text-gray-900"
          }`}
        >
          <div className="max-w-5xl mx-auto">

            <div className="text-center mb-12">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs tracking-[3.5px] text-[#A5A0FF] font-semibold border border-[#A5A0FF]/25 bg-[#A5A0FF]/[0.08] mb-4">
                MY QUALIFICATIONS
              </span>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
                <span
                  className={
                    darkMode
                      ? "bg-gradient-to-r from-white via-white to-[#A5A0FF] bg-clip-text text-transparent"
                      : "bg-gradient-to-r from-gray-900 via-indigo-900 to-indigo-600 bg-clip-text text-transparent"
                  }
                >
                  Education
                </span>
              </h2>
            </div>

            {/* Ambient-glow wrapper */}
            <div className="relative max-w-4xl mx-auto">
              <div
                className={`pointer-events-none absolute -inset-2 rounded-[36px] blur-2xl opacity-55 ${
                  darkMode
                    ? "bg-gradient-to-br from-[#A5A0FF]/22 via-transparent to-cyan-400/18"
                    : "bg-gradient-to-br from-[#A5A0FF]/28 via-transparent to-cyan-400/18"
                }`}
              />

              {/* Timeline Container Card */}
              <div
                className={`relative rounded-[32px] p-6 sm:p-9 md:p-11 border backdrop-blur-xl shadow-2xl overflow-hidden ${
                  darkMode
                    ? "glass-highlight bg-[#171822]/92 border-white/10 shadow-black/40"
                    : "bg-white/95 border-gray-200/80 shadow-indigo-100/80"
                }`}
              >
                {/* Top subtle gradient accent line */}
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#A5A0FF] to-cyan-400/70 opacity-85" />
                {/* Inner soft corner ambient glow */}
                <div className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#A5A0FF]/[0.09] blur-3xl" />

                <div className="relative">
                  {/* Vertical Timeline Spine */}
                  <div
                    className="absolute left-[19px] sm:left-[23px] top-6 bottom-6 w-[2px] bg-gradient-to-b from-[#A5A0FF] via-[#A5A0FF]/45 to-cyan-400/35"
                  />

                  <div className="space-y-6">
                    {EDUCATION_ITEMS.map((item) => {
                      const ItemIcon = item.icon;
                      const isActive = activeEducationId === item.id;
                      const scoreText = item.meta.includes("CGPA")
                        ? "7.74 / 10"
                        : item.meta.split("Marks: ")[1];
                      return (
                        <div
                          key={item.id}
                          role="button"
                          tabIndex={0}
                          onClick={() => setActiveEducationId(item.id)}
                          onMouseEnter={() => setActiveEducationId(item.id)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setActiveEducationId(item.id);
                            }
                          }}
                          aria-pressed={isActive}
                          className="group relative flex gap-4 sm:gap-6 items-start cursor-pointer focus:outline-none"
                        >
                          {/* Timeline Node */}
                          <div className="relative z-10 mt-5 shrink-0">
                            {isActive && (
                              <span
                                aria-hidden="true"
                                className="absolute -inset-1.5 rounded-2xl bg-[#A5A0FF]/25 blur-sm animate-pulse"
                              />
                            )}
                            <div
                              className={`relative flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-2xl border transition-all duration-300 ${
                                isActive
                                  ? "bg-gradient-to-br from-[#A5A0FF] via-indigo-400 to-cyan-400 text-[#101116] border-white/40 shadow-lg shadow-[#A5A0FF]/40 scale-110"
                                  : darkMode
                                    ? "bg-[#1f2130] text-[#A5A0FF] border-[#A5A0FF]/30"
                                    : "bg-indigo-50 text-indigo-600 border-indigo-200"
                              }`}
                            >
                              <ItemIcon className="text-lg sm:text-xl" />
                            </div>
                          </div>

                          {/* Milestone Card */}
                          <div
                            className={`relative flex-1 overflow-hidden rounded-2xl p-5 sm:p-6 border transition-all duration-300 ${
                              isActive
                                ? darkMode
                                  ? "bg-gradient-to-br from-[#A5A0FF]/[0.14] via-[#1f2030]/95 to-[#181924] border-[#A5A0FF]/60 shadow-xl shadow-[#A5A0FF]/12 -translate-y-0.5"
                                  : "bg-gradient-to-br from-indigo-50/95 via-white to-cyan-50/40 border-indigo-400/75 shadow-lg shadow-indigo-100/80 -translate-y-0.5"
                                : darkMode
                                  ? "bg-white/[0.03] border-white/[0.08] opacity-80"
                                  : "bg-gray-50/80 border-gray-200/80 opacity-90 shadow-sm"
                            }`}
                          >
                            {/* Active left accent bar */}
                            <div
                              className={`absolute left-0 top-4 bottom-4 w-[3px] rounded-r-full transition-all duration-300 ${
                                isActive
                                  ? "bg-gradient-to-b from-[#A5A0FF] to-cyan-400 opacity-100"
                                  : "opacity-0"
                              }`}
                            />

                            <div className="flex flex-wrap items-start justify-between gap-3">
                              <div className="space-y-1">
                                <h3 className="text-lg md:text-xl font-bold tracking-tight leading-snug">
                                  {item.title}
                                </h3>
                                {item.institution && (
                                  <p className="text-sm md:text-base text-[#A5A0FF] font-medium">
                                    {item.institution}
                                  </p>
                                )}
                              </div>

                              <span
                                className={`text-xs font-semibold px-3.5 py-1 rounded-full shrink-0 border transition-colors duration-200 ${
                                  isActive
                                    ? "bg-[#A5A0FF]/20 text-[#A5A0FF] border-[#A5A0FF]/45 shadow-sm shadow-[#A5A0FF]/15"
                                    : darkMode
                                      ? "bg-white/[0.06] text-gray-300 border-white/10"
                                      : "bg-white text-gray-700 border-gray-200"
                                }`}
                              >
                                {item.badge}
                              </span>
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-2 mt-3.5">
                              <p className={`text-sm ${subtleText}`}>
                                {item.meta}
                              </p>
                              <span
                                className={`text-xs font-mono font-semibold px-2.5 py-0.5 rounded-md ${
                                  isActive
                                    ? darkMode
                                      ? "bg-cyan-400/12 text-cyan-300 border border-cyan-400/25"
                                      : "bg-indigo-100/80 text-indigo-700 border border-indigo-200"
                                    : darkMode
                                      ? "bg-white/[0.05] text-gray-400"
                                      : "bg-gray-100 text-gray-600"
                                }`}
                              >
                                {scoreText}
                              </span>
                            </div>

                            {/* Visual progress indicator strictly reflecting existing CGPA/Marks */}
                            <div className="mt-4">
                              <div
                                className={`h-2 w-full rounded-full overflow-hidden ${
                                  darkMode ? "bg-white/[0.08]" : "bg-gray-200/90"
                                }`}
                              >
                                <div
                                  className={`h-full rounded-full bg-gradient-to-r from-[#A5A0FF] via-cyan-300 to-[#A5A0FF] transition-all duration-1000 ease-out ${
                                    isActive ? "progress-shimmer shadow-[0_0_12px_rgba(165,160,255,0.55)]" : ""
                                  }`}
                                  style={{ width: educationVisible ? `${item.progress}%` : "0%" }}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        <div className={`relative z-10 max-w-5xl mx-auto px-6 ${darkMode ? "section-divider-dark" : "section-divider-light"}`} />

        {/*-------------------------- Contact Section -----------------------------*/}
        <section
          id="contact"
          className={`reveal-section relative z-10 py-20 px-6 ${
            darkMode ? "text-white" : "text-gray-900"
          }`}
        >
          <div className="max-w-5xl mx-auto">

            {/* Section Heading */}
            <div className="text-center mb-12">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs tracking-[3.5px] text-[#A5A0FF] font-semibold border border-[#A5A0FF]/25 bg-[#A5A0FF]/[0.08] mb-4">
                GET IN TOUCH
              </span>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
                <span
                  className={
                    darkMode
                      ? "bg-gradient-to-r from-white via-white to-[#A5A0FF] bg-clip-text text-transparent"
                      : "bg-gradient-to-r from-gray-900 via-indigo-900 to-indigo-600 bg-clip-text text-transparent"
                  }
                >
                  Contact Me
                </span>
              </h2>
            </div>

            {/* Ambient-glow wrapper */}
            <div className="relative max-w-4xl mx-auto">
              <div
                className={`pointer-events-none absolute -inset-2 rounded-[36px] blur-2xl opacity-55 ${
                  darkMode
                    ? "bg-gradient-to-tr from-[#A5A0FF]/22 via-transparent to-cyan-400/18"
                    : "bg-gradient-to-tr from-[#A5A0FF]/28 via-transparent to-cyan-400/18"
                }`}
              />

              {/* Split Contact Card */}
              <div
                className={`relative rounded-[32px] border backdrop-blur-xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-5 ${
                  darkMode
                    ? "glass-highlight bg-[#171822]/95 border-white/10 shadow-black/40"
                    : "bg-white/95 border-gray-200/80 shadow-indigo-100/80"
                }`}
              >
                {/* Top subtle gradient line */}
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#A5A0FF] to-cyan-400/70 opacity-85 z-10" />

                {/* Left Info Panel */}
                <div
                  className={`relative md:col-span-2 p-7 md:p-9 flex flex-col justify-between overflow-hidden border-b md:border-b-0 md:border-r ${
                    darkMode
                      ? "bg-gradient-to-br from-[#A5A0FF]/[0.14] via-[#1b1c28] to-[#151620] border-white/10"
                      : "bg-gradient-to-br from-indigo-100/80 via-indigo-50/50 to-white border-gray-200/80"
                  }`}
                >
                  {/* Decorative radial glow inside panel */}
                  <div className="pointer-events-none absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-cyan-400/[0.12] blur-2xl" />
                  <div className="pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full bg-[#A5A0FF]/[0.18] blur-2xl" />

                  <div className="relative z-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wider mb-5 border border-emerald-500/25 bg-emerald-500/10 text-emerald-400">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      LET'S TALK
                    </div>

                    <h3 className="text-2xl md:text-[26px] font-bold mb-3 leading-snug tracking-tight">
                      Have something in mind?
                    </h3>

                    <p className={`text-sm ${subtleText} leading-relaxed`}>
                      Have a project, an opportunity, or just want to say hello?
                      I'm always available to connect and discuss new ideas.
                      Feel free to drop me a message!
                    </p>
                  </div>

                  <div className="relative z-10 mt-8 space-y-4">
                    {/* Direct Email Box with Copy Action */}
                    <div
                      className={`p-3.5 rounded-2xl border flex items-center justify-between gap-2 backdrop-blur-md transition-all duration-200 ${
                        darkMode
                          ? "bg-[#101118]/75 border-white/10 hover:border-[#A5A0FF]/50 shadow-lg shadow-black/20"
                          : "bg-white/90 border-gray-200 hover:border-indigo-300 shadow-sm"
                      }`}
                    >
                      <a
                        href={`mailto:${CONTACT_EMAIL}`}
                        className="flex items-center gap-3 min-w-0 group"
                      >
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#A5A0FF]/25 to-cyan-400/15 border border-[#A5A0FF]/30 text-[#A5A0FF] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                          <FaEnvelope className="text-sm" />
                        </div>
                        <span className="text-xs sm:text-sm font-medium truncate group-hover:text-[#A5A0FF] transition">
                          {CONTACT_EMAIL}
                        </span>
                      </a>

                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        title={emailCopied ? "Copied!" : "Copy email address"}
                        aria-label="Copy email address"
                        className={`p-2 rounded-xl shrink-0 transition active:scale-90 cursor-pointer ${
                          emailCopied
                            ? "bg-emerald-500/15 text-emerald-400"
                            : darkMode
                              ? "text-gray-400 hover:text-white hover:bg-white/10"
                              : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
                        }`}
                      >
                        {emailCopied ? <FaCheck size={13} /> : <FaCopy size={13} />}
                      </button>
                    </div>

                    {emailCopied && (
                      <p className="text-xs text-emerald-400 font-medium animate-gentle-pop pl-1">
                        Email copied to clipboard!
                      </p>
                    )}

                    {/* Social Links */}
                    <div className="flex items-center gap-2.5 pt-1">
                      <a
                        href="https://github.com/ImtiyazMondal"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                        title="GitHub"
                        className={`flex items-center justify-center w-10 h-10 rounded-xl border backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:rotate-3 ${
                          darkMode
                            ? "bg-white/[0.05] border-white/10 text-gray-300 hover:border-[#A5A0FF] hover:text-[#A5A0FF] hover:bg-[#A5A0FF]/10"
                            : "bg-white border-gray-200 text-gray-700 hover:border-indigo-400 hover:text-indigo-600 shadow-sm"
                        }`}
                      >
                        <FaGithub size={19} />
                      </a>

                      <a
                        href="https://www.linkedin.com/in/imtiyaz07"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        title="LinkedIn"
                        className={`flex items-center justify-center w-10 h-10 rounded-xl border backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:-rotate-3 ${
                          darkMode
                            ? "bg-white/[0.05] border-white/10 text-gray-300 hover:border-[#A5A0FF] hover:text-[#A5A0FF] hover:bg-[#A5A0FF]/10"
                            : "bg-white border-gray-200 text-gray-700 hover:border-indigo-400 hover:text-indigo-600 shadow-sm"
                        }`}
                      >
                        <FaLinkedin size={19} />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Right Form Panel */}
                <div className="md:col-span-3 p-7 md:p-9">
                  {formStatus === "success" ? (
                    <div className="h-full min-h-[290px] flex flex-col items-center justify-center text-center animate-gentle-pop py-6">
                      <div className="w-16 h-16 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mb-5 shadow-lg shadow-emerald-500/10">
                        <FaCheckCircle size={30} />
                      </div>
                      <h4 className="text-2xl font-bold mb-2">
                        Message Sent!
                      </h4>
                      <p className={`text-sm ${subtleText} max-w-sm leading-relaxed mb-6`}>
                        Thanks, <span className="font-semibold text-[#A5A0FF]">{formData.name.trim()}</span>! {statusMessage}
                      </p>
                      <button
                        type="button"
                        onClick={resetContactForm}
                        className="btn-shine px-6 py-2.5 rounded-xl bg-[#A5A0FF] text-[#101116] font-semibold hover:bg-[#918aff] transition cursor-pointer shadow-md shadow-[#A5A0FF]/20"
                      >
                        Send Another Message
                      </button>
                    </div>
                  ) : (
                    <form
                      onSubmit={handleContactSubmit}
                      noValidate
                      className="w-full space-y-4 text-left"
                    >
                      {/* Name */}
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-sm font-semibold mb-1.5"
                        >
                          Your name
                        </label>
                        <div className="relative">
                          <FaUser
                            className={`absolute left-3.5 top-1/2 -translate-y-1/2 text-xs pointer-events-none transition-all duration-200 ${
                              focusedField === "name"
                                ? "text-[#A5A0FF] scale-110"
                                : darkMode
                                  ? "text-gray-500"
                                  : "text-gray-400"
                            }`}
                          />
                          <input
                            id="contact-name"
                            type="text"
                            name="name"
                            autoComplete="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            onFocus={() => setFocusedField("name")}
                            onBlur={() => setFocusedField(null)}
                            placeholder="How should I call you?"
                            className={`w-full pl-9 pr-4 py-2.5 rounded-xl border outline-none transition-all duration-200 focus:ring-2 focus:ring-[#A5A0FF]/30 ${
                              formErrors.name
                                ? "border-rose-500 focus:border-rose-500"
                                : darkMode
                                  ? "bg-[#111218] border-white/10 text-white placeholder-gray-500 focus:border-[#A5A0FF]"
                                  : "bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-400 focus:border-[#A5A0FF] focus:bg-white"
                            }`}
                          />
                        </div>
                        {formErrors.name && (
                          <p className="text-xs text-rose-400 mt-1.5 animate-gentle-pop">{formErrors.name}</p>
                        )}
                      </div>

                      {/* Email */}
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-semibold mb-1.5"
                        >
                          Email address
                        </label>
                        <div className="relative">
                          <FaEnvelope
                            className={`absolute left-3.5 top-1/2 -translate-y-1/2 text-xs pointer-events-none transition-all duration-200 ${
                              focusedField === "email"
                                ? "text-[#A5A0FF] scale-110"
                                : darkMode
                                  ? "text-gray-500"
                                  : "text-gray-400"
                            }`}
                          />
                          <input
                            id="contact-email"
                            type="email"
                            name="email"
                            autoComplete="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            onFocus={() => setFocusedField("email")}
                            onBlur={() => setFocusedField(null)}
                            placeholder="you@example.com"
                            className={`w-full pl-9 pr-4 py-2.5 rounded-xl border outline-none transition-all duration-200 focus:ring-2 focus:ring-[#A5A0FF]/30 ${
                              formErrors.email
                                ? "border-rose-500 focus:border-rose-500"
                                : darkMode
                                  ? "bg-[#111218] border-white/10 text-white placeholder-gray-500 focus:border-[#A5A0FF]"
                                  : "bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-400 focus:border-[#A5A0FF] focus:bg-white"
                            }`}
                          />
                        </div>
                        {formErrors.email && (
                          <p className="text-xs text-rose-400 mt-1.5 animate-gentle-pop">{formErrors.email}</p>
                        )}
                      </div>

                      {/* Message */}
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label
                            htmlFor="contact-message"
                            className="block text-sm font-semibold"
                          >
                            What's on your mind?
                          </label>
                          {formData.message.length > 0 && (
                            <span className={`text-[11px] font-mono ${subtleText}`}>
                              {formData.message.length}
                            </span>
                          )}
                        </div>
                        <div className="relative">
                          <FaCommentDots
                            className={`absolute left-3.5 top-3.5 text-xs pointer-events-none transition-all duration-200 ${
                              focusedField === "message"
                                ? "text-[#A5A0FF] scale-110"
                                : darkMode
                                  ? "text-gray-500"
                                  : "text-gray-400"
                            }`}
                          />
                          <textarea
                            id="contact-message"
                            name="message"
                            rows="4"
                            value={formData.message}
                            onChange={handleInputChange}
                            onFocus={() => setFocusedField("message")}
                            onBlur={() => setFocusedField(null)}
                            placeholder="Tell me a little about your idea..."
                            className={`w-full pl-9 pr-4 py-2.5 rounded-xl border outline-none resize-none transition-all duration-200 focus:ring-2 focus:ring-[#A5A0FF]/30 ${
                              formErrors.message
                                ? "border-rose-500 focus:border-rose-500"
                                : darkMode
                                  ? "bg-[#111218] border-white/10 text-white placeholder-gray-500 focus:border-[#A5A0FF]"
                                  : "bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-400 focus:border-[#A5A0FF] focus:bg-white"
                            }`}
                          />
                        </div>
                        {formErrors.message && (
                          <p className="text-xs text-rose-400 mt-1.5 animate-gentle-pop">{formErrors.message}</p>
                        )}
                      </div>

                      {/* Error Alert with mailto fallback */}
                      {formStatus === "error" && (
                        <div
                          role="alert"
                          className={`rounded-xl border p-3.5 text-xs space-y-2 animate-gentle-pop ${
                            darkMode
                              ? "bg-rose-500/10 border-rose-500/30 text-rose-300"
                              : "bg-rose-50 border-rose-200 text-rose-700"
                          }`}
                        >
                          <div className="flex items-start gap-2">
                            <FaExclamationCircle className="mt-0.5 shrink-0 text-sm" />
                            <p className="leading-relaxed">{statusMessage}</p>
                          </div>
                          <a
                            href={buildMailtoHref()}
                            className="inline-flex items-center gap-1.5 font-semibold underline underline-offset-2 hover:opacity-80"
                          >
                            <FaEnvelope size={11} />
                            Open pre-filled message in your email app
                          </a>
                        </div>
                      )}

                      {/* Send Button */}
                      <button
                        type="submit"
                        disabled={formStatus === "sending"}
                        className="btn-shine w-full py-3 rounded-xl bg-gradient-to-r from-[#A5A0FF] to-indigo-400 text-[#101116] font-semibold hover:from-[#958fff] hover:to-indigo-300 shadow-lg shadow-[#A5A0FF]/25 hover:shadow-[#A5A0FF]/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0 flex items-center justify-center gap-2 cursor-pointer"
                      >
                        {formStatus === "sending" ? (
                          <>
                            <FaSpinner className="animate-spin" />
                            <span>Sending...</span>
                          </>
                        ) : (
                          <>
                            <span>Send Message</span>
                            <FaPaperPlane className="text-sm" />
                          </>
                        )}
                      </button>

                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer
        className={`relative z-10 overflow-hidden px-6 pt-14 pb-10 backdrop-blur-xl ${
          darkMode
            ? "bg-[#030407]/75 text-gray-400"
            : "bg-[#e9ebf3]/75 text-gray-700"
        }`}
      >
        {/* Top gradient hairline border */}
        <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#A5A0FF]/70 to-transparent" />
        {/* Soft rising ambient glow */}
        <div
          className={`pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 w-[36rem] h-48 rounded-full blur-3xl ${
            darkMode ? "bg-[#A5A0FF]/[0.10]" : "bg-[#A5A0FF]/[0.14]"
          }`}
        />

        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="flex flex-col items-center text-center">
            {/* Brand monogram + clickable name */}
            <button
              type="button"
              onClick={scrollToTop}
              className="group inline-flex items-center gap-3 mb-3 cursor-pointer focus:outline-none"
            >
              <span
                className={`text-xl font-bold px-3 py-1 rounded-xl border transition-all duration-300 group-hover:scale-105 group-hover:-rotate-3 ${
                  darkMode
                    ? "bg-[#A5A0FF]/15 border-[#A5A0FF]/35 text-teal-400 shadow-lg shadow-[#A5A0FF]/10"
                    : "bg-[#A5A0FF]/15 border-[#A5A0FF]/35 text-teal-600"
                }`}
              >
                Im
              </span>
              <span className="text-2xl font-bold tracking-tight bg-gradient-to-r from-[#A5A0FF] to-cyan-400 bg-clip-text text-transparent group-hover:opacity-85 transition">
                Imtiyaz Mondal
              </span>
            </button>

            <p className={`text-sm max-w-md mb-7 ${subtleText}`}>
              Frontend Developer | Building ideas into reality.
            </p>

            {/* Quick Section Links */}
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {[
                { name: "Home", href: "#home" },
                { name: "Skills", href: "#skills" },
                { name: "Projects", href: "#projects" },
                { name: "Education", href: "#education" },
                { name: "Contact", href: "#contact" }
              ].map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-xs font-medium px-3.5 py-1.5 rounded-full border transition-all duration-200 ${
                    darkMode
                      ? "bg-white/[0.03] border-white/[0.08] text-gray-300 hover:border-[#A5A0FF]/50 hover:text-white hover:bg-[#A5A0FF]/10"
                      : "bg-gray-50 border-gray-200 text-gray-600 hover:border-indigo-300 hover:text-indigo-700 hover:bg-indigo-50/70"
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Social Account Cards */}
            <div className="flex justify-center flex-wrap gap-3 mb-9">
              <a
                href="https://github.com/ImtiyazMondal"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
                className={`group flex items-center gap-2.5 px-4 py-2.5 rounded-2xl border backdrop-blur-md text-xs font-semibold transition-all duration-200 hover:-translate-y-1 ${
                  darkMode
                    ? "bg-white/[0.03] border-white/10 text-gray-300 hover:border-[#A5A0FF]/60 hover:text-[#A5A0FF] hover:bg-[#A5A0FF]/10 hover:shadow-lg hover:shadow-[#A5A0FF]/15"
                    : "bg-gray-50/90 border-gray-200 text-gray-700 hover:border-indigo-400 hover:text-indigo-600 hover:bg-white shadow-sm hover:shadow-md"
                }`}
              >
                <FaGithub size={17} className="transition-transform duration-200 group-hover:scale-115 group-hover:-rotate-6" />
                <span>GitHub</span>
              </a>

              <a
                href="https://www.linkedin.com/in/imtiyaz07"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
                className={`group flex items-center gap-2.5 px-4 py-2.5 rounded-2xl border backdrop-blur-md text-xs font-semibold transition-all duration-200 hover:-translate-y-1 ${
                  darkMode
                    ? "bg-white/[0.03] border-white/10 text-gray-300 hover:border-sky-400/60 hover:text-sky-400 hover:bg-sky-400/10 hover:shadow-lg hover:shadow-sky-400/15"
                    : "bg-gray-50/90 border-gray-200 text-gray-700 hover:border-sky-500 hover:text-sky-600 hover:bg-white shadow-sm hover:shadow-md"
                }`}
              >
                <FaLinkedin size={17} className="transition-transform duration-200 group-hover:scale-115 group-hover:rotate-6" />
                <span>LinkedIn</span>
              </a>

              <a
                href="https://www.instagram.com/imtiyaz_ms_07/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram - imtiyaz_ms_07"
                title="Instagram: @imtiyaz_ms_07"
                className={`group flex items-center gap-2.5 px-4 py-2.5 rounded-2xl border backdrop-blur-md text-xs font-semibold transition-all duration-200 hover:-translate-y-1 ${
                  darkMode
                    ? "bg-white/[0.03] border-white/10 text-gray-300 hover:border-pink-500/60 hover:text-pink-400 hover:bg-pink-500/10 hover:shadow-lg hover:shadow-pink-500/15"
                    : "bg-gray-50/90 border-gray-200 text-gray-700 hover:border-pink-500 hover:text-pink-600 hover:bg-white shadow-sm hover:shadow-md"
                }`}
              >
                <FaInstagram size={17} className="transition-transform duration-200 group-hover:scale-115 group-hover:-rotate-6" />
                <span>Instagram</span>
              </a>

              <a
                href="https://www.facebook.com/search/people/?q=Imtiyaz%20Mondal"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook - Imtiyaz Mondal"
                title="Facebook: Imtiyaz Mondal"
                className={`group flex items-center gap-2.5 px-4 py-2.5 rounded-2xl border backdrop-blur-md text-xs font-semibold transition-all duration-200 hover:-translate-y-1 ${
                  darkMode
                    ? "bg-white/[0.03] border-white/10 text-gray-300 hover:border-blue-500/60 hover:text-blue-400 hover:bg-blue-500/10 hover:shadow-lg hover:shadow-blue-500/15"
                    : "bg-gray-50/90 border-gray-200 text-gray-700 hover:border-blue-500 hover:text-blue-600 hover:bg-white shadow-sm hover:shadow-md"
                }`}
              >
                <FaFacebook size={17} className="transition-transform duration-200 group-hover:scale-115 group-hover:rotate-6" />
                <span>Facebook</span>
              </a>
            </div>
          </div>

          <div
            className={`border-t pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs ${
              darkMode ? "border-white/10 text-gray-500" : "border-gray-200 text-gray-500"
            }`}
          >
            <p>© {CURRENT_YEAR} Imtiyaz Mondal. All rights reserved.</p>
            <p>Designed & Built with React and Tailwind CSS.</p>
          </div>
        </div>
      </footer>

      {/* Sticky Back to Top Button with Circular Scroll Progress Ring */}
      <button
        type="button"
        onClick={scrollToTop}
        onMouseMove={(e) => handleMagneticMove(e, "back-to-top", 0.25)}
        onMouseLeave={() => handleMagneticLeave("back-to-top")}
        style={getMagneticStyle("back-to-top")}
        aria-label="Back to top"
        title="Back to top"
        className={`group fixed bottom-6 right-6 z-50 w-13 h-13 rounded-full flex items-center justify-center backdrop-blur-xl border shadow-xl transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A5A0FF] ${
          showBackToTop
            ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
            : "opacity-0 translate-y-4 scale-90 pointer-events-none"
        } ${
          darkMode
            ? "bg-[#181922]/90 border-white/10 text-[#A5A0FF] shadow-black/40 hover:bg-[#A5A0FF] hover:text-[#101116] hover:border-[#A5A0FF] hover:shadow-[#A5A0FF]/35 hover:-translate-y-1 active:translate-y-0"
            : "bg-white/95 border-gray-200 text-indigo-600 shadow-indigo-200/70 hover:bg-[#A5A0FF] hover:text-[#101116] hover:border-[#A5A0FF] hover:shadow-[#A5A0FF]/35 hover:-translate-y-1 active:translate-y-0"
        }`}
      >
        {/* Scroll Progress Ring */}
        <svg
          className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
          viewBox="0 0 52 52"
          aria-hidden="true"
        >
          <circle
            cx="26"
            cy="26"
            r={ringRadius}
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.18"
            strokeWidth="2.5"
          />
          <circle
            cx="26"
            cy="26"
            r={ringRadius}
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray={ringCircumference}
            strokeDashoffset={ringOffset}
            className="transition-[stroke-dashoffset] duration-150 ease-out"
          />
        </svg>

        <FaArrowUp className="relative z-10 text-base transition-transform duration-200 group-hover:-translate-y-0.5" />
      </button>

      {/* Whole-Page Custom Smooth Cursor & Click Ripples (desktop fine-pointer only) */}
      {cursorEnabled && (
        <div className="pointer-events-none fixed inset-0 z-[100] overflow-hidden" aria-hidden="true">
          {/* Click ripple waves */}
          {cursorRipples.map((ripple) => (
            <span
              key={ripple.id}
              className={`cursor-ripple fixed rounded-full border ${
                darkMode
                  ? "w-7 h-7 border-[#A5A0FF]/70 bg-[#A5A0FF]/10"
                  : "w-7 h-7 border-indigo-500/60 bg-indigo-400/10"
              }`}
              style={{ left: ripple.x, top: ripple.y }}
            />
          ))}

          {/* Smooth trailing outer ring */}
          <div
            ref={cursorRingRef}
            className={`fixed top-0 left-0 rounded-full border transition-[width,height,background-color,border-color,opacity] duration-200 ease-out ${
              cursorHovering
                ? darkMode
                  ? "w-12 h-12 border-[#A5A0FF] bg-[#A5A0FF]/12 backdrop-blur-[1px]"
                  : "w-12 h-12 border-indigo-500 bg-indigo-500/10 backdrop-blur-[1px]"
                : cursorPressed
                  ? darkMode
                    ? "w-7 h-7 border-cyan-400 bg-cyan-400/15"
                    : "w-7 h-7 border-indigo-600 bg-indigo-500/15"
                  : darkMode
                    ? "w-9 h-9 border-[#A5A0FF]/65 bg-transparent"
                    : "w-9 h-9 border-indigo-500/60 bg-transparent"
            }`}
            style={{
              opacity: cursorVisible && !cursorOnText ? 1 : 0,
              boxShadow: cursorHovering
                ? darkMode
                  ? "0 0 22px rgba(165, 160, 255, 0.32)"
                  : "0 0 18px rgba(99, 102, 241, 0.24)"
                : "none"
            }}
          />

          {/* Crisp precision inner dot */}
          <div
            ref={cursorDotRef}
            className={`fixed top-0 left-0 rounded-full transition-[width,height,opacity,background-color] duration-150 ${
              cursorHovering
                ? "w-1.5 h-1.5 bg-cyan-400"
                : cursorPressed
                  ? "w-3 h-3 bg-cyan-400"
                  : darkMode
                    ? "w-2 h-2 bg-[#A5A0FF]"
                    : "w-2 h-2 bg-indigo-600"
            }`}
            style={{
              opacity: cursorVisible && !cursorOnText ? 1 : 0,
              boxShadow: darkMode
                ? "0 0 10px rgba(165, 160, 255, 0.85)"
                : "0 0 8px rgba(99, 102, 241, 0.55)"
            }}
          />
        </div>
      )}

      {/* Quick Command Palette (Ctrl+K / Cmd+K) */}
      {paletteOpen && (
        <CommandPalette
          isOpen
          onClose={() => setPaletteOpen(false)}
          darkMode={darkMode}
          particlesEnabled={particlesEnabled}
          onNavigate={navigateToSection}
          onToggleTheme={toggleTheme}
          onCopyEmail={handleCopyEmail}
          onDownloadResume={triggerResumeDownload}
          onToggleParticles={toggleParticles}
          onTriggerBurst={triggerBurst}
        />
      )}

      {/* Interactive Event Toast Notification */}
      {toast && (
        <div
          key={toast.id}
          role="status"
          aria-live="polite"
          className={`fixed bottom-6 left-6 z-[80] inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl border backdrop-blur-xl shadow-2xl text-sm font-medium animate-toast-in ${
            darkMode
              ? "bg-[#07080d]/95 border-white/15 text-slate-100 shadow-black/70"
              : "bg-white/95 border-slate-300 text-slate-900 shadow-slate-300/60"
          }`}
        >
          <span
            className={`w-2 h-2 rounded-full shrink-0 ${
              toast.tone === "success" ? "bg-emerald-400" : "bg-[#A5A0FF]"
            }`}
          />
          <span>{toast.message}</span>
        </div>
      )}

    </div>
  );
}

export default App;
