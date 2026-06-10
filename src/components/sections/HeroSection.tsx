"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Github, Linkedin, Mail, Download, ArrowRight, Twitter, Instagram } from "lucide-react";
import Image from "next/image";
import { PERSONAL_INFO } from "@/data/portfolio";

const TYPING_ROLES = ["Full Stack Developer", "Python Developer", "Django Developer", "FastAPI Engineer"];

function TypingText() {
  const [displayed, setDisplayed] = useState("");
  const [roleIdx, setRoleIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = TYPING_ROLES[roleIdx];
    const speed = deleting ? 35 : 75;
    const timeout = setTimeout(() => {
      if (!deleting && displayed === current) {
        setTimeout(() => setDeleting(true), 2000);
        return;
      }
      if (deleting && displayed === "") {
        setDeleting(false);
        setRoleIdx((i) => (i + 1) % TYPING_ROLES.length);
        return;
      }
      setDisplayed(deleting
        ? current.slice(0, displayed.length - 1)
        : current.slice(0, displayed.length + 1));
    }, speed);
    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIdx]);

  return (
    <span>
      {displayed}
      <motion.span
        className="inline-block w-0.5 h-8 bg-purple-400 ml-1 align-middle"
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 0.8, repeat: Infinity }}
      />
    </span>
  );
}

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: "linear-gradient(135deg, #0a0010 0%, #030108 40%, #0d0020 100%)" }}
    >
      {/* ── Background purple radial glow (centre-bottom) ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 100%, rgba(120,40,200,0.35) 0%, transparent 70%)",
        }}
      />

      {/* ── Subtle grid ── */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* ── Floating orbs ── */}
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{ width: 320, height: 320, top: "10%", right: "8%", background: "rgba(140,60,220,0.12)", filter: "blur(80px)" }}
        animate={{ y: [-20, 20, -20], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{ width: 200, height: 200, bottom: "15%", left: "5%", background: "rgba(80,30,180,0.15)", filter: "blur(60px)" }}
        animate={{ y: [15, -15, 15], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      {/* ═══════════════════════════════════════════
          MAIN LAYOUT  —  left text  |  center photo  |  right role
          ═══════════════════════════════════════════ */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 flex items-center min-h-screen">

        {/* ── LEFT social icons (vertical) ── */}
        <motion.div
          className="hidden lg:flex flex-col items-center gap-5 absolute left-6 top-1/2 -translate-y-1/2"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          {[
            { href: PERSONAL_INFO.github, icon: Github },
            { href: PERSONAL_INFO.linkedin, icon: Linkedin },
            { href: `mailto:${PERSONAL_INFO.email}`, icon: Mail },
          ].map(({ href, icon: Icon }) => (
            <motion.a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 flex items-center justify-center rounded-xl border border-white/10 text-slate-500 hover:text-purple-400 hover:border-purple-500/50 hover:bg-purple-500/10 transition-all duration-200"
              whileHover={{ scale: 1.15, y: -2 }}
            >
              <Icon size={17} />
            </motion.a>
          ))}
          <div className="w-px h-16 bg-gradient-to-b from-purple-500/40 to-transparent mt-2" />
        </motion.div>

        {/* ── CENTRE COLUMN — name + photo ── */}
        <div className="flex flex-col items-center justify-center w-full lg:w-auto lg:mx-auto text-center lg:text-left gap-0">

          {/* greeting */}
          <motion.p
            className="text-slate-400 text-lg mb-2 w-full text-left"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Hello! I&apos;m
          </motion.p>

          {/* big name */}
          <motion.h1
            className="font-extrabold leading-none tracking-tight mb-6 w-full text-left"
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: "clamp(3.5rem, 8vw, 6.5rem)",
              color: "#fff",
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.7 }}
          >
            SANTHOSH<br />
            <span
              style={{
                background: "linear-gradient(135deg,#c084fc,#a855f7,#7c3aed)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              KUMAR V
            </span>
          </motion.h1>

          {/* ── PHOTO — full-body style, bottom-anchored ── */}
          <motion.div
            className="relative w-[280px] sm:w-[340px] lg:w-[380px]"
            style={{ y: photoY }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.9, ease: "easeOut" }}
          >
            {/* glow behind photo */}
            <div
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full pointer-events-none"
              style={{
                background: "radial-gradient(circle, rgba(168,85,247,0.4) 0%, transparent 70%)",
                filter: "blur(40px)",
              }}
            />

            {/* Photo */}
            <div className="relative z-10 mx-auto overflow-hidden"
              style={{
                borderRadius: "50% 50% 0 0",
                width: "100%",
                aspectRatio: "3/4",
                boxShadow: "0 0 60px rgba(168,85,247,0.25), 0 0 120px rgba(120,40,200,0.15)",
              }}
            >
              <Image
                src="/santhosh.png"
                alt="Santhosh Kumar V"
                fill
                className="object-cover object-top"
                priority
              />
              {/* subtle purple overlay at bottom */}
              <div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(to top, rgba(80,20,160,0.5) 0%, transparent 50%)",
                }}
              />
            </div>
          </motion.div>
        </div>

        {/* ── RIGHT COLUMN — role text + buttons ── */}
        <motion.div
          className="hidden lg:flex flex-col justify-center absolute right-8 xl:right-16 top-1/2 -translate-y-1/2 max-w-xs"
          style={{ y: textY }}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          {/* "An" label */}
          <p className="text-slate-500 text-xl mb-1" style={{ fontFamily: "'DM Sans',sans-serif" }}>An</p>

          {/* typing role — large */}
          <div
            className="font-extrabold leading-tight mb-8"
            style={{
              fontFamily: "'Syne',sans-serif",
              fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
              background: "linear-gradient(135deg,#c084fc,#a855f7)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            <TypingText />
          </div>

          {/* short bio */}
          <p className="text-slate-400 text-sm leading-relaxed mb-8">
            Building production-grade backends with Python & Django. Currently at{" "}
            <span className="text-purple-300 font-medium">Chadura Tech Pvt</span>.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col gap-3">
            <motion.a
              href="#projects"
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-full font-semibold text-white text-sm transition-all duration-300"
              style={{ background: "linear-gradient(135deg,#7c3aed,#a855f7)" }}
              whileHover={{ scale: 1.04, boxShadow: "0 0 30px rgba(168,85,247,0.5)" }}
              whileTap={{ scale: 0.97 }}
            >
              View Projects <ArrowRight size={15} />
            </motion.a>
            <motion.a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-full font-semibold text-slate-300 text-sm border border-white/15 hover:border-purple-400/50 hover:text-white transition-all duration-300"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              <Mail size={15} /> Contact Me
            </motion.a>
          </div>

          {/* resume link */}
          <motion.a
            href={PERSONAL_INFO.resumeLink}
            className="mt-6 flex items-center gap-2 text-slate-500 text-xs hover:text-slate-300 transition-colors"
            whileHover={{ x: 3 }}
          >
            <Download size={13} />
            <span className="tracking-widest uppercase">Resume</span>
            <span className="text-purple-500">↗</span>
          </motion.a>
        </motion.div>

        {/* ── MOBILE bottom section ── */}
        <div className="lg:hidden absolute bottom-10 left-0 right-0 px-6 flex flex-col items-center gap-4">
          <div
            className="text-xl font-bold text-center"
            style={{
              fontFamily: "'Syne',sans-serif",
              background: "linear-gradient(135deg,#c084fc,#a855f7)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            <TypingText />
          </div>
          <div className="flex gap-3">
            <a href="#projects"
              className="px-5 py-2.5 rounded-full text-sm font-semibold text-white"
              style={{ background: "linear-gradient(135deg,#7c3aed,#a855f7)" }}>
              Projects
            </a>
            <a href={`mailto:${PERSONAL_INFO.email}`}
              className="px-5 py-2.5 rounded-full text-sm font-semibold text-slate-300 border border-white/15">
              Contact
            </a>
          </div>
          {/* mobile socials */}
          <div className="flex gap-4 mt-2">
            {[
              { href: PERSONAL_INFO.github, icon: Github },
              { href: PERSONAL_INFO.linkedin, icon: Linkedin },
              { href: `mailto:${PERSONAL_INFO.email}`, icon: Mail },
            ].map(({ href, icon: Icon }) => (
              <a key={href} href={href} target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-xl border border-white/10 text-slate-500 hover:text-purple-400 transition-all">
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center pt-1.5">
          <motion.div
            className="w-1 h-1.5 rounded-full bg-purple-400"
            animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}
