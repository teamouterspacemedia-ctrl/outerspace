"use client";

import Image from "next/image";
import { useRef, useState, useEffect, useCallback } from "react";
import {
  motion,
  AnimatePresence,
  useInView,
  useScroll,
  useMotionValueEvent,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cities, type City } from "@/data/cities";
import { events, type EventItem, type EventModal } from "@/data/events";
import { galleryImages as staticGalleryImages } from "@/data/gallery";

const easing: [number, number, number, number] = [0.23, 1, 0.32, 1];

function getCaption(src: string): string {
  try {
    const decoded = decodeURIComponent(src.split("/").pop()?.replace(/\.[^.]+$/, "") || "");
    const cleaned = decoded
      .replace(/[#_!]+/g, " ")
      .replace(/[^\w\s'-]/g, "")
      .replace(/\s+/g, " ")
      .trim();
    return cleaned.length > 50 ? cleaned.slice(0, 47) + "..." : cleaned || "Moment";
  } catch {
    return "Moment";
  }
}

function MagneticWrap({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const magneticX = useMotionValue(0);
  const magneticY = useMotionValue(0);
  const magneticScale = useMotionValue(1);
  const springX = useSpring(magneticX, { stiffness: 200, damping: 16, mass: 0.5 });
  const springY = useSpring(magneticY, { stiffness: 200, damping: 16, mass: 0.5 });
  const springScale = useSpring(magneticScale, { stiffness: 300, damping: 20 });

  const isTouch = useRef(false);
  useEffect(() => { isTouch.current = "ontouchstart" in window || navigator.maxTouchPoints > 0; }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isTouch.current) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    magneticX.set(dx * 8);
    magneticY.set(dy * 8);
    magneticScale.set(1.02);
  };

  const handleMouseLeave = () => {
    magneticX.set(0);
    magneticY.set(0);
    magneticScale.set(1);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={isTouch.current ? undefined : handleMouseMove}
      onMouseLeave={isTouch.current ? undefined : handleMouseLeave}
      style={{ x: springX, y: springY, scale: springScale }}
      className={className}
      data-magnetic
    >
      {children}
    </motion.div>
  );
}

const JOURNEY = [
  { year: "2024", title: "OUTERSPACE BEGINS", desc: "The first signal." },
  { year: "2025", title: "TECHNOVILLA", desc: "Technology, culture, music, and community collide.", poster: "/asset/techno.png" },
  { year: "2025", title: "P-POP", desc: "Pop culture reimagined through immersive experiences.", poster: "/asset/ppop.png" },
  { year: "2026", title: "SUMMER '16", desc: "A seasonal flagship experience built around unforgettable nights.", poster: "/asset/summer.png" },
  { year: "FUTURE", title: "OUTERSPACE EXPANDS", desc: "Mumbai → NCR · The story is only beginning." },
];

const FINALE_PARTICLES = [
  { id: 0, x: 12, y: 18, size: 1.5, duration: 18, delay: 0 },
  { id: 1, x: 88, y: 22, size: 2, duration: 22, delay: 3 },
  { id: 2, x: 50, y: 85, size: 1, duration: 20, delay: 1 },
  { id: 3, x: 25, y: 60, size: 1.8, duration: 16, delay: 5 },
  { id: 4, x: 75, y: 45, size: 1.2, duration: 24, delay: 2 },
  { id: 5, x: 65, y: 15, size: 1, duration: 19, delay: 7 },
  { id: 6, x: 35, y: 75, size: 1.5, duration: 21, delay: 4 },
  { id: 7, x: 80, y: 70, size: 1.3, duration: 17, delay: 6 },
  { id: 8, x: 45, y: 30, size: 1, duration: 23, delay: 1 },
  { id: 9, x: 18, y: 80, size: 1.6, duration: 15, delay: 8 },
  { id: 10, x: 92, y: 55, size: 1.2, duration: 20, delay: 2 },
  { id: 11, x: 55, y: 50, size: 1.8, duration: 18, delay: 5 },
];

const SCROLL_SECTIONS = [
  { id: "hero", label: "HERO" },
  { id: "cities", label: "CITIES" },
  { id: "events", label: "EVENTS" },
  { id: "journey", label: "JOURNEY" },
  { id: "moments", label: "MOMENTS" },
  { id: "footer", label: "FOOTER" },
];

const GRID_PATTERNS = [
  { col: "col-span-2", row: "row-span-2", aspect: "aspect-[3/4]" },
  { col: "col-span-1", row: "row-span-1", aspect: "aspect-square" },
  { col: "col-span-1", row: "row-span-1", aspect: "aspect-[4/5]" },
  { col: "col-span-2", row: "row-span-1", aspect: "aspect-[3/2]" },
  { col: "col-span-1", row: "row-span-1", aspect: "aspect-[3/4]" },
  { col: "col-span-1", row: "row-span-2", aspect: "aspect-[2/3]" },
  { col: "col-span-2", row: "row-span-1", aspect: "aspect-[2/1]" },
  { col: "col-span-1", row: "row-span-1", aspect: "aspect-[4/5]" },
  { col: "col-span-2", row: "row-span-1", aspect: "aspect-[5/3]" },
  { col: "col-span-1", row: "row-span-1", aspect: "aspect-[3/4]" },
  { col: "col-span-2", row: "row-span-1", aspect: "aspect-[3/2]" },
  { col: "col-span-2", row: "row-span-2", aspect: "aspect-[4/5]" },
];

function CinematicModal({
  poster,
  data,
  overlayRef,
  onClose,
}: {
  poster: string;
  data: EventModal;
  overlayRef: React.RefObject<HTMLDivElement | null>;
  onClose: () => void;
}) {
  return (
    <>
      <style>{`
        @keyframes backdrop-fade { from { opacity: 0 } to { opacity: 1 } }
        @keyframes modal-enter { from { opacity: 0; transform: scale(0.98) } to { opacity: 1; transform: scale(1) } }
        @keyframes fade-in { from { opacity: 0 } to { opacity: 1 } }
        .modal-backdrop { animation: backdrop-fade 0.6s ease-out; }
        .modal-content { animation: modal-enter 0.4s ease-out; }
        .fade-in-1 { animation: fade-in 0.5s ease-out 0.1s both; }
        .fade-in-2 { animation: fade-in 0.5s ease-out 0.25s both; }
        .fade-in-3 { animation: fade-in 0.5s ease-out 0.4s both; }
      `}</style>
      <div
        ref={overlayRef}
        onClick={(e) => {
          if (e.target === overlayRef.current) onClose();
        }}
        className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/80 md:p-4"
        role="dialog"
        aria-modal="true"
        aria-label={data.title}
        style={{ backfaceVisibility: "hidden", transform: "translateZ(0)" }}
      >
        <div className="relative h-full md:h-[85vh] w-full max-w-[1400px]">
          <div className="modal-content absolute inset-0 overflow-y-auto md:rounded-[40px] border-0 md:border border-zinc-800 bg-black shadow-[0_0_80px_rgba(255,255,255,0.04)]"
            style={{ willChange: "transform", backfaceVisibility: "hidden" }}
          >
            <div className="relative">
              <div
                className="pointer-events-none absolute inset-0 md:rounded-[40px] overflow-hidden"
                style={{ zIndex: 0, backfaceVisibility: "hidden", transform: "translateZ(0)" }}
              >
                <Image
                  src={poster}
                  alt=""
                  aria-hidden="true"
                  fill
                  sizes="50vw"
                  loading="lazy"
                  className="object-cover"
                  style={{ filter: "blur(20px)", transform: "scale(1.1)" }}
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to bottom, rgba(0,0,0,.55), rgba(0,0,0,.75), rgba(0,0,0,.9))",
                  }}
                />
              </div>

              <div className="relative z-10 flex max-md:min-h-0 min-h-screen md:min-h-[85vh] flex-col justify-between max-md:p-4 p-6 sm:p-14 lg:p-20">
            <button
              onClick={onClose}
              autoFocus
              data-cursor="button"
              aria-label="Close modal"
              className="fade-in-1 absolute right-8 top-8 z-20 text-sm tracking-[0.2em] text-zinc-500 transition-colors hover:text-white active:scale-95"
            >
              CLOSE
            </button>

            <div className="fade-in-1 max-md:pt-6 pt-12 lg:pt-20">
              <p className="mb-4 text-xs tracking-[0.3em] text-zinc-500">
                {data.subtitle}
              </p>
              <h2
                className="font-black leading-none tracking-[-0.02em] max-md:text-[clamp(2.5rem,10vw,4.5rem)] text-[clamp(4.5rem,12vw,10rem)]"
                style={{
                  textShadow: "0 0 60px rgba(255,255,255,0.08)",
                }}
              >
                {data.title}
              </h2>
            </div>

            <div className="fade-in-2 max-md:space-y-6 space-y-10 md:space-y-14">
              <div>
                <p className="max-w-[700px] text-sm leading-relaxed tracking-wider text-zinc-400 sm:text-base">
                  {data.description}
                </p>
              </div>

              <div className="h-px w-full bg-gradient-to-r from-white/[0.06] via-white/[0.08] to-white/[0.06]" />

              <div className="flex flex-col gap-4 md:gap-6 sm:flex-row">
                {data.tiers.map((tier, i) => (
                  <div
                    key={tier.name}
                    className="group flex flex-1 flex-col rounded-3xl border border-white/10 bg-white/[0.04] max-md:p-4 p-6 md:p-8 backdrop-blur-md transition-all duration-300 md:hover:scale-[1.03] md:hover:-translate-y-1.5 md:hover:border-white/30 md:hover:bg-white/[0.08]"
                    style={{ backfaceVisibility: "hidden" }}
                  >
                    <p className="text-[10px] tracking-[0.25em] text-zinc-500">
                      {tier.name === "GENERAL ACCESS"
                        ? "STANDARD"
                        : tier.name === "VIP ACCESS"
                          ? "PREMIUM"
                          : "EXCLUSIVE"}
                    </p>
                    <h3 className="mt-3 text-base font-semibold tracking-[0.04em] text-white">
                      {tier.name}
                    </h3>
                    <p className="mt-6 text-3xl font-bold tracking-tight text-white">
                      {tier.price}
                    </p>
                    {tier.perks && (
                      <ul className="mt-8 space-y-3">
                        {tier.perks.map((perk) => (
                          <li
                            key={perk}
                            className="text-sm tracking-wider text-zinc-400"
                          >
                            {perk}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>

              <div className="h-px w-full bg-gradient-to-r from-white/[0.06] via-white/[0.08] to-white/[0.06]" />
            </div>

            <div className="fade-in-3 flex justify-center pb-6 pt-6 lg:pt-12">
              <MagneticWrap>
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  data-cursor="button"
                  className="rounded-full border border-white/80 px-16 py-4 text-sm tracking-[0.2em] text-white transition-colors duration-300 hover:bg-white hover:text-black"
                >
                {data.button}
                </motion.button>
              </MagneticWrap>
            </div>
          </div>
          </div>
        </div>
      </div>
      </div>
    </>
  );
}

function Modal({
  event,
  onClose,
}: {
  event: EventItem | null;
  onClose: () => void;
}) {
  const overlayRef = useRef<HTMLDivElement>(null);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (!event) return;
    const scrollY = window.scrollY;
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
      window.scrollTo(0, scrollY);
    };
  }, [event, handleKeyDown]);

  if (!event) return null;

  const { modal, image } = event;

  if (image) {
    return (
      <CinematicModal
        poster={image}
        data={modal}
        overlayRef={overlayRef}
        onClose={onClose}
      />
  );
}

  return (
    <>
      <style>{`
        @keyframes backdrop-fade { from { opacity: 0 } to { opacity: 1 } }
        @keyframes modal-enter { from { opacity: 0; transform: scale(0.98) } to { opacity: 1; transform: scale(1) } }
        @keyframes fade-in { from { opacity: 0 } to { opacity: 1 } }
        .modal-backdrop { animation: backdrop-fade 0.6s ease-out; }
        .modal-content { animation: modal-enter 0.4s ease-out; }
        .fade-in-1 { animation: fade-in 0.5s ease-out 0.1s both; }
        .fade-in-2 { animation: fade-in 0.5s ease-out 0.25s both; }
        .fade-in-3 { animation: fade-in 0.5s ease-out 0.4s both; }
      `}</style>
    <div
      ref={overlayRef}
      onClick={(e) => {
        if (e.target === overlayRef.current) onClose();
      }}
      className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/80 md:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={modal.title}
    >
      <div className="modal-content relative h-full md:max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-none md:rounded-3xl border-0 md:border border-zinc-800 bg-black max-md:p-4 p-8 md:p-16 shadow-[0_0_60px_rgba(255,255,255,0.03)]">
        <button
          onClick={onClose}
          autoFocus
          data-cursor="button"
          aria-label="Close modal"
          className="fade-in-1 absolute right-6 top-6 z-10 text-sm tracking-[0.2em] text-zinc-500 transition-colors hover:text-white active:scale-95"
        >
          CLOSE
        </button>

        <div className="relative z-10">
          <div className="fade-in-1">
            <div className="mb-3 text-xs tracking-[0.3em] text-zinc-600">
              {modal.subtitle}
            </div>
            <h2 className="text-4xl font-bold tracking-[-0.02em] sm:text-5xl md:text-6xl">
              {modal.title}
            </h2>
          </div>

          <div className="fade-in-2 mt-8 space-y-10 md:space-y-14">
            <div>
              <p className="max-w-2xl text-sm leading-relaxed tracking-wider text-zinc-400">
                {modal.description}
              </p>
            </div>

            <div className="h-px w-full bg-gradient-to-r from-white/[0.06] via-white/[0.08] to-white/[0.06]" />

            <div className="space-y-6">
              {modal.tiers.map((tier) => (
                <div
                  key={tier.name}
                  className="rounded-3xl border border-zinc-800 bg-white/[0.02] p-8 transition-all duration-300 md:hover:scale-[1.03] md:hover:-translate-y-1.5 md:hover:border-zinc-500 md:hover:bg-white/[0.06]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs tracking-[0.3em] text-zinc-600">
                        {tier.name === "GENERAL ACCESS"
                          ? "STANDARD"
                          : tier.name === "VIP ACCESS"
                            ? "PREMIUM"
                            : "EXCLUSIVE"}
                      </p>
                      <h3 className="mt-2 text-lg font-semibold tracking-[0.04em]">
                        {tier.name}
                      </h3>
                    </div>
                    <p className="text-2xl font-bold tracking-tight">{tier.price}</p>
                  </div>
                  {tier.perks && (
                    <ul className="mt-8 space-y-3">
                      {tier.perks.map((perk) => (
                        <li
                          key={perk}
                          className="text-sm tracking-wider text-zinc-400"
                        >
                          {perk}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>

            <div className="h-px w-full bg-gradient-to-r from-white/[0.06] via-white/[0.08] to-white/[0.06]" />
          </div>

          <div className="fade-in-3 mt-10">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              data-cursor="button"
              className="w-full rounded-full border border-white/80 px-10 py-4 text-sm tracking-[0.2em] transition-colors duration-300 hover:bg-white hover:text-black"
            >
              {modal.button}
            </motion.button>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}

const NAV_ITEMS = [
  { id: "hero", label: "OUTERSPACE" },
  { id: "cities", label: "CITIES" },
  { id: "events", label: "EVENTS" },
  { id: "journey", label: "JOURNEY" },
  { id: "moments", label: "MOMENTS" },
  { id: "footer", label: "CONTACT" },
];

function Navbar({ visible }: { visible: boolean }) {
  const [activeSection, setActiveSection] = useState("hero");
  const visibleRef = useRef(new Map<string, boolean>());

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibleRef.current.set(entry.target.id, entry.isIntersecting);
        });

        for (const { id } of NAV_ITEMS) {
          if (visibleRef.current.get(id)) {
            setActiveSection(id);
            return;
          }
        }
      },
      { threshold: 0, rootMargin: "-100px 0px -35% 0px" }
    );

    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={visible ? { y: 0, opacity: 1 } : { y: -80, opacity: 0 }}
      transition={{ duration: 0.5, ease: easing }}
      className="fixed left-1/2 top-4 md:top-6 z-40 -translate-x-1/2 max-w-[95vw] md:max-w-none"
    >
      <div className="flex items-center gap-5 md:gap-8 rounded-full border border-white/[0.06] bg-white/[0.03] px-5 md:px-8 py-2.5 md:py-3 shadow-[0_0_40px_rgba(255,255,255,0.03)] backdrop-blur-2xl overflow-x-auto scrollbar-hide">
        {NAV_ITEMS.map((item) => (
          <MagneticWrap key={item.id}>
            <button
              onClick={() => scrollTo(item.id)}
              data-cursor="button"
              className={`text-xs tracking-[0.2em] whitespace-nowrap transition-all duration-300 ${
                activeSection === item.id
                  ? "text-white"
                  : "text-white/45 hover:text-white/80"
              }`}
              style={
                activeSection === item.id
                  ? { textShadow: "0 0 12px rgba(255,255,255,0.35)" }
                  : undefined
              }
            >
              {item.label}
            </button>
          </MagneticWrap>
        ))}
      </div>
    </motion.nav>
  );
}

const MOBILE_NAV_ITEMS = [
  { id: "cities", label: "CITIES" },
  { id: "events", label: "EVENTS" },
  { id: "journey", label: "JOURNEY" },
  { id: "moments", label: "MOMENTS" },
];

function MobileNav() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("cities");
  const visibleRef = useRef(new Map<string, boolean>());

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibleRef.current.set(entry.target.id, entry.isIntersecting);
        });
        for (const { id } of MOBILE_NAV_ITEMS) {
          if (visibleRef.current.get(id)) {
            setActiveSection(id);
            return;
          }
        }
      },
      { threshold: 0, rootMargin: "-100px 0px -35% 0px" }
    );
    MOBILE_NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top, behavior: "smooth" });
    }
    setOpen(false);
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className={`md:hidden fixed top-4 right-4 z-50 flex size-10 items-center justify-center rounded-full border border-white/[0.06] bg-white/[0.03] backdrop-blur-2xl transition-opacity duration-300 ${open ? "pointer-events-none opacity-0" : "opacity-100"}`}
        aria-label="Open menu"
      >
        <svg width="18" height="14" viewBox="0 0 18 14" fill="none" xmlns="http://www.w3.org/2000/svg">
          <line x1="1" y1="1" x2="17" y2="1" stroke="white" strokeWidth="2" strokeLinecap="round"/>
          <line x1="1" y1="7" x2="17" y2="7" stroke="white" strokeWidth="2" strokeLinecap="round"/>
          <line x1="1" y1="13" x2="17" y2="13" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(20px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            transition={{ duration: 0.35, ease: easing }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-6 bg-black/60 backdrop-blur-2xl border border-white/[0.06] shadow-[0_0_40px_rgba(255,255,255,0.03)]"
          >
            <button
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 flex size-10 items-center justify-center rounded-full border border-white/[0.06] bg-white/[0.03] backdrop-blur-2xl"
              aria-label="Close menu"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <line x1="1" y1="1" x2="15" y2="15" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                <line x1="15" y1="1" x2="1" y2="15" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>

            {MOBILE_NAV_ITEMS.map((item, i) => (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 24 }}
                transition={{ duration: 0.4, ease: easing, delay: i * 0.08 }}
                onClick={() => scrollTo(item.id)}
                className="text-xl sm:text-2xl tracking-[0.15em] transition-all duration-300"
                style={
                  activeSection === item.id
                    ? { color: "#fff", textShadow: "0 0 12px rgba(255,255,255,0.35)" }
                    : { color: "rgba(255,255,255,0.65)" }
                }
              >
                {item.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Glow({
  className,
  size = 600,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <div
      className={`pointer-events-none absolute ${className}`}
      style={{
        width: size,
        height: size,
        background:
          "radial-gradient(circle, rgba(255,255,255,0.04) 0%, transparent 70%)",
      }}
    />
  );
}

function CustomCursor({ cityText }: { cityText: string }) {
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  useEffect(() => {
    setIsTouchDevice("ontouchstart" in window || navigator.maxTouchPoints > 0);
  }, []);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const cursorOpacity = useMotionValue(0);

  const haloX = useSpring(mouseX, { stiffness: 300, damping: 40, mass: 0.2 });
  const haloY = useSpring(mouseY, { stiffness: 300, damping: 40, mass: 0.2 });

  const magnetX = useMotionValue(0);
  const magnetY = useMotionValue(0);
  const smoothMagnetX = useSpring(magnetX, { stiffness: 400, damping: 35 });
  const smoothMagnetY = useSpring(magnetY, { stiffness: 400, damping: 35 });

  const haloSize = useMotionValue(60);
  const haloOpacity = useMotionValue(0.08);
  const smoothHaloSize = useSpring(haloSize, { stiffness: 300, damping: 25 });
  const smoothHaloOpacity = useSpring(haloOpacity, { stiffness: 300, damping: 25 });

  const hoverTarget = useRef<string | null>(null);
  const magnetElement = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (isTouchDevice) return;
    document.body.style.cursor = "none";

    const onMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      cursorOpacity.set(1);

      if (magnetElement.current) {
        const rect = magnetElement.current.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = cx - e.clientX;
        const dy = cy - e.clientY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const maxDist = 250;
        const pull = Math.max(0, 1 - dist / maxDist) * 0.15;
        magnetX.set(dx * pull);
        magnetY.set(dy * pull);
      }
    };

    const onMouseLeave = () => cursorOpacity.set(0);
    const onMouseEnter = () => cursorOpacity.set(1);

    const onMouseOver = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest(
        "[data-cursor]"
      ) as HTMLElement | null;
      const type = el?.getAttribute("data-cursor") ?? null;
      if (type === hoverTarget.current) return;
      hoverTarget.current = type;

      magnetElement.current = null;

      if (!type) {
        haloSize.set(60);
        haloOpacity.set(0.08);
        magnetX.set(0);
        magnetY.set(0);
      } else if (type === "button") {
        haloSize.set(100);
        haloOpacity.set(0.15);
        if (el?.hasAttribute("data-magnetic")) {
          magnetElement.current = el;
        }
      } else if (type === "event-card") {
        haloSize.set(120);
        haloOpacity.set(0.12);
        if (el?.hasAttribute("data-magnetic")) {
          magnetElement.current = el;
        }
      } else if (type === "city-card") {
        haloSize.set(130);
        haloOpacity.set(0.12);
        if (el?.hasAttribute("data-magnetic")) {
          magnetElement.current = el;
        }
      }
    };

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);
    document.addEventListener("mouseover", onMouseOver);

    return () => {
      document.body.style.cursor = "";
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
      document.removeEventListener("mouseover", onMouseOver);
    };
  }, []);

  if (isTouchDevice) return null;

  return (
    <>
      <style>{`
        *, *::before, *::after { cursor: none !important; }
      `}</style>

      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[60]"
        style={{
          x: haloX,
          y: haloY,
          translateX: smoothMagnetX,
          translateY: smoothMagnetY,
          opacity: cursorOpacity,
        }}
      >
        <motion.div
          className="absolute rounded-full -translate-x-1/2 -translate-y-1/2"
          style={{
            width: smoothHaloSize,
            height: smoothHaloSize,
            background:
              "radial-gradient(circle at center, rgba(255,255,255,0.5) 0%, rgba(255,255,255,0) 70%)",
            opacity: smoothHaloOpacity,
          }}
        />
      </motion.div>

      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[61]"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: smoothMagnetX,
          translateY: smoothMagnetY,
          opacity: cursorOpacity,
        }}
      >
        <div
          className="absolute rounded-full bg-white -translate-x-1/2 -translate-y-1/2"
          style={{ width: 2, height: 2 }}
        />
        {cityText && (
          <motion.span
            initial={{ opacity: 0, x: -4 }}
            animate={{ opacity: 1, x: 0 }}
            className="absolute left-5 top-1/2 -translate-y-1/2 text-[11px] tracking-[0.25em] text-white/70 whitespace-nowrap"
          >
            ENTER {cityText}
          </motion.span>
        )}
      </motion.div>
    </>
  );
}

