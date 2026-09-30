import React, { useState, useEffect, useRef } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate,
} from "react-router-dom";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaCode,
  FaDatabase,
  FaTools,
  FaRocket,
  FaDownload,
  FaBars,
  FaTimes,
  FaHome,
  FaUser,
  FaCog,
  FaProjectDiagram,
  FaBriefcase,
  FaGraduationCap,
  FaAddressBook,
  FaPaperPlane,
} from "react-icons/fa";

// Local images
import ProfilePhoto from "./assets/profile-photo.png";
import TurfArenaImage from "./assets/turf-arena.jpg";
import MechOnGoImage from "./assets/mechongo.jpg";
import FoodSystemImage from "./assets/food-system.jpg";
import PortfolioImage from "./assets/portfolio.png";
import ResumePDF from "./assets/Modern_Resume_With_Internship.pdf";

/* =========================================================
   CONTACT PAGE
========================================================= */

function Contact() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white flex items-center justify-center px-6">
      <div className="max-w-2xl w-full bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-10 text-center shadow-2xl">
        <FaAddressBook className="text-yellow-400 text-5xl mx-auto mb-6" />

        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-red-400 to-yellow-400 bg-clip-text text-transparent">
          Get In Touch
        </h1>

        <p className="text-gray-300 mb-8">
          Feel free to contact me for opportunities, collaborations, or
          interesting projects.
        </p>

        <div className="space-y-4 mb-8">
          <a
            href="mailto:sakthivelmurugesan3931@gmail.com"
            className="flex items-center justify-center gap-3 bg-gradient-to-r from-red-500 to-yellow-500 px-6 py-3 rounded-lg hover:scale-105 transition"
          >
            <FaEnvelope />
            Email Me
          </a>

          <a
            href="https://linkedin.com/in/sakthivel-murugesan-3b823a378"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 bg-white/10 border border-white/10 px-6 py-3 rounded-lg hover:bg-white/20 transition"
          >
            <FaLinkedin />
            LinkedIn
          </a>

          <a
            href="https://github.com/yourgithub"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 bg-white/10 border border-white/10 px-6 py-3 rounded-lg hover:bg-white/20 transition"
          >
            <FaGithub />
            GitHub
          </a>
        </div>

        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-gradient-to-r from-red-500 to-yellow-500 px-6 py-3 rounded-full font-semibold hover:scale-105 transition"
        >
          <FaHome />
          Back to Portfolio
        </Link>
      </div>
    </div>
  );
}

/* =========================================================
   PORTFOLIO
========================================================= */

