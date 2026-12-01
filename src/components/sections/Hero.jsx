import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { personal } from "../../data/portfolioData";
import heroCharacter from "../../assets/hero-character.png";

export function Hero() {
  const sectionRef = useRef(null);
  const charRef = useRef(null);
  const proximityRef = useRef(0);
  const pointerOffsetRef = useRef({ x: 0, y: 0 });
  const currentStateRef = useRef({ proximity: 0, ox: 0, oy: 0 });

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  // Smooth, slight slow wiggling effect when cursor moves closer to the cartoon character
  useEffect(() => {
    let rafId;
    const startTime = performance.now();

    const animate = (now) => {
      const elapsed = (now - startTime) / 1000;
      const cur = currentStateRef.current;

      cur.proximity += (proximityRef.current - cur.proximity) * 0.08;
      cur.ox += (pointerOffsetRef.current.x - cur.ox) * 0.06;
      cur.oy += (pointerOffsetRef.current.y - cur.oy) * 0.06;

      if (charRef.current) {
        const p = cur.proximity;
        const wiggleRot = Math.sin(elapsed * 2.4) * 3.2 * p;
        const wiggleY = Math.sin(elapsed * 1.8) * 6 * p;
        const wiggleX = Math.cos(elapsed * 1.4) * 3.5 * p;
        const scale = 1 + 0.025 * p;

        charRef.current.style.transform = `translate3d(${wiggleX + cur.ox * 8 * p}px, ${
          wiggleY + cur.oy * 6 * p
        }px, 0) rotate(${wiggleRot}deg) scale(${scale})`;
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleMouseMove = (e) => {
    if (!charRef.current) return;
    const rect = charRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const distance = Math.hypot(dx, dy);
    const radius = Math.max(rect.width, 360);

    if (distance < radius) {
      const p = 1 - distance / radius;
      proximityRef.current = Math.min(1, Math.max(0, p));
      pointerOffsetRef.current = {
        x: dx / radius,
        y: dy / radius,
      };
    } else {
      proximityRef.current = 0;
      pointerOffsetRef.current = { x: 0, y: 0 };
    }
  };

  const handleMouseLeave = () => {
    proximityRef.current = 0;
    pointerOffsetRef.current = { x: 0, y: 0 };
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen w-full flex flex-col justify-center overflow-hidden lg:snap-start bg-[#f4f8fb]"
    >
      {/* ─── Image 1 Diagonal Split Backdrop with Image 3 Color Palette ─── */}
      <div
        aria-hidden="true"
        className="hero-split-left absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(135deg, #d7ecfa 0%, #c6edf5 48%, #bcefe1 100%)",
        }}
      >
        <div
          className="absolute -top-20 -left-20 w-[480px] h-[480px] rounded-full opacity-35 blur-3xl"
          style={{ background: "#3498db" }}
        />
        <div
          className="absolute bottom-10 left-1/4 w-[380px] h-[380px] rounded-full opacity-25 blur-3xl"
          style={{ background: "#2ecc71" }}
        />
      </div>

      <div
        aria-hidden="true"
        className="hero-split-right absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(155deg, #b88fd0 0%, #9b59b6 36%, #34495e 100%)",
        }}
      >
        <div
          className="absolute top-1/4 right-10 w-[420px] h-[420px] rounded-full opacity-30 blur-3xl"
          style={{ background: "#1abc9c" }}
        />
        <div
          className="absolute bottom-0 right-1/3 w-[360px] h-[360px] rounded-full opacity-25 blur-3xl"
          style={{ background: "#3498db" }}
        />
      </div>

      {/* ─── Main 3-Column Hero Stage ─── */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 sm:px-10 lg:px-12 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center w-full">
          
          {/* LEFT COLUMN: Editorial Serif Title, Tagline, CTA Pill & Secondary Link */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-4 flex flex-col items-start text-left z-20"
          >
            <h1 className="font-editorial font-semibold text-6xl sm:text-7xl xl:text-[5.5rem] leading-[0.95] text-[#1f2f3d] tracking-tight mb-6">
              Hello, I&apos;m
              <br />
              <span className="italic font-medium text-[#34495e]">Shruti</span>
            </h1>

            <p className="text-base sm:text-lg font-medium text-[#34495e]/90 mb-8 max-w-sm leading-snug">
              {personal.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-6">
              <button
                onClick={() => scrollTo("projects")}
                className="inline-flex items-center gap-2.5 bg-white text-[#34495e] hover:bg-[#34495e] hover:text-white text-sm font-bold uppercase tracking-wider px-6 py-3.5 rounded-md shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer group"
              >
                <Play size={14} className="fill-current text-[#1abc9c] group-hover:text-[#2ecc71] transition-colors" />
                <span>VIEW PROJECTS</span>
              </button>

              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-bold uppercase tracking-widest text-[#34495e] hover:text-[#3498db] transition-colors border-b-2 border-[#34495e]/30 hover:border-[#3498db] pb-0.5"
              >
                GITHUB
              </a>
            </div>
          </motion.div>

          {/* CENTER COLUMN: Cartoon Character with Cursor-Proximity Slow Wiggle */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-4 flex items-center justify-center relative z-20"
          >
            <div
              aria-hidden="true"
              className="absolute w-72 h-72 sm:w-80 sm:h-80 rounded-full opacity-35 blur-2xl pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, #ffffff 0%, #1abc9c 55%, transparent 75%)",
              }}
            />

            <div
              ref={charRef}
              className="relative will-change-transform select-none cursor-pointer"
              title="Move your cursor closer!"
            >
              <img
                src={heroCharacter}
                alt="Cartoon illustration of Shruti waving with a laptop"
                className="w-64 sm:w-80 lg:w-[390px] xl:w-[430px] h-auto object-contain drop-shadow-[0_18px_28px_rgba(52,73,94,0.22)] pointer-events-none"
              />
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Story Paragraph & Sub-paragraph (Larger Readable Font, Focus & Education removed) */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="lg:col-span-4 flex flex-col items-start lg:pl-6 text-left z-20"
          >
            <p className="text-xl sm:text-2xl font-semibold leading-snug text-white mb-4 drop-shadow-xs">
              Every website has a story. Here&apos;s a little about the person behind the code.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-white/90 font-normal drop-shadow-xs">
              I&apos;m a fresher, not here with all the answers, just a genuine appetite to keep figuring things out.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