function EntryPortal({ onEnter }: { onEnter: () => void }) {
  const [phase, setPhase] = useState<
    "hidden" | "ring" | "title" | "tagline" | "cta" | "exiting"
  >("hidden");

  const [exitPhase, setExitPhase] = useState<
    "idle" | "expand-ring" | "fade-black" | "done"
  >("idle");

  /* MOBILE: skip initial hidden state — show ring immediately */
  useEffect(() => {
    if ("ontouchstart" in window || navigator.maxTouchPoints > 0) {
      setPhase("ring");
    }
  }, []);

  useEffect(() => {
    console.log({
      phase,
      exitPhase,
      showEntry: true,
      mounted: document.querySelector(".fixed.inset-0.z-50") !== null,
    });
  });

  useEffect(() => {
    const scrollY = window.scrollY;
    document.body.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = "100%";
    return () => {
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
      window.scrollTo(0, scrollY);
    };
  }, []);

  useEffect(() => {
    if (phase === "exiting") return;
    const next: Record<string, string> = {
      hidden: "ring",
      ring: "title",
      title: "tagline",
      tagline: "cta",
    };
    const delays: Record<string, number> = {
      hidden: 1000,
      ring: 2800,
      title: 1900,
      tagline: 1700,
    };
    const target = next[phase];
    if (!target) return;
    const timer = setTimeout(
      () => setPhase(target as typeof phase),
      delays[phase]
    );
    return () => clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    if (phase !== "exiting") return;
    const t1 = setTimeout(() => setExitPhase("expand-ring"), 400);
    const t2 = setTimeout(() => setExitPhase("fade-black"), 1800);
    const t3 = setTimeout(() => setExitPhase("done"), 2000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [phase]);

  useEffect(() => {
    if (exitPhase === "done") {
      onEnter();
    }
  }, [exitPhase, onEnter]);

  /* Auto-dismiss CTA after 30s of inactivity */
  useEffect(() => {
    if (phase !== "cta") return;
    const t = setTimeout(() => setPhase("exiting"), 30000);
    return () => clearTimeout(t);
  }, [phase]);

  const handleEnter = () => setPhase("exiting");

  const showRing =
    phase === "ring" ||
    phase === "title" ||
    phase === "tagline" ||
    phase === "cta";
  const showTitle =
    phase === "title" || phase === "tagline" || phase === "cta";
  const showTagline = phase === "tagline" || phase === "cta";
  const showCTA = phase === "cta";
  const isExiting = phase === "exiting";

  return (
    <motion.div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center ${
        exitPhase === "fade-black" || exitPhase === "done"
          ? "bg-black"
          : "bg-gradient-to-b from-[#0a0a0a] via-black to-[#0a0a0a]"
      }`}
      style={{ originX: 0.5, originY: 0.5 }}
      animate={
        exitPhase === "expand-ring" || exitPhase === "fade-black" || exitPhase === "done"
          ? { opacity: 0, scale: 1.15, transition: { duration: 1.4, ease: easing } }
          : { opacity: 1, scale: 1 }
      }
    >
      {/* — Vignette overlay — */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(0,0,0,0.6)_100%)]" />

      {/* — Volumetric light layers — */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className={`hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[700px] w-[700px] rounded-full transition-opacity duration-[2000ms] ${
            isExiting ? "opacity-0" : showRing ? "opacity-100" : "opacity-0"
          }`}
          style={{
            background:
              "radial-gradient(circle, rgba(255,255,255,0.035) 0%, transparent 70%)",
          }}
        />
        <div
          className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[250px] w-[250px] sm:h-[350px] sm:w-[350px] rounded-full transition-opacity duration-[2000ms] ${
            isExiting ? "opacity-0" : showRing ? "opacity-100" : "opacity-0"
          }`}
          style={{
            background:
              "radial-gradient(circle, rgba(255,255,255,0.06) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* — Central content — */}
      <div className="relative flex flex-col items-center">
        {/* — Ring — */}
        {(phase !== "hidden" || exitPhase !== "idle") && (
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={
              exitPhase === "expand-ring" || exitPhase === "fade-black" || exitPhase === "done"
                ? {
                    scale: 40,
                    filter: "blur(3px) brightness(1.4)",
                    transition: {
                      scale: { duration: 1.4, ease: easing },
                      filter: { duration: 1.4, ease: easing },
                    },
                  }
                : showRing
                  ? {
                      opacity: 1,
                      scale: 1,
                      transition: {
                        opacity: { duration: 1.5, ease: easing },
                        scale: { duration: 2, ease: easing },
                      },
                    }
                  : { opacity: 1, scale: 1 }
            }
            style={{ originX: 0.5, originY: 0.5 }}
          >
            <Image
              src="/logos/ring-logo.png"
              alt=""
              width={220}
              height={220}
              priority
              sizes="(max-width: 768px) 170px, 220px"
              className="w-[100px] h-[100px] md:w-[220px] md:h-[220px] drop-shadow-[0_0_50px_rgba(255,255,255,0.08)] max-md:w-[170px] max-md:h-[170px] max-md:-mt-16 max-md:mb-10 max-md:drop-shadow-[0_0_80px_rgba(255,255,255,0.15)]"
            />
          </motion.div>
        )}

        {/* — Title: OUTERSPACE — */}
        <motion.h1
          className="relative z-10 -mt-8 text-4xl md:text-[clamp(4.5rem,12vw,9rem)] font-thin leading-none tracking-[0.35em] text-white"
          initial={{ opacity: 0 }}
          animate={
            isExiting
              ? { opacity: 0, transition: { duration: 0.4, ease: easing } }
              : { opacity: showTitle ? 1 : 0, transition: { duration: 1.2, ease: easing } }
          }
          style={{
            opacity: 0,
            textShadow:
              "0 0 40px rgba(255,255,255,0.06), 0 0 120px rgba(255,255,255,0.03)",
          }}
        >
          OUTERSPACE
        </motion.h1>

        {/* — Tagline — */}
        <motion.p
          className="relative z-10 mt-8 text-lg leading-relaxed tracking-[0.3em] text-zinc-500 sm:text-xl self-center max-w-[90vw] md:max-w-none max-md:text-sm max-md:leading-snug max-md:tracking-[0.25em]"
          initial={{ opacity: 0 }}
          animate={
            isExiting
              ? { opacity: 0, transition: { duration: 0.4, ease: easing } }
              : { opacity: showTagline ? 1 : 0, transition: { duration: 1, ease: easing } }
          }
          style={{ opacity: 0 }}
        >
          NOT AN EVENT.
          <br />
          AN EXPERIENCE.
        </motion.p>

        {/* — CTA — */}
        <motion.button
          onClick={handleEnter}
          className="group relative z-10 mt-10 md:mt-14 overflow-hidden rounded-full border border-white/15 px-8 md:px-24 py-4 md:py-5 text-sm tracking-[0.3em] backdrop-blur-none md:backdrop-blur-md transition-all duration-700 hover:border-white/30 hover:shadow-[0_0_30px_rgba(255,255,255,0.05)] w-[85vw] md:w-auto max-w-[400px] max-md:px-6 max-md:py-3 max-md:text-xs max-md:mt-8"
          initial={{ opacity: 0 }}
          animate={
            isExiting
              ? { opacity: 0, transition: { duration: 0.4, ease: easing } }
              : { opacity: showCTA ? 1 : 0, transition: { duration: 1, ease: easing } }
          }
          style={{ opacity: 0 }}
        >
          <div className="pointer-events-none absolute inset-0 rounded-full bg-white/[0.03] transition-opacity duration-700 group-hover:opacity-100" />
          <span className="relative z-10">ENTER THE WORLD</span>
        </motion.button>
      </div>
    </motion.div>
  );
}

function CityCard({
  city,
  onCityClick,
  onCityHover,
  onCityLeave,
  hoveredCity,
}: {
  city: City;
  onCityClick: (cityName: string) => void;
  onCityHover: (cityName: string) => void;
  onCityLeave: () => void;
  hoveredCity: string;
}) {
  const isTouchDevice = useRef(false);
  useEffect(() => {
    isTouchDevice.current = "ontouchstart" in window || navigator.maxTouchPoints > 0;
  }, []);

  const parallaxX = useMotionValue(0);
  const parallaxY = useMotionValue(0);
  const parallaxSpringX = useSpring(parallaxX, { stiffness: 200, damping: 20 });
  const parallaxSpringY = useSpring(parallaxY, { stiffness: 200, damping: 20 });
  const magneticX = useMotionValue(0);
  const magneticY = useMotionValue(0);
  const magneticScale = useMotionValue(1);
  const magneticSpringX = useSpring(magneticX, { stiffness: 200, damping: 16, mass: 0.5 });
  const magneticSpringY = useSpring(magneticY, { stiffness: 200, damping: 16, mass: 0.5 });
  const magneticSpringScale = useSpring(magneticScale, { stiffness: 300, damping: 20 });

  return (
    <motion.button
      onClick={() => onCityClick(city.name)}
      onMouseEnter={() => onCityHover(city.name.toUpperCase())}
      onMouseLeave={() => {
        onCityLeave();
        parallaxX.set(0);
        parallaxY.set(0);
        magneticX.set(0);
        magneticY.set(0);
        magneticScale.set(1);
      }}
      onMouseMove={(e) => {
        if (isTouchDevice.current) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        parallaxX.set(((e.clientX - cx) / (rect.width / 2)) * 12);
        parallaxY.set(((e.clientY - cy) / (rect.height / 2)) * 12);
        magneticX.set(((e.clientX - cx) / (rect.width / 2)) * 8);
        magneticY.set(((e.clientY - cy) / (rect.height / 2)) * 8);
        magneticScale.set(1.02);
      }}
      data-cursor="city-card"
      data-magnetic
      className="city-card group relative flex-1 max-md:min-h-[25vh] max-md:mx-4 min-h-[50vh] md:min-h-[70vh] rounded-[32px] overflow-hidden text-left border border-white/[0.04]"
      animate={{
        opacity: !hoveredCity || hoveredCity === city.name.toUpperCase() ? 1 : 0.55,
      }}
      transition={{ duration: 0.5, ease: easing }}
      style={{ x: magneticSpringX, y: magneticSpringY, scale: magneticSpringScale }}
    >
      <motion.div
        className="absolute -inset-4"
        style={{ x: parallaxSpringX, y: parallaxSpringY }}
      >
        <Image
          src={city.image}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover scale-105 transition-all duration-700 ease-out md:group-hover:scale-[1.12]"
          style={{ filter: "brightness(0.35) saturate(0.7) contrast(1.1)" }}
          draggable={false}
        />
      </motion.div>

      <div className="absolute inset-0 bg-black/[0.65] transition-all duration-700 ease-out md:group-hover:bg-black/[0.40]" />
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-all duration-700 ease-out md:group-hover:opacity-100 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.04),transparent_60%)]" />
      <div className="absolute inset-0 rounded-[32px] ring-1 ring-inset ring-white/0 transition-all duration-500 md:group-hover:ring-white/[0.08] md:group-hover:shadow-[0_0_80px_rgba(255,255,255,0.05)]" />

      <div className="absolute -inset-20 bg-white/[0.008] rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 flex flex-col justify-between h-full max-md:p-5 p-8 md:p-16 transition-transform duration-500 md:group-hover:-translate-y-1">
        <div>
          <span className="text-[10px] tracking-[0.3em] text-zinc-500">
            {city.badge}
          </span>
        </div>

        <div>
          <h3 className="max-md:text-3xl text-5xl sm:text-6xl md:text-7xl font-bold tracking-[0.06em] text-white leading-[0.95]">
            OUTERSPACE
            <br />
            {city.name}
          </h3>
        </div>

        <div className="space-y-6">
          <p className="max-md:text-xs text-sm leading-relaxed tracking-wider text-zinc-400 max-w-md opacity-100 md:opacity-0 md:translate-y-1 md:group-hover:opacity-100 md:group-hover:translate-y-0 transition-all duration-500">
            {city.subtitle}
          </p>
          <div className="opacity-100 md:opacity-0 md:translate-y-1 md:group-hover:opacity-100 md:group-hover:translate-y-0 transition-all duration-700">
            <span className="text-xs tracking-[0.2em] text-zinc-400 transition-colors duration-500 md:group-hover:text-white">
              ENTER {city.name.toUpperCase()} →
            </span>
          </div>
        </div>
      </div>
    </motion.button>
  );
}

