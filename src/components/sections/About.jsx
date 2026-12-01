import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "../ui/SectionHeader";
import aboutCharacter from "../../assets/about-character.png";

const ABOUT_POINTERS = [
  {
    title: "CS & AI Foundation",
    text: "B.Tech graduate in Computer Science & Engineering (Artificial Intelligence) with strong core fundamentals.",
    dot: "bg-[#3498db]",
    border: "border-[#3498db]/30 hover:border-[#3498db]",
    accent: "text-[#3498db]",
  },
  {
    title: "Frontend & Full-Stack Craft",
    text: "Focused on building practical, user-friendly applications using React.js, Node.js, and modern web tools.",
    dot: "bg-[#1abc9c]",
    border: "border-[#1abc9c]/35 hover:border-[#1abc9c]",
    accent: "text-[#1abc9c]",
  },
  {
    title: "Learning by Building",
    text: "Gained hands-on problem-solving experience through real academic and personal web projects.",
    dot: "bg-[#9b59b6]",
    border: "border-[#9b59b6]/30 hover:border-[#9b59b6]",
    accent: "text-[#9b59b6]",
  },
  {
    title: "Ready to Grow & Contribute",
    text: "Seeking software engineering opportunities to ship meaningful work and learn alongside experienced teams.",
    dot: "bg-[#2ecc71]",
    border: "border-[#2ecc71]/35 hover:border-[#2ecc71]",
    accent: "text-[#2ecc71]",
  },
];

function ProximityBubble({ item, index, mousePos }) {
  const bubbleRef = useRef(null);
  const stateRef = useRef({ x: 0, y: 0, rot: 0, scale: 1 });

  useEffect(() => {
    let rafId;
    const start = performance.now();

    const tick = (now) => {
      const t = (now - start) / 1000;
      const el = bubbleRef.current;
      if (el) {
        let targetX = 0;
        let targetY = 0;
        let targetRot = 0;
        let targetScale = 1;

        if (mousePos.current.active) {
          const rect = el.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const dx = mousePos.current.x - cx;
          const dy = mousePos.current.y - cy;
          const dist = Math.hypot(dx, dy);
          const radius = 260;

          if (dist < radius) {
            const p = 1 - dist / radius;
            targetX = (dx / radius) * 10 * p + Math.sin(t * 2.6 + index) * 2.5 * p;
            targetY = (dy / radius) * 8 * p - 4 * p + Math.cos(t * 2.2 + index) * 2.5 * p;
            targetRot = Math.sin(t * 2.4 + index) * 1.4 * p;
            targetScale = 1 + 0.028 * p;
          }
        }

        const cur = stateRef.current;
        cur.x += (targetX - cur.x) * 0.1;
        cur.y += (targetY - cur.y) * 0.1;
        cur.rot += (targetRot - cur.rot) * 0.1;
        cur.scale += (targetScale - cur.scale) * 0.1;

        el.style.transform = `translate3d(${cur.x}px, ${cur.y}px, 0) rotate(${cur.rot}deg) scale(${cur.scale})`;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [index, mousePos]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
    >
      <div
        ref={bubbleRef}
        className={`will-change-transform rounded-3xl px-6 py-4.5 bg-white/90 backdrop-blur-md border ${item.border} shadow-sm hover:shadow-md transition-colors duration-200 flex items-start gap-3.5`}
      >
        <span className={`mt-2 w-2.5 h-2.5 rounded-full shrink-0 ${item.dot}`} />
        <div>
          <h3 className={`text-sm sm:text-base font-bold uppercase tracking-wide mb-1 ${item.accent}`}>
            {item.title}
          </h3>
          <p className="text-sm sm:text-[15px] text-[#34495e]/90 leading-relaxed">
            {item.text}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export function About() {
  const mousePos = useRef({ x: 0, y: 0, active: false });
  const charRef = useRef(null);
  const charProximity = useRef(0);
  const charOffset = useRef({ x: 0, y: 0 });
  const charCurrent = useRef({ proximity: 0, ox: 0, oy: 0 });

  useEffect(() => {
    let rafId;
    const startTime = performance.now();

    const animate = (now) => {
      const elapsed = (now - startTime) / 1000;
      const cur = charCurrent.current;

      cur.proximity += (charProximity.current - cur.proximity) * 0.08;
      cur.ox += (charOffset.current.x - cur.ox) * 0.06;
      cur.oy += (charOffset.current.y - cur.oy) * 0.06;

      if (charRef.current) {
        const p = cur.proximity;
        const wiggleRot = Math.sin(elapsed * 2.3) * 3.4 * p;
        const wiggleY = Math.sin(elapsed * 1.8) * 6 * p;
        const wiggleX = Math.cos(elapsed * 1.4) * 3.5 * p;
        const scale = 1 + 0.03 * p;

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
    mousePos.current = { x: e.clientX, y: e.clientY, active: true };

    if (!charRef.current) return;
    const rect = charRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const dist = Math.hypot(dx, dy);
    const radius = Math.max(rect.width, 360);

    if (dist < radius) {
      charProximity.current = Math.min(1, Math.max(0, 1 - dist / radius));
      charOffset.current = { x: dx / radius, y: dy / radius };
    } else {
      charProximity.current = 0;
      charOffset.current = { x: 0, y: 0 };
    }
  };

  const handleMouseLeave = () => {
    mousePos.current.active = false;
    charProximity.current = 0;
    charOffset.current = { x: 0, y: 0 };
  };

  return (
    <section
      id="about"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen w-full flex flex-col justify-center py-24 px-5 sm:px-8 lg:px-12 border-b border-[#34495e]/10 overflow-hidden lg:snap-start"
      style={{
        background:
          "linear-gradient(135deg, #d7effb 0%, #c9f3ea 52%, #daf7e8 100%)",
      }}
    >
      {/* Atmospheric palette glows */}
      <div
        aria-hidden="true"
        className="absolute -top-24 right-10 w-96 h-96 rounded-full bg-[#3498db]/20 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 left-10 w-96 h-96 rounded-full bg-[#2ecc71]/20 blur-3xl pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <SectionHeader label="BACKGROUND" title="About The Engineer" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Concise Pointer Bubbles with Cursor-Proximity Motion */}
          <div className="lg:col-span-7 space-y-4">
            {ABOUT_POINTERS.map((item, idx) => (
              <ProximityBubble
                key={item.title}
                item={item}
                index={idx}
                mousePos={mousePos}
              />
            ))}
          </div>

          {/* Right Column: Coffee-Cup Cartoon Illustration with Slow Proximity Wiggle (No small sentences) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex items-center justify-center relative"
          >
            <div
              aria-hidden="true"
              className="absolute w-72 h-72 sm:w-80 sm:h-80 rounded-full opacity-45 blur-2xl pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, #ffffff 0%, #1abc9c 55%, transparent 75%)",
              }}
            />

            <div
              ref={charRef}
              className="relative will-change-transform select-none cursor-pointer"
            >
              <img
                src={aboutCharacter}
                alt="Cartoon illustration of Shruti holding coffee with a laptop"
                className="w-72 sm:w-88 lg:w-[400px] h-auto object-contain drop-shadow-[0_18px_28px_rgba(52,73,94,0.2)] pointer-events-none"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
