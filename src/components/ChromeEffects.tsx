/* eslint-disable */
"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ChromeEffects() {
  const pathname = usePathname();

  // Page-level setup — re-runs on first load and after every client-side navigation
  useEffect(() => {
    let cancelled = false;
    let typedTimer: ReturnType<typeof setTimeout> | null = null;

    const __t = setTimeout(() => {
      if (cancelled) return;

      // Reveal elements that are already in view
      const revealNow = () => {
        document.querySelectorAll(".reveal:not(.in)").forEach((el) => {
          const r = (el as HTMLElement).getBoundingClientRect();
          if (r.top < window.innerHeight - 20) el.classList.add("in");
        });
      };
      revealNow();

      // Typed text
      const typedEl = document.querySelector("[data-typed]") as HTMLElement | null;
      if (typedEl) {
        const strings = JSON.parse(typedEl.getAttribute("data-typed") || "[]");
        let ti = 0,
          ci = 0,
          del = false;
        const tick = () => {
          if (cancelled) return;
          const cur = strings[ti];
          if (!del) {
            ci++;
            typedEl.textContent = cur.slice(0, ci);
            if (ci === cur.length) {
              del = true;
              typedTimer = setTimeout(tick, 1600);
              return;
            }
          } else {
            ci--;
            typedEl.textContent = cur.slice(0, ci);
            if (ci === 0) {
              del = false;
              ti = (ti + 1) % strings.length;
            }
          }
          typedTimer = setTimeout(tick, del ? 42 : 72);
        };
        typedTimer = setTimeout(tick, 700);
      }

      // Count up (stats animate on every visit to a page that has them)
      document.querySelectorAll("[data-count]").forEach((el) => {
        const target = parseInt(el.getAttribute("data-count") || "0", 10);
        const suffix = el.getAttribute("data-suffix") || "";
        let cur = 0;
        const step = () => {
          if (cancelled) return;
          cur++;
          el.textContent = cur + suffix;
          if (cur < target) setTimeout(step, Math.max(18, 900 / target));
        };
        step();
      });

      // Proficiency bars
      document.querySelectorAll("[data-fill]").forEach((el) => {
        (el as HTMLElement).style.width = (el.getAttribute("data-fill") || "0") + "%";
      });

      // Tilt + magnetic hover (scoped to page content so global links don't get duplicate handlers)
      function attachTilt(el: Element, strength = 6) {
        el.addEventListener("mousemove", (e: Event) => {
          const ev = e as MouseEvent;
          const r = (el as HTMLElement).getBoundingClientRect();
          const x = (ev.clientX - r.left) / r.width - 0.5;
          const y = (ev.clientY - r.top) / r.height - 0.5;
          (el as HTMLElement).style.transform = `perspective(700px) rotateY(${x * strength}deg) rotateX(${-y * strength}deg) translateY(-4px)`;
        });
        el.addEventListener("mouseleave", () => ((el as HTMLElement).style.transform = ""));
      }
      if (window.matchMedia("(hover:hover)").matches) {
        document.querySelectorAll(".page .pc, .page .sv, .page .hero-card").forEach((el) => {
          attachTilt(el, el.classList.contains("hero-card") ? 2.5 : 6);
        });
        document.querySelectorAll(".page .btn-p, .page .btn-o, .page .btn-cv").forEach((btn) => {
          btn.addEventListener("mousemove", (e: Event) => {
            const ev = e as MouseEvent;
            const r = (btn as HTMLElement).getBoundingClientRect();
            const x = ev.clientX - r.left - r.width / 2;
            const y = ev.clientY - r.top - r.height / 2;
            (btn as HTMLElement).style.transform = `translate(${x * 0.18}px, ${y * 0.35}px)`;
          });
          btn.addEventListener("mouseleave", () => ((btn as HTMLElement).style.transform = ""));
        });
      }

      // Contact form
      const form = document.querySelector("#contact-form") as HTMLFormElement | null;
      if (form) {
        const fields: any = {
          fn: { el: form.querySelector("#fn"), err: form.querySelector("#fn-err"), required: true },
          email: { el: form.querySelector("#email"), err: form.querySelector("#email-err"), required: true, email: true },
          message: { el: form.querySelector("#message"), err: form.querySelector("#message-err"), required: true },
        };
        const validateField = (f: any) => {
          const val = f.el.value.trim();
          let ok = true,
            msg = "";
          if (f.required && !val) {
            ok = false;
            msg = "This field is required";
          } else if (f.email && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
            ok = false;
            msg = "Enter a valid email address";
          }
          f.el.classList.toggle("err", !ok);
          f.err.textContent = msg;
          return ok;
        };
        Object.values(fields).forEach((f: any) =>
          f.el.addEventListener("input", () => validateField(f))
        );
        form.addEventListener("submit", (e) => {
          e.preventDefault();
          let allOk = true;
          Object.values(fields).forEach((f: any) => {
            if (!validateField(f)) allOk = false;
          });
          if (!allOk) {
            (window as any).showToast?.("⚠️ Please fix the highlighted fields");
            return;
          }
          const btn = form.querySelector(".sbtn") as HTMLElement;
          const original = btn.innerHTML;
          btn.setAttribute("disabled", "true");
          btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
          setTimeout(() => {
            btn.removeAttribute("disabled");
            btn.innerHTML = original;
            (window as any).showToast?.("✅ Message sent! I'll reply soon.");
            form.reset();
          }, 1100);
        });
      }
    }, 60);

    return () => {
      cancelled = true;
      clearTimeout(__t);
      if (typedTimer) clearTimeout(typedTimer);
    };
  }, [pathname]);

  // Global setup — runs once
  useEffect(() => {
    const __t = setTimeout(() => {
      const w = window as any;

      // Preloader
      const pl = document.querySelector(".preloader");
      if (pl) setTimeout(() => pl.classList.add("done"), 350);

      // Nav scrolled
      const nav = document.querySelector("nav");
      const onScrollNav = () => {
        if (!nav) return;
        nav.classList.toggle("scrolled", window.scrollY > 8);
      };
      onScrollNav();
      window.addEventListener("scroll", onScrollNav, { passive: true });

      // Scroll progress
      const progress = document.querySelector(".scroll-progress");
      const onScrollProgress = () => {
        if (!progress) return;
        const h = document.documentElement;
        const scrolled = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
        (progress as HTMLElement).style.width = (scrolled || 0) + "%";
      };
      window.addEventListener("scroll", onScrollProgress, { passive: true });

      // Back to top
      const totop = document.querySelector(".totop");
      if (totop) {
        const onScrollTop = () => totop.classList.toggle("show", window.scrollY > 500);
        window.addEventListener("scroll", onScrollTop, { passive: true });
        totop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
      }

      // Cursor glow
      const glow = document.querySelector(".cursor-glow");
      if (glow && window.matchMedia("(hover:hover)").matches) {
        let raf: number | null = null;
        const onMove = (e: MouseEvent) => {
          (glow as HTMLElement).style.opacity = "1";
          if (raf) return;
          raf = requestAnimationFrame(() => {
            (glow as HTMLElement).style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%,-50%)`;
            raf = null;
          });
        };
        document.addEventListener("mousemove", onMove);
        document.addEventListener("mouseleave", () => ((glow as HTMLElement).style.opacity = "0"));
      }

      // Scroll reveal (dynamic so new pages keep revealing)
      const updateReveal = () => {
        document.querySelectorAll(".reveal:not(.in)").forEach((el) => {
          const r = (el as HTMLElement).getBoundingClientRect();
          if (r.top < window.innerHeight - 20) el.classList.add("in");
        });
      };
      updateReveal();
      window.addEventListener("scroll", updateReveal, { passive: true });

      // Particles
      (function particles() {
        const canvas = document.getElementById("particles") as HTMLCanvasElement | null;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        let w = 0,
          h = 0,
          dots: any[] = [];
        const COUNT = window.innerWidth < 640 ? 26 : 55;
        function resize() {
          w = canvas!.width = window.innerWidth;
          h = canvas!.height = window.innerHeight;
        }
        function init() {
          dots = Array.from({ length: COUNT }, () => ({
            x: Math.random() * w,
            y: Math.random() * h,
            vx: (Math.random() - 0.5) * 0.25,
            vy: (Math.random() - 0.5) * 0.25,
          }));
        }
        function isLight() {
          return document.body.classList.contains("light");
        }
        function tick() {
          ctx!.clearRect(0, 0, w, h);
          const dotColor = isLight() ? "15,118,110" : "45,212,191";
          dots.forEach((d) => {
            d.x += d.vx;
            d.y += d.vy;
            if (d.x < 0 || d.x > w) d.vx *= -1;
            if (d.y < 0 || d.y > h) d.vy *= -1;
          });
          for (let i = 0; i < dots.length; i++) {
            for (let j = i + 1; j < dots.length; j++) {
              const dx = dots[i].x - dots[j].x;
              const dy = dots[i].y - dots[j].y;
              const dist = Math.sqrt(dx * dx + dy * dy);
              if (dist < 130) {
                ctx!.strokeStyle = `rgba(${dotColor},${0.12 * (1 - dist / 130)})`;
                ctx!.lineWidth = 1;
                ctx!.beginPath();
                ctx!.moveTo(dots[i].x, dots[i].y);
                ctx!.lineTo(dots[j].x, dots[j].y);
                ctx!.stroke();
              }
            }
            ctx!.fillStyle = `rgba(${dotColor},0.45)`;
            ctx!.beginPath();
            ctx!.arc(dots[i].x, dots[i].y, 1.6, 0, Math.PI * 2);
            ctx!.fill();
          }
          requestAnimationFrame(tick);
        }
        resize();
        init();
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) tick();
        window.addEventListener("resize", () => {
          resize();
          init();
        });
      })();

      // Filter tabs — delegated so they keep working after client-side navigation
      document.addEventListener("click", (e) => {
        const el = e.target as Element | null;
        const btn = el?.closest("[data-tabs] .tab") as HTMLElement | null;
        if (!btn) return;
        const group = btn.closest("[data-tabs]") as HTMLElement | null;
        if (!group) return;
        const targetSel = group.getAttribute("data-tabs") || "";
        const container = document.querySelector(targetSel);
        if (!container) return;
        const cat = btn.getAttribute("data-filter");
        group.querySelectorAll(".tab").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        container.querySelectorAll("[data-cat]").forEach((it) => {
          const show = cat === "all" || it.getAttribute("data-cat") === cat;
          (it as HTMLElement).style.display = show ? "" : "none";
        });
      });

      // Toast
      function showToast(msg: string) {
        let toast = document.querySelector(".toast");
        if (!toast) {
          toast = document.createElement("div");
          toast.className = "toast";
          document.body.appendChild(toast);
        }
        toast.innerHTML = msg;
        toast.classList.add("show");
        clearTimeout((toast as any)._t);
        (toast as any)._t = setTimeout(() => toast.classList.remove("show"), 3200);
      }
      w.showToast = showToast;
      document.addEventListener("click", (e) => {
        const el = (e.target as Element | null)?.closest("[data-toast]");
        if (el) showToast(el.getAttribute("data-toast") || "");
      });
    }, 0);
    return () => clearTimeout(__t);
  }, []);

  return null;
}