export default function Home() {
  const citiesRef = useRef<HTMLElement>(null);
  const eventsRef = useRef<HTMLElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const journeyRef = useRef<HTMLElement>(null);
  const isTouchDevice = useRef(false);

  useEffect(() => {
    isTouchDevice.current = "ontouchstart" in window || navigator.maxTouchPoints > 0;
  }, []);

  const [showEntry, setShowEntry] = useState(true);

  const [activeEvent, setActiveEvent] = useState<EventItem | null>(null);
  const [highlighted, setHighlighted] = useState<Set<number>>(new Set());
  const [mommentImages, setMommentImages] = useState<string[]>([]);
  const [activeGallerySrc, setActiveGallerySrc] = useState<string | null>(null);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState<number>(0);
  const [hoveredCity, setHoveredCity] = useState("");
  const [transitioningCity, setTransitioningCity] = useState<string | null>(null);
  const [navbarVisible, setNavbarVisible] = useState(false);

  /* Mobile optimised gallery */
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    if (window.innerWidth < 768) setIsMobile(true);
  }, []);

  /* Event card scroll-active tracking */
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [activeCardIdx, setActiveCardIdx] = useState<number | null>(null);
  const [revealedCards, setRevealedCards] = useState<Set<number>>(new Set());
  const eventsInView = useInView(eventsRef, { margin: "-100px", once: true });
  const [allRevealed, setAllRevealed] = useState(false);

  useEffect(() => {
    if (!eventsInView) return;
    events.forEach((_, i) => {
      setTimeout(() => setRevealedCards(prev => new Set([...prev, i])), i * 200);
    });
    const t = setTimeout(() => setAllRevealed(true), events.length * 200);
    return () => clearTimeout(t);
  }, [eventsInView]);

  useEffect(() => {
    if (!allRevealed) return;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const vh = window.innerHeight / 2;
        let min = Infinity;
        let idx: number | null = null;
        cardRefs.current.forEach((ref, i) => {
          if (!ref) return;
          const r = ref.getBoundingClientRect();
          const c = r.top + r.height / 2;
          const d = Math.abs(c - vh);
          if (d < min) { min = d; idx = i; }
        });
        setActiveCardIdx(idx);
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [allRevealed]);
  const [particles, setParticles] = useState<
    {
      id: number;
      x: number;
      y: number;
      size: number;
      driftY: number;
      driftX: number;
      duration: number;
      delay: number;
      baseOpacity: number;
    }[]
  >([]);

  useEffect(() => {
    const pts = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      driftY: Math.random() * 50 - 25,
      driftX: Math.random() * 20 - 10,
      duration: Math.random() * 6 + 5,
      delay: Math.random() * 4,
      baseOpacity: Math.random() * 0.3 + 0.1,
    }));
    setParticles(pts);
  }, []);

  useEffect(() => {
    setMommentImages(staticGalleryImages);
  }, []);

  /* Mobile fallback: force-clear blur on Moments heading if whileInView doesn't fire */
  useEffect(() => {
    if (!isMobile) return;
    const el = document.getElementById("moments");
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const heading = el.querySelector(".moments-heading");
            if (heading instanceof HTMLElement) {
              heading.style.filter = "";
            }
            observer.disconnect();
          }
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [isMobile]);

  const { scrollY, scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  useMotionValueEvent(scrollY, "change", (latest) => {
    const hero = heroRef.current;
    if (hero) {
      setNavbarVisible(latest > hero.offsetHeight * 0.6);
    }
  });

  /* ── Hero portal motion values ── */

  const mouseNormX = useMotionValue(0);
  const mouseNormY = useMotionValue(0);
  const ringFloatY = useMotionValue(0);
  const ringRotate = useMotionValue(0);

  useEffect(() => {
    let start = Date.now();
    let raf: number;
    const tick = () => {
      const t = (Date.now() - start) / 1000;
      ringFloatY.set(Math.sin(t * 0.7) * 9);
      ringRotate.set(Math.sin(t * 0.4) * 2);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const ringParallaxX = useTransform(mouseNormX, [-1, 1], [-18, 18]);
  const ringParallaxY = useTransform(mouseNormY, [-1, 1], [-18, 18]);
  const ringTotalX = ringParallaxX;
  const ringTotalY = useTransform(
    [ringFloatY, ringParallaxY],
    (values: number[]) => values[0] + values[1]
  );

  const headingParallaxX = useTransform(mouseNormX, [-1, 1], [-10, 10]);
  const headingParallaxY = useTransform(mouseNormY, [-1, 1], [-6, 6]);
  const subtitleParallaxX = useTransform(mouseNormX, [-1, 1], [-5, 5]);
  const subtitleParallaxY = useTransform(mouseNormY, [-1, 1], [-3, 3]);
  const ctaParallaxY = useTransform(mouseNormY, [-1, 1], [-2, 2]);

  function handleHeroMouseMove(e: React.MouseEvent) {
    if (isTouchDevice.current) return;
    mouseNormX.set((e.clientX / window.innerWidth) * 2 - 1);
    mouseNormY.set((e.clientY / window.innerHeight) * 2 - 1);
  }

  /* ── GSAP ScrollTrigger transitions ── */
  useEffect(() => {
    if (showEntry) return;
    gsap.registerPlugin(ScrollTrigger);

    /* Hero exit — cinematic narrative scroll-out */
    gsap.to(".hero-exit-ring", {
      scale: 0.35,
      opacity: 0,
      ease: "power2.out",
      scrollTrigger: {
        trigger: citiesRef.current,
        start: "top bottom",
        end: "top center",
        scrub: 1,
      },
    });
    gsap.to(".hero-exit-title", {
      opacity: 0,
      ease: "power2.out",
      scrollTrigger: {
        trigger: citiesRef.current,
        start: "top bottom",
        end: "top center",
        scrub: 1,
      },
    });
    gsap.to(".hero-exit-subtitle", {
      opacity: 0,
      ease: "power2.out",
      scrollTrigger: {
        trigger: citiesRef.current,
        start: "top bottom",
        end: "top center",
        scrub: 1,
      },
    });
    gsap.to(".hero-exit-cta", {
      opacity: 0,
      ease: "power2.out",
      scrollTrigger: {
        trigger: citiesRef.current,
        start: "top bottom",
        end: "top center",
        scrub: 1,
      },
    });
    gsap.to(".hero-exit-scroll", {
      opacity: 0,
      ease: "power2.out",
      scrollTrigger: {
        trigger: citiesRef.current,
        start: "top bottom",
        end: "top center",
        scrub: 1,
      },
    });
    gsap.to(".hero-exit-particles", {
      opacity: 0.15,
      ease: "power2.out",
      scrollTrigger: {
        trigger: citiesRef.current,
        start: "top bottom",
        end: "top center",
        scrub: 1,
      },
    });

    /* Cities entrance — narrative reveal */
    const citiesTl = gsap.timeline({
      scrollTrigger: {
        trigger: citiesRef.current,
        start: "top 85%",
        end: "top 45%",
        scrub: 1.2,
      },
    });
    citiesTl.fromTo(
      ".city-label",
      { opacity: 0 },
      { opacity: 1, duration: 0.5, ease: "power2.out" }
    );
    citiesTl.fromTo(
      ".city-heading-1",
      { opacity: 0, filter: "blur(8px)" },
      { opacity: 1, filter: "blur(0px)", duration: 0.7, ease: "power2.out" },
      "-=0.2"
    );
    citiesTl.fromTo(
      ".city-heading-2",
      { opacity: 0, filter: "blur(8px)" },
      { opacity: 1, filter: "blur(0px)", duration: 0.7, ease: "power2.out" },
      "+=0.5"
    );

    /* City cards entrance — slow emerge from darkness (y + scale only; FM owns opacity for hover) */
    gsap.fromTo(
      ".city-card",
      { y: 120, scale: 0.92 },
      { y: 0, scale: 1, duration: 1.5, ease: "power3.out", stagger: 0.3, scrollTrigger: { trigger: citiesRef.current, start: "top 75%", end: "top 20%", scrub: 2 } }
    );

    /* Cities exit / Events entrance */
    const eventsTl = gsap.timeline({
      scrollTrigger: {
        trigger: eventsRef.current,
        start: "top 85%",
        end: "top 30%",
        scrub: 1,
      },
    });
    eventsTl.to(".city-card", {
      scale: 0.92,
      duration: 0.5,
      ease: "power2.out",
    });
    eventsTl.fromTo(
      ".experiences-await",
      { opacity: 0, y: 30, scale: 0.92 },
      { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: "power2.out" },
      "-=0.2"
    );
    eventsTl.fromTo(
      ".events-label",
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
      "-=0.3"
    );
    eventsTl.fromTo(
      ".events-heading",
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
      "-=0.3"
    );

    /* Journey timeline — cinematic scroll narrative */
    if (journeyRef.current) {
      const progressLine = journeyRef.current.querySelector(".journey-progress-line");
      const items = journeyRef.current.querySelectorAll(".journey-item");

      gsap.fromTo(
        ".journey-title",
        { opacity: 0, filter: "blur(2px)" },
        { opacity: 1, filter: "blur(0px)", duration: 0.6, ease: "power2.out", scrollTrigger: { trigger: journeyRef.current, start: "top 80%", end: "top 50%", scrub: 1.2 } }
      );

      gsap.fromTo(
        ".journey-subtitle",
        { opacity: 0, filter: "blur(2px)" },
        { opacity: 1, filter: "blur(0px)", duration: 0.6, ease: "power2.out", scrollTrigger: { trigger: journeyRef.current, start: "top 80%", end: "top 50%", scrub: 1.2 } }
      );

      if (progressLine) {
        gsap.fromTo(
          progressLine,
          { scaleY: 0, transformOrigin: "top center" },
          { scaleY: 1, ease: "power2.out", scrollTrigger: { trigger: journeyRef.current, start: "top 70%", end: "bottom 10%", scrub: 1 } }
        );
      }

      items.forEach((item) => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
            end: "bottom 15%",
            scrub: 1.2,
          },
        });

        tl.fromTo(
          item,
          { opacity: 0.3, y: 80, filter: "blur(6px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.25, ease: "power2.out" },
          0
        );

        tl.to(
          item,
          { opacity: 0.35, filter: "blur(8px)", scale: 0.94, duration: 0.45, ease: "power2.in" },
          0.55
        );

        const nodeGlow = item.querySelector(".journey-node-glow");
        if (nodeGlow) {
          tl.fromTo(
            nodeGlow,
            { opacity: 0 },
            { opacity: 1, duration: 0.25 },
            0
          );
          tl.to(
            nodeGlow,
            { opacity: 0, duration: 0.45, ease: "power2.in" },
            0.55
          );
        }
      });
    }

    /* ── Premium section-to-section transitions ── */
    gsap.utils.toArray<HTMLElement>(".section-divider").forEach((divider) => {
      gsap.fromTo(
        divider,
        { scaleX: 0, transformOrigin: "center center", opacity: 0 },
        {
          scaleX: 1,
          opacity: 1,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: divider,
            start: "top bottom",
            end: "top 85%",
            scrub: 0.5,
          },
        }
      );
    });

    /* Watermark parallax — gentle depth shift */
    gsap.utils.toArray<HTMLElement>(".section-watermark").forEach((wm) => {
      const parent = wm.closest("section") || wm.parentElement?.closest("section");
      if (!parent) return;
      gsap.fromTo(
        wm,
        { y: -20 },
        {
          y: 20,
          ease: "none",
          scrollTrigger: {
            trigger: parent,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.5,
          },
        }
      );
    });

    /* Ambient glow fade at hero exit — radial light dims */
    gsap.to(".hero-glow-ambient", {
      opacity: 0.3,
      ease: "power2.out",
      scrollTrigger: {
        trigger: citiesRef.current,
        start: "top bottom",
        end: "top 30%",
        scrub: 0.5,
      },
    });

    /* Scroll velocity reactions — subtle momentum on sections */
    if (!("ontouchstart" in window || navigator.maxTouchPoints > 0)) {
      const velocitySections = [
        citiesRef.current,
        eventsRef.current,
        journeyRef.current,
        document.getElementById("moments"),
      ].filter(Boolean) as HTMLElement[];

      if (velocitySections.length > 0) {
        let lastY = 0;
        let vel = 0;

        const onTick = () => {
          const raw = window.scrollY - lastY;
          lastY = window.scrollY;
          vel += (raw - vel) * 0.12;
          if (Math.abs(vel) < 0.1) vel = 0;

          const absVel = Math.abs(vel);
          const y = Math.min(absVel * 0.3, 12) * Math.sign(vel);

          for (let i = 0; i < velocitySections.length; i++) {
            const el = velocitySections[i];
            if (y === 0) {
              el.style.transform = "";
            } else {
              el.style.transform = `translateY(${y.toFixed(1)}px)`;
            }
          }
        };

        gsap.ticker.add(onTick);
        ScrollTrigger.refresh();
        return () => {
          ScrollTrigger.getAll().forEach((st) => st.kill());
          gsap.ticker.remove(onTick);
          velocitySections.forEach((el) => { el.style.transform = ""; });
        };
      }
    }
    ScrollTrigger.refresh();
    return () => ScrollTrigger.getAll().forEach((st) => st.kill());
  }, [showEntry]);

  function scrollToEvents(city: string) {
    const indices = events.map((e, i) => (e.city === city ? i : -1)).filter(
      (i) => i !== -1
    );
    setHighlighted(new Set(indices));
    eventsRef.current?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => setHighlighted(new Set()), 3000);
  }

  function scrollToCities() {
    citiesRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="relative flex min-h-screen flex-col bg-black text-white overflow-x-hidden">

      <Glow className="-top-40 right-0" size={700} />
      <Glow className="-bottom-40 left-0" size={800} />

      {showEntry && (
        <EntryPortal onEnter={() => setShowEntry(false)} />
      )}

      {!showEntry && <CustomCursor cityText={hoveredCity} />}

      <Modal
        event={activeEvent}
        onClose={() => setActiveEvent(null)}
      />

      <div className="hidden md:block">
        <Navbar visible={navbarVisible} />
      </div>
      <div className="block md:hidden">
        <MobileNav />
      </div>

      <AnimatePresence>
        {activeGallerySrc && (
          <GalleryLightbox
            src={activeGallerySrc}
            images={mommentImages}
            currentIndex={activeGalleryIndex}
            onClose={() => {
              setActiveGallerySrc(null);
              setActiveGalleryIndex(0);
            }}
            onNavigate={(dir) => {
              const next = dir === "next" ? activeGalleryIndex + 1 : activeGalleryIndex - 1;
              if (next >= 0 && next < mommentImages.length) {
                setActiveGalleryIndex(next);
                setActiveGallerySrc(mommentImages[next]);
              }
            }}
          />
        )}
      </AnimatePresence>

      {/* HERO — portal */}
      <motion.section
        id="hero"
        ref={heroRef}
        onMouseMove={handleHeroMouseMove}
        className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden md:px-8 text-center"
      >
        {/* Deep background glow */}
        <Glow
          className="hero-glow-ambient left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          size={1200}
        />
        <Glow
          className="hero-glow-ambient left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          size={600}
        />

        {/* Ambient particles — generated client-only in useEffect */}
        {particles.length > 0 && (
          <div className="hero-exit-particles pointer-events-none absolute inset-0 overflow-hidden">
            {particles.map((p) => (
              <motion.div
                key={p.id}
                className="absolute rounded-full bg-white"
                style={{
                  left: `${p.x}%`,
                  top: `${p.y}%`,
                  width: p.size,
                  height: p.size,
                }}
                animate={{
                  y: [0, p.driftY, 0],
                  x: [0, p.driftX, 0],
                  opacity: [p.baseOpacity, p.baseOpacity + 0.3, p.baseOpacity],
                }}
                transition={{
                  duration: p.duration,
                  repeat: Infinity,
                  ease: easing,
                  delay: p.delay,
                }}
              />
            ))}
          </div>
        )}

        {/* Central content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: easing }}
          className="relative max-w-7xl"
        >
          {/* Ring logo — float + rotation + parallax */}
          <div className="hero-exit-ring">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, ease: easing }}
              style={{
                x: ringTotalX,
                y: ringTotalY,
                rotate: ringRotate,
              }}
            >
              <Image
                src="/logos/ring-logo.png"
                alt="Outerspace"
                width={240}
                height={240}
                priority
                sizes="(max-width: 768px) 180px, 360px"
                className="mx-auto w-[180px] h-[180px] md:w-[360px] md:h-[360px] drop-shadow-[0_0_60px_rgba(255,255,255,0.08)] max-md:w-[270px] max-md:h-[270px]"
              />
            </motion.div>
          </div>

          {/* Heading */}
          <div className="hero-exit-title">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: easing, delay: 0.3 }}
              style={{ x: headingParallaxX, y: headingParallaxY }}
              className="mt-6 text-[clamp(4rem,12vw,10rem)] max-md:text-[clamp(2rem,9vw,4rem)] font-bold leading-none tracking-[0.15em]"
            >
              OUTERSPACE
            </motion.h1>
          </div>

          {/* Subtitle */}
          <div className="hero-exit-subtitle">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: easing, delay: 0.5 }}
              style={{ x: subtitleParallaxX, y: subtitleParallaxY }}
              className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed tracking-[0.2em] text-zinc-500"
            >
              Not an event. An experience.
            </motion.p>
          </div>

          {/* CTA */}
          <div className="hero-exit-cta">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: easing, delay: 0.7 }}
              style={{ y: ctaParallaxY }}
              className="mt-12"
            >
              <motion.button
                onClick={scrollToCities}
                data-cursor="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="rounded-full border border-white/80 px-10 md:px-14 py-3.5 md:py-4 text-sm tracking-[0.2em] transition-shadow duration-500 hover:bg-white hover:text-black hover:shadow-[0_0_40px_rgba(255,255,255,0.2)]"
              >
                ENTER OUTERSPACE
              </motion.button>
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <div className="hero-exit-scroll">
          <motion.div
            className="absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3"
          >
            <span className="text-[10px] tracking-[0.3em] text-zinc-600">
              SCROLL
            </span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: easing,
              }}
              className="h-8 w-px bg-zinc-600"
            />
          </motion.div>
        </div>
      </motion.section>

      {/* SECTION DIVIDER */}
      <div className="section-divider relative mx-auto h-px w-3/4 bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />

      {/* CITIES — immersive destination panels */}
      <motion.section
        id="cities"
        ref={citiesRef}
        initial={{ opacity: 0, filter: "blur(10px)" }}
        whileInView={{ opacity: 1, filter: "blur(0px)" }}
        viewport={{ once: true, amount: 0.1, margin: "-50px" }}
        transition={{ duration: 1.2, ease: easing }}
        className="relative overflow-hidden px-4 md:px-8 py-24 md:py-48"
      >
        <Glow className="-left-60 top-1/2 -translate-y-1/2" size={700} />
        <Image
          src="/logos/ring-logo.png"
          alt=""
          width={380}
          height={380}
          loading="lazy"
          className="section-watermark pointer-events-none absolute left-1/2 top-[40%] -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] opacity-[0.06] object-contain select-none"
        />
        <div className="relative mx-auto max-w-7xl">
          <p className="city-label mb-6 text-center text-xs tracking-[0.3em] text-zinc-600">
            THE EXPERIENCE
          </p>
            <h2 className="mb-16 md:mb-24 text-center text-4xl font-bold tracking-[0.08em] sm:text-5xl">
              <span className="city-heading-1 block">TWO CITIES.</span>
              <span className="city-heading-2 block">ONE UNIVERSE.</span>
            </h2>
          <div className="flex flex-col gap-8 lg:flex-row">
            {cities.map((city) => (
              <CityCard
                key={city.id}
                city={city}
                onCityClick={(cityName) => {
                  setTransitioningCity(cityName);
                  setTimeout(() => {
                    scrollToEvents(cityName);
                    setTransitioningCity(null);
                  }, 1500);
                }}
                onCityHover={setHoveredCity}
                onCityLeave={() => setHoveredCity("")}
                hoveredCity={hoveredCity}
              />
            ))}
          </div>
        </div>
      </motion.section>

      {/* Cinematic city transition overlay */}
      <AnimatePresence>
        {transitioningCity && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: easing }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, filter: "blur(8px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.95, filter: "blur(8px)" }}
              transition={{ duration: 0.8, ease: easing, delay: 0.2 }}
              className="text-center"
            >
              <p className="text-[10px] tracking-[0.3em] text-zinc-500 mb-6">ENTERING</p>
              <h2 className="text-6xl sm:text-7xl font-bold tracking-[0.08em] text-white">
                OUTERSPACE
                <br />
                {transitioningCity}
              </h2>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="mt-8 h-px w-16 mx-auto bg-white/20"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SECTION DIVIDER */}
      <div className="section-divider relative mx-auto h-px w-3/4 bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />

      {/* EVENTS — immersive poster cards */}
      <motion.section
        id="events"
        ref={eventsRef}
        initial={{ opacity: 0, filter: "blur(10px)" }}
        whileInView={{ opacity: 1, filter: "blur(0px)" }}
        viewport={{ once: true, amount: 0.1, margin: "-50px" }}
        transition={{ duration: 1.2, ease: easing }}
        className="relative overflow-hidden px-4 md:px-8 py-24 md:py-48"
      >
        <Glow className="-right-60 top-1/2 -translate-y-1/2" size={700} />
        <div className="relative mx-auto max-w-7xl">
          <p className="experiences-await mb-8 text-center text-xs tracking-[0.3em] text-zinc-600">
            EXPERIENCES AWAIT
          </p>
          <p className="events-label mb-6 text-center text-xs tracking-[0.3em] text-zinc-600">
            CALENDAR
          </p>
          <h2 className="events-heading mb-16 md:mb-24 text-center text-4xl font-bold tracking-[0.08em] sm:text-5xl">
            UPCOMING EXPERIENCES
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
             {events.map((event, i) => {
               const isActive = activeCardIdx === i;
               const isTracking = allRevealed && activeCardIdx !== null;
               const posterFilter = highlighted.has(i)
                 ? "brightness(1.15) saturate(1.1) contrast(1.15)"
                 : isTracking
                   ? `brightness(${isActive ? 1 : 0.75}) saturate(${isActive ? 1.1 : 1.05}) contrast(${isActive ? 1.15 : 1.1})`
                   : "brightness(0.75) saturate(1.05) contrast(1.1)";
               return (
                 <motion.button
                   key={event.title}
                   ref={el => { cardRefs.current[i] = el; }}
                   initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
                   animate={highlighted.has(i)
                     ? { opacity: 1, scale: 1.02, filter: "blur(0px)" }
                     : revealedCards.has(i)
                       ? { opacity: 1, scale: 1, filter: "blur(0px)" }
                       : { opacity: 0, scale: 0.95, filter: "blur(10px)" }
                   }
                    transition={{ duration: 1.2, ease: easing }}
                   onClick={() => setActiveEvent(event)}
                   data-cursor="event-card"
                   data-magnetic
className={`event-card group relative min-h-[50vh] md:min-h-[65vh] w-full overflow-hidden rounded-[32px] text-left border outline-none max-md:min-h-[48vh] max-md:mx-4 focus-visible:ring-2 focus-visible:ring-white/30 focus-visible:ring-offset-2 focus-visible:ring-offset-black ${
                      highlighted.has(i)
                        ? "border-white shadow-[0_0_50px_rgba(255,255,255,0.1)]"
                        : "border-white/[0.04] hover:border-white/30 hover:shadow-[0_0_40px_rgba(255,255,255,0.08)]"
                    }`}
                   onMouseMove={(e) => {
                     if ("ontouchstart" in window || navigator.maxTouchPoints > 0) return;
                     const rect = e.currentTarget.getBoundingClientRect();
                     const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
                     const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
                     e.currentTarget.style.setProperty("--px", String(x));
                     e.currentTarget.style.setProperty("--py", String(y));
                   }}
                 >
<motion.div
                      className="absolute max-md:inset-0 md:-inset-4 pointer-events-none"
                    >
                     <div
                       className="absolute inset-0"
                       style={{
                         transform: "translate(calc(var(--px, 0) * 8px), calc(var(--py, 0) * 8px))",
                         transition: "transform 0.8s cubic-bezier(0.23, 1, 0.32, 1)",
                       }}
                     >
                        <Image
                          src={event.image}
                          alt=""
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                           className="object-cover transition-all duration-700 md:group-hover:scale-[1.1]"
                          style={{ filter: posterFilter }}
                          draggable={false}
                        />
                     </div>
                   </motion.div>

                   <div className="absolute inset-0 bg-black/50 transition-all duration-700 md:group-hover:bg-black/35" />
                   <div
                     className="absolute inset-0 pointer-events-none"
                     style={{
                       background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.55) 35%, rgba(0,0,0,0.20) 100%)",
                     }}
                   />

                   {/* Hover glass panel */}
<div className="absolute max-md:inset-x-0 md:inset-x-6 bottom-4 md:bottom-6 p-4 md:p-5 rounded-2xl backdrop-blur-xl bg-white/[0.06] border border-white/[0.08] opacity-100 md:opacity-0 md:translate-y-2.5 md:group-hover:opacity-100 md:group-hover:translate-y-0 transition-all duration-500 pointer-events-none z-20">
                      <h4 className="text-base font-semibold tracking-wide text-white">
                        {event.title}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-white/65">
                        {event.shortDesc}
                      </p>
                      <div className="mt-3 flex items-center justify-between">
                        <span className="text-[10px] tracking-[0.2em] text-white/50">
                          {event.date} · {event.city.toUpperCase()}
                        </span>
                        <span className="text-[10px] tracking-[0.25em] text-white/70">
                          EXPLORE →
                        </span>
                      </div>
                    </div>

                   <div className="relative z-10 flex flex-col justify-between h-full p-6 md:p-12 transition-transform duration-500 md:group-hover:-translate-y-1">
                     <div>
                       <span className="text-[10px] tracking-[0.3em] text-white/80">
                         {event.city.toUpperCase()}
                       </span>
                     </div>

                     <div>
                       <h3 className="text-4xl sm:text-5xl font-extrabold tracking-[0.04em] text-white leading-[0.95]" style={{ textShadow: "0 2px 12px rgba(0,0,0,0.5)" }}>
                         {event.title}
                       </h3>
                     </div>

                     <div className="flex items-end justify-between">
                       <p className="text-sm tracking-wider text-white/80">
                         {event.date}
                       </p>
                       <span className="text-xs tracking-[0.2em] text-zinc-400 opacity-0 translate-y-2 transition-all duration-500 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-hover:text-white">
                        View Experience →
                      </span>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* THE JOURNEY — cinematic scroll narrative */}
      <motion.section
        id="journey"
        ref={journeyRef}
        initial={{ opacity: 0, filter: "blur(10px)" }}
        whileInView={{ opacity: 1, filter: "blur(0px)" }}
        viewport={{ once: true, amount: 0.1, margin: "-50px" }}
        transition={{ duration: 1.2, ease: easing }}
        className="relative overflow-hidden bg-black px-4 md:px-8 py-24 md:py-48"
      >
        <Glow className="-left-80 top-1/2 -translate-y-1/2" size={800} />
        <Image
          src="/logos/ring-logo.png"
          alt=""
          width={500}
          height={500}
          loading="lazy"
          className="section-watermark pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] opacity-[0.05] object-contain select-none"
        />
        <div className="mx-auto max-w-7xl md:px-8">
          <div className="mb-12 md:mb-24 ml-[60px] md:ml-[100px]">
            <p className="journey-title text-xs tracking-[0.3em] text-zinc-500">THE JOURNEY</p>
            <p className="journey-subtitle mt-3 text-sm tracking-[0.25em] text-zinc-400">Every experience leaves a mark.</p>
          </div>

          <div className="relative pl-[60px] md:pl-[100px]">
            <div className="absolute left-[11px] md:left-[15px] top-0 bottom-0 w-px bg-zinc-800" />
            <div className="journey-progress-line absolute left-[11px] md:left-[15px] top-0 w-px bg-white/80 origin-top" style={{ height: '100%' }} />

            {JOURNEY.map((item, i) => {
              const hasPoster = !!item.poster;
              const posterLeft = hasPoster && i % 2 === 1;

              return (
                <div key={item.year + item.title} className="journey-item relative pb-24 md:pb-48 last:pb-4">
                  <div className="absolute left-[-49px] md:left-[-85px] top-1">
                    <div className="w-[7px] h-[7px] rounded-full bg-zinc-600 journey-node" />
                    <div className="absolute inset-[-8px] rounded-full bg-white/0 journey-node-glow blur-md" />
                  </div>

                  {!hasPoster ? (
                    <div>
                      <p className="text-[10px] tracking-[0.3em] text-zinc-600">{item.year}</p>
                      <h3 className="mt-6 text-4xl md:text-5xl font-thin tracking-[0.06em] text-white leading-tight">
                        {item.title}
                      </h3>
                      <p className="mt-4 text-sm leading-relaxed tracking-wider text-zinc-500 max-w-lg">
                        {item.desc}
                      </p>
                      {item.title === "OUTERSPACE EXPANDS" && (
                        <div className="mt-12 h-px w-24 bg-white/20" />
                      )}
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
                      <div className={posterLeft ? "" : "md:order-2"}>
                        <div className="relative overflow-hidden rounded-2xl aspect-[4/5] w-full max-w-md mx-auto md:mx-0">
                          <div className="absolute -inset-20 bg-white/[0.015] rounded-full blur-[100px] pointer-events-none" />
                          <Image
                            src={item.poster}
                            alt={item.title}
                            fill
                            className="object-cover pointer-events-none"
                            sizes="(max-width: 768px) 100vw, 50vw"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                          <div
                            className="absolute inset-0 backdrop-blur-[3px] bg-black/5"
                            style={{
                              maskImage: "radial-gradient(ellipse at center, transparent 50%, black 100%)",
                              WebkitMaskImage: "radial-gradient(ellipse at center, transparent 50%, black 100%)",
                            }}
                          />
                          <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/[0.06]" />
                          <div className="absolute inset-0 rounded-2xl shadow-[inset_0_0_40px_rgba(0,0,0,0.3)]" />
                          <Image
                            src="/logos/ring-logo.png"
                            alt=""
                            width={80}
                            height={80}
                            loading="lazy"
                            className="absolute top-6 left-1/2 -translate-x-1/2 z-20 pointer-events-none select-none"
                          />
                        </div>
                      </div>
                      <div className={posterLeft ? "" : "md:order-1"}>
                        <p className="text-[10px] tracking-[0.3em] text-zinc-600">{item.year}</p>
                        <h3 className="mt-6 text-4xl md:text-5xl font-thin tracking-[0.06em] text-white leading-tight">
                          {item.title}
                        </h3>
                        <p className="mt-4 text-sm leading-relaxed tracking-wider text-zinc-500 max-w-md">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* SECTION DIVIDER */}
      <div className="section-divider relative mx-auto h-px w-3/4 bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />

      {/* MOMENTS — luxury cinematic gallery */}
      <section id="moments" className="relative overflow-hidden bg-black px-4 md:px-8 py-24 md:py-48">
        <div className="pointer-events-none fixed inset-0 z-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJmIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iLjc1IiBudW1PY3RhdmVzPSIzIiAvPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbHRlcj0idXJsKCNmKSIgb3BhY2l0eT0iMCIgLz48L3N2Zz4=')]" />
        <Glow className="-right-80 top-1/3 -translate-y-1/2" size={800} />
        <div className="relative mx-auto max-w-7xl">
          <motion.div
            initial={isMobile ? { opacity: 0 } : { opacity: 0, filter: "blur(10px)" }}
            whileInView={isMobile ? { opacity: 1, filter: "blur(0px)" } : { opacity: 1, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: isMobile ? 0.6 : 1.2, ease: easing }}
            className="moments-heading"
          >
            <p className="text-center text-xs tracking-[0.3em] text-zinc-500">MOMENTS</p>
            <p className="text-center mt-4 text-sm tracking-[0.25em] text-zinc-400 mb-12 md:mb-24">
              Fragments from the experience.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 max-md:gap-4 md:gap-5 auto-rows-auto">
            {mommentImages.map((src, i) => {
              const p = GRID_PATTERNS[i % GRID_PATTERNS.length];
              const caption = getCaption(src);
              return (
                <motion.button
                  key={src}
                  initial={isMobile ? { opacity: 0, scale: 1.05 } : { opacity: 0, filter: "blur(10px)", scale: 1.05 }}
                  whileInView={isMobile ? { opacity: 1, filter: "blur(0px)", scale: 1 } : { opacity: 1, filter: "blur(0px)", scale: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                    transition={{
                      duration: isMobile ? 0.6 : 1.2,
                      ease: easing,
                      delay: (i % 12) * 0.06,
                    }}
                  data-cursor="button"
                  className={`group relative overflow-hidden rounded-2xl bg-zinc-900 ${p.col} ${p.row} ${p.aspect}`}
                  onClick={() => {
                    setActiveGalleryIndex(i);
                    setActiveGallerySrc(src);
                  }}
                >
                  <div className="moment-parallax absolute inset-0 overflow-hidden rounded-2xl">
                        <Image
                          src={src}
                          alt=""
                          fill
                          sizes="(max-width: 768px) 50vw, 25vw"
                          loading="lazy"
                          className="object-cover transition-all duration-700 ease-out md:group-hover:scale-[1.05] md:group-hover:brightness-110"
                          draggable={false}
                        />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 md:group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 md:group-hover:opacity-100 shadow-[inset_0_0_80px_rgba(255,255,255,0.04)]" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 md:group-hover:opacity-100 transition-all duration-500 translate-y-2 md:group-hover:translate-y-0">
                    <p className="text-[11px] tracking-[0.2em] text-white/70 leading-relaxed line-clamp-1">
                      {caption}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION DIVIDER */}
      <div className="section-divider relative mx-auto h-px w-3/4 bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />

      {/* FINALE — cinematic exit */}
      <motion.section
        initial={{ opacity: 0, filter: "blur(10px)" }}
        whileInView={{ opacity: 1, filter: "blur(0px)" }}
        viewport={{ once: true, amount: 0.1, margin: "-50px" }}
        transition={{ duration: 1.2, ease: easing }}
        className="relative min-h-[80vh] md:min-h-[120vh] bg-black flex items-center justify-center overflow-hidden px-4 md:px-8"
      >
        <div className="pointer-events-none fixed inset-0 z-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJmIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iLjc1IiBudW1PY3RhdmVzPSIzIiAvPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbHRlcj0idXJsKCNmKSIgb3BhY2l0eT0iMCIgLz48L3N2Zz4=')]" />

        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {FINALE_PARTICLES.map((p) => (
            <motion.div
              key={p.id}
              className="absolute rounded-full bg-white"
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                width: p.size,
                height: p.size,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0, 0.5, 0],
              }}
              transition={{
                duration: p.duration,
                repeat: Infinity,
                ease: easing,
                delay: p.delay,
              }}
            />
          ))}
        </div>

        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/[0.015] rounded-full blur-[150px] pointer-events-none" />
        <Image
          src="/logos/ring-logo.png"
          alt=""
          width={700}
          height={700}
          loading="lazy"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] opacity-[0.04] object-contain select-none"
        />

        <div className="relative z-10 text-center max-w-7xl">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: easing }}
            className="text-[10px] tracking-[0.3em] text-zinc-500 mb-16 md:mb-24"
          >
            THE EXPERIENCE CONTINUES
          </motion.p>

          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: easing, delay: 0.4 }}
            className="max-sm:text-[clamp(2rem,10vw,3rem)] text-[clamp(3rem,15vw,9rem)] sm:text-8xl md:text-9xl lg:text-[180px] xl:text-[220px] font-bold tracking-[0.06em] leading-[0.85] text-white"
          >
            ENTER
          </motion.h2>

          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: easing, delay: 0.7 }}
            className="max-sm:text-[clamp(2rem,10vw,3rem)] text-[clamp(3rem,15vw,9rem)] sm:text-8xl md:text-9xl lg:text-[180px] xl:text-[220px] font-bold tracking-[0.06em] leading-[0.85] text-white -mt-4 md:-mt-6"
          >
            OUTERSPACE
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: easing, delay: 1 }}
            className="mt-12 md:mt-16 text-sm tracking-[0.3em] text-zinc-500"
          >
            Mumbai — NCR
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: easing, delay: 1.3 }}
            className="mt-4 text-xs tracking-[0.25em] text-zinc-600"
          >
            Not an event. An experience.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: easing, delay: 1.6 }}
            className="mt-16 md:mt-20"
          >
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              data-cursor="button"
              data-magnetic
              className="relative rounded-full border border-white/30 px-10 md:px-16 py-4 md:py-5 text-sm tracking-[0.3em] text-white/80 backdrop-blur-sm transition-all duration-500 hover:border-white hover:text-white hover:shadow-[0_0_80px_rgba(255,255,255,0.1)]"
            >
              <span className="relative z-10">ENTER THE EXPERIENCE</span>
            </button>
          </motion.div>
        </div>
      </motion.section>

      {/* SECTION DIVIDER */}
      <div className="section-divider relative mx-auto h-px w-3/4 bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />

      <ScrollProgress />
      <Footer />
    </div>
  );
}