function Portfolio() {
  const [isVisible, setIsVisible] = useState(false);
  const [imageError, setImageError] = useState({});
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [arcReactorPower, setArcReactorPower] = useState(0);
  const [showHUD, setShowHUD] = useState(false);
  const [showCircularNav, setShowCircularNav] = useState(false);

  const canvasRef = useRef(null);
  const navigate = useNavigate();

  /* =========================================================
     IMAGES
  ========================================================= */

  const images = {
    profile: ProfilePhoto,
    turfArena: TurfArenaImage,
    mechOnGo: MechOnGoImage,
    foodSystem: FoodSystemImage,
    portfolio: PortfolioImage,
  };

  /* =========================================================
     ARC REACTOR ANIMATION
  ========================================================= */

  useEffect(() => {
    const interval = setInterval(() => {
      setArcReactorPower((prev) => (prev >= 100 ? 0 : prev + 10));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  /* =========================================================
     PARTICLE SYSTEM
  ========================================================= */

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    class Particle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;

        this.vx = (Math.random() - 0.5) * 2;
        this.vy = (Math.random() - 0.5) * 2;

        this.size = Math.random() * 2 + 1;
        this.alpha = Math.random() * 0.5 + 0.1;

        this.color =
          Math.random() > 0.5 ? "#ff0000" : "#ffaa00";
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > canvas.width) {
          this.vx *= -1;
        }

        if (this.y < 0 || this.y > canvas.height) {
          this.vy *= -1;
        }

        this.alpha -= 0.002;

        if (this.alpha <= 0) {
          this.reset();
        }
      }

      draw() {
        ctx.save();

        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = this.color;

        ctx.beginPath();
        ctx.arc(
          this.x,
          this.y,
          this.size,
          0,
          Math.PI * 2
        );

        ctx.fill();
        ctx.restore();
      }
    }

    const particles = Array.from(
      { length: 50 },
      () => new Particle()
    );

    let animationFrame;

    const animate = () => {
      ctx.fillStyle = "rgba(15, 23, 42, 0.1)";

      ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
      );

      particles.forEach((particle) => {
        particle.update();
        particle.draw();
      });

      animationFrame = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  /* =========================================================
     SCROLL / MOUSE / HUD
  ========================================================= */

  useEffect(() => {
    setIsVisible(true);

    const sections = [
      "home",
      "objective",
      "skills",
      "projects",
      "internship",
      "education",
    ];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);

        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom =
            offsetTop + element.offsetHeight;

          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetBottom
          ) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    const handleMouseMove = (e) => {
      setCursorPosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    const handleMouseEnter = () => {
      setIsHovering(true);
    };

    const handleMouseLeave = () => {
      setIsHovering(false);
    };

    const handleKeyPress = (e) => {
      if (e.code === "KeyH") {
        setShowHUD((prev) => !prev);
      }
    };

    window.addEventListener("scroll", handleScroll);

    document.addEventListener(
      "mousemove",
      handleMouseMove
    );

    document.addEventListener(
      "mouseenter",
      handleMouseEnter
    );

    document.addEventListener(
      "mouseleave",
      handleMouseLeave
    );

    document.addEventListener(
      "keydown",
      handleKeyPress
    );

    handleScroll();

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );

      document.removeEventListener(
        "mousemove",
        handleMouseMove
      );

      document.removeEventListener(
        "mouseenter",
        handleMouseEnter
      );

      document.removeEventListener(
        "mouseleave",
        handleMouseLeave
      );

      document.removeEventListener(
        "keydown",
        handleKeyPress
      );
    };
  }, []);

  /* =========================================================
     PROJECTS
  ========================================================= */

  const projects = [
    {
      title: "Turf Arena",
      description:
        "A sports turf booking system with real-time slot management and admin dashboards.",
      role:
        "UI Developer – designed owner dashboard and user interface.",
      tech: ["React", "TypeScript", "PostgreSQL"],
      type: "Group Project",
      image: images.turfArena,
      features: [
        "Real-time booking",
        "Admin dashboard",
        "Payment integration",
        "User management",
      ],
    },

    {
      title: "MechOnGo",
      description:
        "On-demand car service platform connecting car owners with mechanics for real-time booking and payments.",
      role:
        "Frontend Developer – worked on UI and booking flow.",
      tech: ["HTML", "JavaScript", "React"],
      type: "Group Project",
      image: images.mechOnGo,
      features: [
        "Real-time booking",
        "Mechanic matching",
        "Secure payments",
        "Service tracking",
      ],
    },

    {
      title: "Food Booking System",
      description:
        "A food ordering platform for students with login/signup, order management, and admin controls.",
      role: "Full Stack Developer",
      tech: ["C#", "HTML", "MySQL"],
      type: "Individual Project",
      image: images.foodSystem,
      features: [
        "Online ordering",
        "Order management",
        "Admin controls",
        "User authentication",
      ],
    },

    {
      title: "Personal Portfolio",
      description:
        "Modern responsive portfolio website built using React and Tailwind CSS.",
      role: "Frontend Developer & Designer",
      tech: [
        "React",
        "Tailwind CSS",
        "JavaScript",
        "Vite",
      ],
      type: "Personal Project",
      image: images.portfolio,
      features: [
        "Responsive design",
        "Animations",
        "Dark mode",
        "Optimized performance",
      ],
    },
  ];

  /* =========================================================
     SKILLS
  ========================================================= */

  const skills = [
    {
      category: "Programming",
      items: ["C", "Java", "Python"],
      icon: FaCode,
    },

    {
      category: "Web Development",
      items: [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "TypeScript",
      ],
      icon: FaRocket,
    },

    {
      category: "Database",
      items: ["MySQL", "PostgreSQL"],
      icon: FaDatabase,
    },

    {
      category: "Tools",
      items: ["GitHub", "VS Code", "Vite"],
      icon: FaTools,
    },
  ];

  /* =========================================================
     NAVIGATION
  ========================================================= */

  const navItems = [
    {
      id: "home",
      label: "Home",
      icon: FaHome,
    },
    {
      id: "objective",
      label: "Objective",
      icon: FaUser,
    },
    {
      id: "skills",
      label: "Skills",
      icon: FaCog,
    },
    {
      id: "projects",
      label: "Projects",
      icon: FaProjectDiagram,
    },
    {
      id: "internship",
      label: "Internship",
      icon: FaBriefcase,
    },
    {
      id: "education",
      label: "Education",
      icon: FaGraduationCap,
    },
  ];

  /* =========================================================
     FUNCTIONS
  ========================================================= */

  const handleDownloadResume = () => {
    const link = document.createElement("a");

    link.href = ResumePDF;
    link.download =
      "Sakthivel_Murugesan_Resume.pdf";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);

    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: "smooth",
      });
    }

    setIsMenuOpen(false);
    setShowCircularNav(false);
  };

  const handleContactClick = () => {
    navigate("/contact");

    setIsMenuOpen(false);
    setShowCircularNav(false);
  };

  const ImageWithFallback = ({
    src,
    alt,
    className,
  }) => {
    return (
      <img
        src={src}
        alt={alt}
        onError={() =>
          setImageError((prev) => ({
            ...prev,
            [src]: true,
          }))
        }
        className={className}
      />
    );
  };

  /* =========================================================
     CIRCULAR NAVIGATION
  ========================================================= */

  const CircularNavigation = () => {
    const radius = 120;

    const angleStep =
      (2 * Math.PI) / (navItems.length + 1);

    const allItems = [
      ...navItems,
      {
        id: "contact",
        label: "Contact",
        icon: FaAddressBook,
      },
    ];

    return (
      <div className="fixed bottom-8 right-8 z-50">
        {/* Menu items */}

        <div
          className={`relative transition-all duration-500 ${
            showCircularNav
              ? "scale-100 opacity-100"
              : "scale-0 opacity-0"
          }`}
          style={{
            width: "250px",
            height: "250px",
            position: "absolute",
            right: "-85px",
            bottom: "-85px",
          }}
        >
          {allItems.map((item, index) => {
            const angle =
              index * angleStep - Math.PI / 2;

            const x =
              radius * Math.cos(angle);

            const y =
              radius * Math.sin(angle);

            const Icon = item.icon;

            return (
              <button
                key={item.id}
                onClick={
                  item.id === "contact"
                    ? handleContactClick
                    : () =>
                        scrollToSection(
                          item.id
                        )
                }
                className={`absolute flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-r from-red-500 to-yellow-500 text-white shadow-lg hover:scale-110 transition-all duration-300 z-30 ${
                  activeSection === item.id
                    ? "ring-2 ring-yellow-400"
                    : ""
                }`}
                style={{
                  transform: `translate(${x}px, ${y}px)`,
                  left: "50%",
                  top: "50%",
                  marginLeft: "-24px",
                  marginTop: "-24px",
                }}
                title={item.label}
              >
                <Icon className="text-sm" />
              </button>
            );
          })}
        </div>

        {/* Central button */}

        <button
          onClick={() =>
            setShowCircularNav(
              (prev) => !prev
            )
          }
          className="relative w-20 h-20 bg-gradient-to-br from-red-500 to-yellow-500 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 z-40 group"
        >
          {/* Outer Ring */}

          <div className="absolute inset-0 border-4 border-red-500 rounded-full animate-spin-slow">
            <div className="absolute -inset-1 border-2 border-yellow-400 rounded-full animate-pulse" />
          </div>

          {/* Middle Ring */}

          <div className="absolute inset-3 border-2 border-red-400 rounded-full animate-spin-reverse">
            <div className="absolute -inset-1 border border-yellow-300 rounded-full" />
          </div>

          {/* Profile */}

          <div className="absolute inset-6 rounded-full overflow-hidden border-2 border-yellow-400">
            <ImageWithFallback
              src={images.profile}
              alt="Profile"
              className="w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-br from-red-500/30 to-yellow-400/30 rounded-full" />
          </div>

          {/* Particles */}

          <div className="absolute inset-0">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-yellow-400 rounded-full animate-ping"
                style={{
                  left: `${
                    50 +
                    35 *
                      Math.cos(
                        (i * 45 * Math.PI) /
                          180
                      )
                  }%`,

                  top: `${
                    50 +
                    35 *
                      Math.sin(
                        (i * 45 * Math.PI) /
                          180
                      )
                  }%`,

                  animationDelay: `${
                    i * 0.2
                  }s`,
                }}
              />
            ))}
          </div>

          <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-yellow-600 rounded-full opacity-0 group-hover:opacity-30 transition-opacity" />
        </button>
      </div>
    );
  };

  /* =========================================================
     HUD
  ========================================================= */

  const HUDDisplay = () => (
    <div className="fixed top-4 left-4 z-50 bg-black/80 border border-red-500 rounded-lg p-4 font-mono text-xs">
      <div className="text-red-400 mb-2">
        SYSTEM STATUS
      </div>

      <div className="text-green-400">
        PORTFOLIO: ONLINE
      </div>

      <div className="text-yellow-400">
        ARC REACTOR: {arcReactorPower}%
      </div>

      <div className="text-blue-400">
        SECTION:{" "}
        {activeSection.toUpperCase()}
      </div>

      <div className="text-purple-400">
        NAV:{" "}
        {showCircularNav
          ? "ACTIVE"
          : "STANDBY"}
      </div>

      <div className="text-purple-400 mt-2">
        PRESS 'H' TO TOGGLE HUD
      </div>
    </div>
  );

  /* =========================================================
     RETURN
  ========================================================= */

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white font-sans overflow-hidden relative">

      {/* Canvas */}

      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-0"
      />

      {/* Cursor */}

      {isHovering && (
        <div
          className="fixed w-6 h-6 pointer-events-none z-50 transition-transform duration-100"
          style={{
            left: `${cursorPosition.x - 12}px`,
            top: `${cursorPosition.y - 12}px`,
          }}
        >
          <div className="absolute inset-0 bg-red-500 rounded-full animate-ping opacity-70" />
          <div className="absolute inset-0 bg-red-400 rounded-full" />
          <div className="absolute inset-1 bg-yellow-400 rounded-full animate-pulse" />
        </div>
      )}

      {/* HUD */}

      {showHUD && <HUDDisplay />}

      {/* Circular Navigation */}

      <CircularNavigation />

      {/* Grid */}

      <div className="fixed inset-0 bg-[linear-gradient(rgba(255,0,0,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,0,0,0.1)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)] pointer-events-none z-0" />

      {/* =====================================================
          NAVBAR
      ===================================================== */}

      <nav className="fixed top-0 left-0 right-0 z-40 bg-slate-900/80 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center h-16">

          <button
            onClick={() =>
              scrollToSection("home")
            }
            className="text-xl font-bold bg-gradient-to-r from-red-400 to-yellow-400 bg-clip-text text-transparent animate-pulse"
          >
            Sakthivel Murugesan
          </button>

          <div className="hidden md:flex items-center space-x-4">

            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() =>
                  scrollToSection(
                    item.id
                  )
                }
                className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                  activeSection ===
                  item.id
                    ? "bg-gradient-to-r from-red-500 to-yellow-500 text-white shadow-lg"
                    : "text-gray-300 hover:bg-white/10"
                }`}
              >
                {item.label}
              </button>
            ))}

            <button
              onClick={handleContactClick}
              className="px-3 py-2 rounded-md text-sm font-medium text-gray-300 hover:bg-white/10"
            >
              Contact
            </button>

            <button
              onClick={
                handleDownloadResume
              }
              className="ml-4 px-4 py-2 bg-gradient-to-r from-red-500 to-yellow-500 text-white rounded-md text-sm font-medium hover:scale-105 transition-all flex items-center gap-2"
            >
              <FaDownload />

              Resume
            </button>
          </div>

          {/* Mobile */}

          <button
            onClick={() =>
              setIsMenuOpen(
                (prev) => !prev
              )
            }
            className="md:hidden text-white bg-gradient-to-r from-red-500 to-yellow-500 p-2 rounded-lg"
          >
            {isMenuOpen ? (
              <FaTimes />
            ) : (
              <FaBars />
            )}
          </button>
        </div>

        {/* Mobile menu */}

        {isMenuOpen && (
          <div className="md:hidden bg-slate-900/95 border-t border-white/10 px-4 py-4 space-y-2">

            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() =>
                  scrollToSection(
                    item.id
                  )
                }
                className="block w-full text-left px-4 py-3 rounded-lg text-gray-300 hover:bg-white/10"
              >
                {item.label}
              </button>
            ))}

            <button
              onClick={
                handleContactClick
              }
              className="block w-full text-left px-4 py-3 rounded-lg text-gray-300 hover:bg-white/10"
            >
              Contact
            </button>

            <button
              onClick={
                handleDownloadResume
              }
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-red-500 to-yellow-500 rounded-lg"
            >
              <FaDownload />
              Download Resume
            </button>
          </div>
        )}
      </nav>

      {/* =====================================================
          HERO
      ===================================================== */}

      <header
        id="home"
        className="min-h-screen flex flex-col justify-center items-center text-center px-6 pt-24 relative"
      >
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">

          <div className="relative w-96 h-96">

            {/* Outer */}

            <div className="absolute inset-0 border-[8px] border-red-500 rounded-full animate-spin-slow opacity-60">
              <div className="absolute -inset-2 border-4 border-yellow-400 rounded-full animate-ping" />
            </div>

            {/* Middle */}

            <div className="absolute inset-12 border-4 border-red-400 rounded-full animate-spin-reverse opacity-80">
              <div className="absolute -inset-2 border-2 border-yellow-300 rounded-full" />
            </div>

            {/* Profile */}

            <div className="absolute inset-24 rounded-full overflow-hidden border-4 border-yellow-400 shadow-lg shadow-yellow-500/50">

              <ImageWithFallback
                src={images.profile}
                alt="Profile"
                className="w-full h-full object-cover"
              />

              <div
                className="absolute inset-0 bg-gradient-to-br from-red-500/40 to-yellow-400/40 rounded-full"
                style={{
                  opacity:
                    0.3 +
                    arcReactorPower /
                      200,
                }}
              />
            </div>

            {/* Beams */}

            {[...Array(12)].map(
              (_, i) => (
                <div
                  key={i}
                  className="absolute w-1 h-24 bg-gradient-to-t from-red-500 to-transparent animate-pulse"
                  style={{
                    left: "50%",
                    top: "50%",
                    transform: `translate(-50%, -50%) rotate(${
                      i * 30
                    }deg) translateY(-120px)`,
                    animationDelay: `${
                      i * 0.1
                    }s`,
                  }}
                />
              )
            )}
          </div>
        </div>

        {/* Hero content */}

        <div className="relative z-10 mt-96">

          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-red-400 to-yellow-400 bg-clip-text text-transparent animate-glow">
            SAKTHIVEL MURUGESAN
          </h1>

          <p className="text-xl mb-6 text-gray-300">
            Aspiring Frontend/UI Developer |
            MCA Student
          </p>

          <button
            onClick={() =>
              scrollToSection(
                "projects"
              )
            }
            className="bg-gradient-to-r from-red-500 to-yellow-500 px-6 py-3 rounded-full font-semibold hover:scale-105 transition"
          >
            View My Projects
          </button>

          <div className="mt-8 text-sm text-gray-400 animate-pulse">
            Press 'H' to toggle HUD |
            Click the Arc Reactor for
            Navigation
          </div>
        </div>
      </header>

      {/* =====================================================
          OBJECTIVE
      ===================================================== */}

      <section
        id="objective"
        className="py-16 px-6 relative z-10"
      >
        <div className="max-w-4xl mx-auto bg-white/5 p-8 rounded-2xl shadow-lg border border-white/10 backdrop-blur-sm">

          <h2 className="text-3xl font-bold mb-6 flex items-center text-yellow-400">
            <FaRocket className="mr-3" />
            Career Objective
          </h2>

          <p className="text-lg text-gray-300">
            To begin my career as a Frontend/UI
            Developer, applying my skills in web
            development to deliver efficient,
            responsive, and user-friendly
            interfaces while contributing to
            organizational growth.
          </p>
        </div>
      </section>

      {/* =====================================================
          SKILLS
      ===================================================== */}

      <section
        id="skills"
        className="py-16 px-6 relative z-10"
      >
        <div className="max-w-6xl mx-auto">

          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-red-400 to-yellow-400 bg-clip-text text-transparent">
            Technical Skills
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

            {skills.map(
              (skill) => {
                const Icon =
                  skill.icon;

                return (
                  <div
                    key={
                      skill.category
                    }
                    className="bg-white/5 p-6 rounded-xl shadow-lg border border-white/10 hover:scale-105 transition-all backdrop-blur-sm"
                  >
                    <div className="text-center mb-4">
                      <Icon className="text-yellow-400 text-3xl mx-auto mb-2" />

                      <h3 className="text-xl font-bold text-yellow-400">
                        {
                          skill.category
                        }
                      </h3>
                    </div>

                    {skill.items.map(
                      (
                        item,
                        index
                      ) => (
                        <p
                          key={
                            index
                          }
                          className="text-gray-300 text-center"
                        >
                          {item}
                        </p>
                      )
                    )}
                  </div>
                );
              }
            )}
          </div>
        </div>
      </section>

      {/* =====================================================
          PROJECTS
      ===================================================== */}

      <section
        id="projects"
        className="py-16 px-6 relative z-10"
      >
        <div className="max-w-7xl mx-auto">

          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-red-400 to-yellow-400 bg-clip-text text-transparent">
            My Projects
          </h2>

          <div className="space-y-10">

            {projects.map(
              (project, i) => (
                <div
                  key={i}
                  className="bg-white/5 p-6 rounded-2xl shadow-xl border border-white/10 hover:scale-[1.02] transition-all backdrop-blur-sm"
                >

                  <div className="grid md:grid-cols-3 gap-6">

                    {/* Image */}

                    <div className="md:col-span-1">

                      <img
                        src={
                          project.image
                        }
                        alt={
                          project.title
                        }
                        className="w-full h-48 md:h-full object-cover rounded-xl border border-white/10"
                        onError={() =>
                          setImageError(
                            (
                              prev
                            ) => ({
                              ...prev,
                              [project.image]: true,
                            })
                          )
                        }
                      />
                    </div>

                    {/* Content */}

                    <div className="md:col-span-2">

                      <h3 className="text-2xl font-bold text-yellow-300 mb-3">
                        {
                          project.title
                        }
                      </h3>

                      <p className="text-gray-300 mb-3">
                        {
                          project.description
                        }
                      </p>

                      <p className="text-yellow-300 mb-4 text-sm">
                        {
                          project.role
                        }
                      </p>

                      <div className="flex flex-wrap gap-2 mb-4">

                        {project.tech.map(
                          (
                            tech,
                            index
                          ) => (
                            <span
                              key={
                                index
                              }
                              className="bg-red-500/20 text-red-300 px-3 py-1 rounded-full text-sm"
                            >
                              {
                                tech
                              }
                            </span>
                          )
                        )}
                      </div>

                      <div className="flex flex-wrap gap-2">

                        {project.features.map(
                          (
                            feature,
                            index
                          ) => (
                            <span
                              key={
                                index
                              }
                              className="text-sm text-gray-400"
                            >
                              ✓{" "}
                              {
                                feature
                              }
                            </span>
                          )
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* =====================================================
          INTERNSHIP
      ===================================================== */}

      <section
        id="internship"
        className="py-16 px-6 relative z-10"
      >
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-red-500 to-yellow-600 rounded-2xl p-8">

          <h2 className="text-3xl font-bold mb-6 text-white flex items-center">
            <FaTools className="mr-3" />
            Internship Experience
          </h2>

          <div className="bg-white/10 p-6 rounded-xl">

            <h3 className="text-xl font-bold mb-2">
              Frontend Developer Intern –
              Init Company
            </h3>

            <p className="text-yellow-100 mb-4">
              June 2025 – Present
            </p>

            <ul className="space-y-3 text-yellow-100">

              <li>
                <FaRocket className="inline mr-2 text-red-300" />
                Working on responsive UI using
                React & Tailwind CSS
              </li>

              <li>
                <FaCode className="inline mr-2 text-red-300" />
                Implementing interactive components
                and APIs
              </li>

              <li>
                <FaTools className="inline mr-2 text-red-300" />
                Collaborating with the team for UX
                improvements
              </li>

            </ul>
          </div>
        </div>
      </section>

      {/* =====================================================
          EDUCATION
      ===================================================== */}

      <section
        id="education"
        className="py-16 px-6 relative z-10"
      >
        <div className="max-w-4xl mx-auto">

          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-red-400 to-yellow-400 bg-clip-text text-transparent">
            Education
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            <div className="bg-white/5 p-6 rounded-xl shadow-lg border border-white/10 hover:scale-105 transition-all">

              <h3 className="text-xl font-bold mb-2">
                MCA - M. Kumarasamy College of
                Engineering
              </h3>

              <p className="text-gray-400">
                2024 – Present
              </p>
            </div>

            <div className="bg-white/5 p-6 rounded-xl shadow-lg border border-white/10 hover:scale-105 transition-all">

              <h3 className="text-xl font-bold mb-2">
                BCA - Muthyammal College of
                Engineering
              </h3>

              <p className="text-gray-400">
                2021 – 2024
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* =====================================================
          CONTACT FOOTER
      ===================================================== */}

      <footer
        id="contact"
        className="py-16 px-6 bg-gradient-to-t from-black to-transparent text-center relative z-10"
      >

        <h2 className="text-3xl font-bold mb-8">
          Let's Connect
        </h2>

        <p className="text-xl text-gray-300 mb-8">
          Ready to collaborate on exciting
          projects.
        </p>

        {/* IMPORTANT:
            This Link is now safely inside BrowserRouter
        */}

        <Link
          to="/contact"
          className="bg-gradient-to-r from-red-500 to-yellow-500 px-8 py-4 rounded-full font-semibold hover:scale-105 transition inline-block mb-8"
        >
          <span className="flex items-center">
            <FaPaperPlane className="mr-3" />
            Get In Touch
          </span>
        </Link>

        <div className="flex justify-center space-x-6 text-2xl mb-8">

          <a
            href="mailto:sakthivelmurugesan3931@gmail.com"
            className="bg-gradient-to-r from-red-500 to-yellow-500 p-4 rounded-full hover:scale-110 transition"
          >
            <FaEnvelope />
          </a>

          <a
            href="https://linkedin.com/in/sakthivel-murugesan-3b823a378"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-to-r from-red-500 to-yellow-500 p-4 rounded-full hover:scale-110 transition"
          >
            <FaLinkedin />
          </a>

          <a
            href="https://github.com/yourgithub"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-to-r from-red-500 to-yellow-500 p-4 rounded-full hover:scale-110 transition"
          >
            <FaGithub />
          </a>

        </div>

        <p className="text-gray-400 border-t border-gray-700 pt-6">
          © 2025 Sakthivel Murugesan.
          Aspiring Frontend Developer.
        </p>
      </footer>

      {/* =====================================================
          CUSTOM CSS
      ===================================================== */}

      <style>{`
        @keyframes glow {
          0%, 100% {
            opacity: 1;
          }

          50% {
            opacity: 0.7;
          }
        }

        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }

          to {
            transform: rotate(360deg);
          }
        }

        @keyframes spin-reverse {
          from {
            transform: rotate(360deg);
          }

          to {
            transform: rotate(0deg);
          }
        }

        .animate-glow {
          animation: glow 2s ease-in-out infinite;
        }

        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }

        .animate-spin-reverse {
          animation: spin-reverse 6s linear infinite;
        }
      `}</style>
    </div>
  );
}

/* =========================================================
   APP ROUTER
========================================================= */

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={<Portfolio />}
        />

        <Route
          path="/contact"
          element={<Contact />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;