function ScrollProgress() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(-1);

  useEffect(() => {
    const onScroll = () => {
      const vh = window.innerHeight;
      let maxVisibility = 0;
      let maxIdx = 0;
      SCROLL_SECTIONS.forEach((s, i) => {
        const el = document.getElementById(s.id);
        if (!el) return;
        const r = el.getBoundingClientRect();
        const visible = Math.min(r.bottom, vh) - Math.max(r.top, 0);
        const ratio = visible / Math.min(el.offsetHeight, vh);
        if (ratio > maxVisibility) { maxVisibility = ratio; maxIdx = i; }
      });
      setActiveIndex(maxIdx);
    };

    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => { onScroll(); ticking = false; });
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="hidden md:block fixed right-5 top-1/2 -translate-y-1/2 z-30 pointer-events-none">
      <div className="relative h-48">
        <div className="absolute inset-0 flex flex-col items-center">
          <div className="w-px flex-1 bg-white/[0.06]">
            <div
              className="w-full bg-white/25 transition-all duration-700 ease-out"
              style={{ height: `${((activeIndex + 1) / SCROLL_SECTIONS.length) * 100}%` }}
            />
          </div>
        </div>
        <div className="absolute inset-0 flex flex-col justify-between">
          {SCROLL_SECTIONS.map((s, i) => (
            <div
              key={s.id}
              className="relative flex items-center justify-center pointer-events-auto"
              onClick={() => document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth" })}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(-1)}
            >
              <div
                className={`rounded-full transition-all duration-500 cursor-pointer ${
                  i === activeIndex
                    ? "w-[5px] h-[5px] bg-white/80"
                    : "w-[3px] h-[3px] bg-white/25 hover:bg-white/50"
                }`}
              />
              {hoveredIndex === i && (
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[9px] tracking-[0.25em] text-white/50 whitespace-nowrap pointer-events-none">
                  {s.label}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Footer() {
  const [footerParticles, setFooterParticles] = useState<
    {
      id: number; x: number; y: number; size: number;
      driftY: number; duration: number; delay: number; baseOpacity: number;
    }[]
  >([]);

  useEffect(() => {
    const pts = Array.from({ length: 10 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 1.2 + 0.6,
      driftY: Math.random() * 40 - 20,
      duration: Math.random() * 10 + 12,
      delay: Math.random() * 6,
      baseOpacity: Math.random() * 0.2 + 0.05,
    }));
    setFooterParticles(pts);
  }, []);

  return (
    <motion.section
      id="footer"
      initial={{ opacity: 0, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.2, margin: "-50px" }}
      transition={{ duration: 1.2, ease: easing }}
      className="relative min-h-[80vh] md:min-h-screen bg-black flex flex-col items-center justify-center overflow-hidden px-4 md:px-8 py-24 md:py-48"
    >
      <Image
        src="/logos/ring-logo.png"
        alt=""
        width={500}
        height={500}
        loading="lazy"
        className="section-watermark pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] opacity-[0.04] object-contain select-none"
      />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/[0.015] rounded-full blur-[150px] pointer-events-none" />

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {footerParticles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full bg-white"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
            }}
            animate={{
              y: [0, p.driftY, 0],
              opacity: [p.baseOpacity, p.baseOpacity + 0.2, p.baseOpacity],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              ease: easing,
              delay: p.delay,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center max-w-5xl">
        <motion.p
          initial={{ opacity: 0, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: easing, delay: 0.2 }}
          className="text-xs tracking-[0.3em] text-zinc-600 mb-12 md:mb-28"
        >
          THE UNIVERSE CONTINUES
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: easing, delay: 0.5 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-[0.04em] leading-tight text-white"
        >
          SEE YOU AT THE<br />NEXT EXPERIENCE.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: easing, delay: 0.8 }}
          className="mt-8 text-sm tracking-[0.25em] text-zinc-500"
        >
          Every experience leaves a mark.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: easing, delay: 1.1 }}
          className="mt-16 md:mt-36 flex flex-wrap items-center justify-center gap-8 md:gap-16"
        >
          <a href="#cities" data-cursor="button" className="text-xs tracking-[0.2em] text-zinc-600 transition-colors duration-500 hover:text-white/70">
            MUMBAI
          </a>
          <a href="#cities" data-cursor="button" className="text-xs tracking-[0.2em] text-zinc-600 transition-colors duration-500 hover:text-white/70">
            NCR
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" data-cursor="button" className="text-xs tracking-[0.2em] text-zinc-600 transition-colors duration-500 hover:text-white/70">
            INSTAGRAM
          </a>
          <a href="mailto:hello@outerspace.com" data-cursor="button" className="text-xs tracking-[0.2em] text-zinc-600 transition-colors duration-500 hover:text-white/70">
            CONTACT
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, filter: "blur(10px)" }}
        whileInView={{ opacity: 1, filter: "blur(0px)" }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: easing, delay: 1.5 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 text-center"
      >
        <p className="text-[10px] tracking-[0.4em] text-zinc-700">OUTERSPACE</p>
        <p className="mt-2 text-[10px] tracking-[0.4em] text-zinc-800">2026</p>
      </motion.div>
    </motion.section>
  );
}

function GalleryLightbox({
  src,
  images,
  currentIndex,
  onClose,
  onNavigate,
}: {
  src: string;
  images: string[];
  currentIndex: number;
  onClose: () => void;
  onNavigate: (dir: "prev" | "next") => void;
}) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  }, []);

  const handleTouchEnd = useCallback((e: React.TouchEvent) => {
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      if (dx > 0) onNavigate("prev");
      else onNavigate("next");
    }
  }, [onNavigate]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate("next");
      if (e.key === "ArrowLeft") onNavigate("prev");
    },
    [onClose, onNavigate]
  );
  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [handleKeyDown]);
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex < images.length - 1;
  return (
    <motion.div
      ref={overlayRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: easing }}
      onClick={(e) => {
        if (e.target === overlayRef.current) onClose();
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Gallery lightbox"
    >
      <button
        onClick={onClose}
        autoFocus
        data-cursor="button"
        className="absolute right-8 top-8 z-10 text-sm tracking-[0.2em] text-zinc-500 transition-colors hover:text-white active:scale-95"
        aria-label="Close gallery"
      >
        CLOSE
      </button>

      {hasPrev && (
        <button
          onClick={() => onNavigate("prev")}
          data-cursor="button"
          className="absolute left-6 top-1/2 -translate-y-1/2 z-10 text-xs tracking-[0.25em] text-zinc-500 transition-colors hover:text-white active:scale-95"
          aria-label="Previous image"
        >
          PREV
        </button>
      )}

      {hasNext && (
        <button
          onClick={() => onNavigate("next")}
          data-cursor="button"
          className="absolute right-6 top-1/2 -translate-y-1/2 z-10 text-xs tracking-[0.25em] text-zinc-500 transition-colors hover:text-white active:scale-95"
          aria-label="Next image"
        >
          NEXT
        </button>
      )}

      <AnimatePresence>
        <motion.div
          key={src}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: easing }}
          className="relative max-h-[85vh] max-w-[85vw]"
        >
          <Image
            src={src}
            alt=""
            width={1600}
            height={1200}
            sizes="90vw"
            className="h-auto w-auto max-h-[85vh] max-w-[85vw] object-contain rounded-xl pointer-events-none"
            style={{ width: "auto", height: "auto" }}
            draggable={false}
          />
        </motion.div>
      </AnimatePresence>

      <p className="absolute bottom-8 text-[10px] tracking-[0.3em] text-zinc-600">
        {currentIndex + 1} / {images.length}
      </p>
    </motion.div>
  );
}
