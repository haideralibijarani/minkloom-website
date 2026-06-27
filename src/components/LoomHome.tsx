"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

const COMPANY = {
  name: "MinkLoom Ltd",
  number: "17059830",
  email: "minkloomltd@gmail.com",
  linkedin: "https://www.linkedin.com/in/mirhaideralibijarani/",
  x: "https://x.com/haiderbijarani",
  companiesHouse:
    "https://find-and-update.company-information.service.gov.uk/company/17059830",
};

const MANIFESTO =
  "Most AI stops at the chat window. We build the part that does the work — the agents, automations, and systems that run quietly in the background of how you operate.";

export default function LoomHome() {
  const warpRef = useRef<HTMLCanvasElement>(null);
  const weaveRef = useRef<HTMLCanvasElement>(null);
  const manifestoRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const cs = getComputedStyle(document.documentElement);
    const WARM = cs.getPropertyValue("--warm").trim() || "#C9A24B";
    const COOL = cs.getPropertyValue("--cool").trim() || "#7E93C4";
    const PAPER = cs.getPropertyValue("--paper").trim() || "#ECE6DA";

    const disposers: Array<() => void> = [];
    const rafIds: number[] = [];
    const dpr = window.devicePixelRatio || 1;

    gsap.registerPlugin(ScrollTrigger);

    /* ---------- smooth scroll ---------- */
    let lenis: Lenis | null = null;
    if (!reduced) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true });
      const raf = (t: number) => {
        lenis?.raf(t);
        rafIds.push(requestAnimationFrame(raf));
      };
      rafIds.push(requestAnimationFrame(raf));
      lenis.on("scroll", ScrollTrigger.update);
      disposers.push(() => lenis?.destroy());
    }

    /* ---------- HERO warp threads (ambient drift) ---------- */
    if (warpRef.current) {
      const c = warpRef.current;
      const x = c.getContext("2d")!;
      let w = 0;
      let h = 0;
      type Thread = {
        base: number;
        amp: number;
        speed: number;
        phase: number;
        col: string;
        op: number;
        wgt: number;
      };
      let threads: Thread[] = [];
      const size = () => {
        w = c.width = c.offsetWidth * dpr;
        h = c.height = c.offsetHeight * dpr;
        const n = Math.max(14, Math.floor(c.offsetWidth / 46));
        threads = Array.from({ length: n }, (_, i) => {
          const r = Math.random();
          return {
            base: (i + 0.5) / n,
            amp: (8 + Math.random() * 22) * dpr,
            speed: 0.15 + Math.random() * 0.4,
            phase: Math.random() * Math.PI * 2,
            col: r < 0.1 ? WARM : r < 0.2 ? COOL : PAPER,
            op: r < 0.2 ? 0.5 : 0.07 + Math.random() * 0.08,
            wgt: (r < 0.2 ? 1.3 : 0.8) * dpr,
          };
        });
      };
      const draw = (t: number) => {
        x.clearRect(0, 0, w, h);
        for (const th of threads) {
          x.beginPath();
          x.strokeStyle = th.col;
          x.globalAlpha = th.op;
          x.lineWidth = th.wgt;
          const xc = th.base * w;
          for (let y = 0; y <= h; y += 14 * dpr) {
            const dx =
              Math.sin(y * 0.004 + t * 0.0004 * th.speed + th.phase) * th.amp;
            if (y === 0) x.moveTo(xc + dx, y);
            else x.lineTo(xc + dx, y);
          }
          x.stroke();
        }
        x.globalAlpha = 1;
      };
      size();
      window.addEventListener("resize", size);
      disposers.push(() => window.removeEventListener("resize", size));
      if (reduced) {
        draw(0);
      } else {
        const loop = (t: number) => {
          draw(t);
          rafIds.push(requestAnimationFrame(loop));
        };
        rafIds.push(requestAnimationFrame(loop));
      }
    }

    /* ---------- WEAVE payoff (scroll-driven interlace) ---------- */
    if (weaveRef.current) {
      const c = weaveRef.current;
      const x = c.getContext("2d")!;
      let w = 0;
      let h = 0;
      let prog = 0;
      let target = 0;
      const size = () => {
        w = c.width = c.offsetWidth * dpr;
        h = c.height = c.offsetHeight * dpr;
      };
      size();
      window.addEventListener("resize", size);
      disposers.push(() => window.removeEventListener("resize", size));

      const draw = () => {
        x.clearRect(0, 0, w, h);
        const N = 26;
        const gap = w / N;
        const warmEvery = 7;
        for (let i = 0; i <= N; i++) {
          const px = i * gap;
          x.beginPath();
          x.moveTo(px, 0);
          x.lineTo(px, h);
          x.strokeStyle = i % warmEvery === 0 ? WARM : PAPER;
          x.globalAlpha =
            (i % warmEvery === 0 ? 0.6 : 0.1) * Math.min(1, prog * 1.6);
          x.lineWidth = (i % warmEvery === 0 ? 1.4 : 0.8) * dpr;
          x.stroke();
        }
        const M = Math.round(h / gap);
        for (let j = 0; j <= M; j++) {
          const py = j * gap;
          const local = Math.min(1, Math.max(0, prog * 1.4 - (j / M) * 0.6));
          if (local <= 0) continue;
          const maxX = w * local;
          for (let i = 0; i < N; i++) {
            const x0 = i * gap;
            const x1 = Math.min((i + 1) * gap, maxX);
            if (x0 > maxX) break;
            if ((i + j) % 2 === 0) continue;
            x.beginPath();
            x.moveTo(x0, py);
            x.lineTo(x1, py);
            x.strokeStyle = j % warmEvery === 0 ? COOL : PAPER;
            x.globalAlpha = j % warmEvery === 0 ? 0.65 : 0.16;
            x.lineWidth = (j % warmEvery === 0 ? 1.4 : 0.8) * dpr;
            x.stroke();
          }
        }
        x.globalAlpha = 1;
      };

      if (reduced) {
        prog = 1;
        draw();
      } else {
        const loop = () => {
          prog += (target - prog) * 0.08;
          draw();
          rafIds.push(requestAnimationFrame(loop));
        };
        rafIds.push(requestAnimationFrame(loop));
        ScrollTrigger.create({
          trigger: ".weave-sec",
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (self) => {
            target = self.progress;
          },
        });
      }
    }

    /* ---------- GSAP reveals ---------- */
    if (!reduced) {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ delay: 0.25 });
        tl.to("#hero-eyebrow", {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power2.out",
        })
          .to(
            ".hero h1 .ln span",
            { y: 0, duration: 1, stagger: 0.12, ease: "power3.out" },
            "-=.35"
          )
          .to(
            "#hero-sub",
            { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
            "-=.5"
          )
          .to(
            "#hero-cta",
            { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
            "-=.6"
          )
          .to("#scrollcue", { opacity: 1, duration: 0.8 }, "-=.4");

        // manifesto word-by-word warm-up
        const mp = manifestoRef.current;
        if (mp) {
          mp.innerHTML = mp.textContent!
            .split(" ")
            .map((wd) => `<span class="reveal-word">${wd}</span>`)
            .join(" ");
          const words = Array.from(mp.querySelectorAll(".reveal-word"));
          ScrollTrigger.create({
            trigger: ".manifesto",
            start: "top 75%",
            end: "bottom 55%",
            scrub: true,
            onUpdate: (s) => {
              const k = Math.floor(s.progress * words.length);
              words.forEach((el, i) => el.classList.toggle("hot", i <= k));
            },
          });
        }

        // portfolio rows + folded-in section reveals
        gsap.utils.toArray<HTMLElement>(".r-anim, .reveal").forEach((el) => {
          gsap.to(el, {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 85%" },
          });
        });
      });
      disposers.push(() => ctx.revert());
    } else {
      gsap.set(["#hero-eyebrow", "#hero-sub", "#hero-cta", "#scrollcue"], {
        opacity: 1,
        y: 0,
      });
      gsap.set(".hero h1 .ln span", { y: 0 });
      gsap.set(".r-anim, .reveal", { opacity: 1, y: 0 });
    }

    return () => {
      rafIds.forEach((id) => cancelAnimationFrame(id));
      ScrollTrigger.getAll().forEach((t) => t.kill());
      disposers.forEach((fn) => fn());
    };
  }, []);

  return (
    <>
      <nav>
        <div className="brand">
          Mink<b>Loom</b>
        </div>
        <a className="navlink" href="#start">
          Start a build
        </a>
      </nav>

      {/* HERO */}
      <header className="hero">
        <canvas id="warp" ref={warpRef} />
        <div className="hero-fade" />
        <div className="hero-inner wrap">
          <div className="eyebrow" id="hero-eyebrow">
            MinkLoom <span className="dot">—</span> Applied AI Studio
          </div>
          <h1>
            <span className="ln">
              <span>We weave AI into</span>
            </span>
            <span className="ln">
              <span>how your business</span>
            </span>
            <span className="ln">
              <span>
                <em>actually runs.</em>
              </span>
            </span>
          </h1>
          <p className="sub" id="hero-sub">
            Agents, automations, and operational products — built and deployed
            as working systems, not demos.
          </p>
          <div className="cta-row" id="hero-cta">
            <a className="btn btn-fill" href="#folio">
              See what we build
            </a>
            <a className="btn btn-ghost" href="#start">
              Start a conversation
            </a>
          </div>
        </div>
        <div className="scrollcue" id="scrollcue">
          <span className="bar" />
          Scroll
        </div>
      </header>

      {/* MANIFESTO */}
      <section className="manifesto wrap">
        <div className="eyebrow">
          01 <span className="dot">/</span> The thesis
        </div>
        <p ref={manifestoRef}>{MANIFESTO}</p>
      </section>

      {/* PORTFOLIO */}
      <section className="folio wrap" id="folio">
        <div className="folio-head">
          <h2>What we weave</h2>
          <span className="count">04 capabilities · one studio</span>
        </div>

        <div className="row r-anim">
          <div className="idx">A1</div>
          <div className="body">
            <h3>Agents</h3>
            <p>
              Autonomous AI workers that handle real operations end to end —
              answering, deciding, and acting inside your tools.
            </p>
          </div>
          <div className="arrow">↗</div>
        </div>
        <div className="row r-anim">
          <div className="idx">A2</div>
          <div className="body">
            <h3>Automations</h3>
            <p>
              Workflows that connect what you already use and quietly remove the
              busywork between systems and people.
            </p>
          </div>
          <div className="arrow">↗</div>
        </div>
        <div className="row r-anim">
          <div className="idx">A3</div>
          <div className="body">
            <h3>Products</h3>
            <p>
              Owned platforms we build, run, and ship as software — purpose-built
              for a category and operated like a venture.
            </p>
          </div>
          <div className="arrow">↗</div>
        </div>
        <div className="row r-anim">
          <div className="idx">A4</div>
          <div className="body">
            <h3>Systems</h3>
            <p>
              Custom AI infrastructure designed around how you actually work, not
              a template forced onto your business.
            </p>
          </div>
          <div className="arrow">↗</div>
        </div>
      </section>

      {/* WEAVE PAYOFF */}
      <section className="weave-sec">
        <div className="weave-sticky">
          <canvas id="weave" ref={weaveRef} />
          <div className="weave-copy">
            <div className="eyebrow">
              02 <span className="dot">/</span> The loom
            </div>
            <h2>
              Separate threads.
              <br />
              <em>One fabric.</em>
            </h2>
            <p>
              Each capability stands on its own. Woven together, they become the
              operating layer your business runs on.
            </p>
          </div>
        </div>
      </section>

      {/* THE STUDIO */}
      <section className="sec wrap" id="studio">
        <div className="sec-head reveal">
          <div className="eyebrow">
            03 <span className="dot">/</span> The studio
          </div>
          <h2>
            MinkLoom is the parent. Everything we build lives{" "}
            <em>under one roof.</em>
          </h2>
          <p>
            MinkLoom Ltd is a UK-registered applied AI studio. We design, build,
            and operate AI-powered systems — and the products that grow out of
            them — under a single brand, voice, and standard of craft.
          </p>
        </div>
        <div className="feat-grid reveal">
          <div className="feat">
            <span className="k">Operational AI</span>
            <h3>AI that does the work</h3>
            <p>
              Not chatbots that answer — agents and automations that act, woven
              into how a business actually runs.
            </p>
          </div>
          <div className="feat">
            <span className="k">Branded house</span>
            <h3>One studio, many products</h3>
            <p>
              Capabilities and owned products sit under MinkLoom — not a
              scattered house of separate brands.
            </p>
          </div>
          <div className="feat">
            <span className="k">Channel-native</span>
            <h3>Where people already are</h3>
            <p>
              Delivered through WhatsApp and everyday platforms — no new app to
              install, no dashboard to learn.
            </p>
          </div>
          <div className="feat">
            <span className="k">Global reach</span>
            <h3>Multilingual by design</h3>
            <p>
              Voice and language understanding across 59 languages removes the
              barriers for distributed, multilingual teams.
            </p>
          </div>
        </div>
      </section>

      {/* INFRASTRUCTURE */}
      <section className="sec wrap" id="infrastructure">
        <div className="sec-head reveal">
          <div className="eyebrow">
            04 <span className="dot">/</span> Infrastructure
          </div>
          <h2>
            Built on <em>trusted technology.</em>
          </h2>
          <p>
            Our systems run on modern, enterprise-grade cloud infrastructure from
            industry-leading providers.
          </p>
        </div>
        <div className="reveal">
          <div className="chips">
            {[
              "Twilio",
              "OpenAI",
              "Supabase",
              "Vercel",
              "n8n",
              "Stripe",
              "WhatsApp Business API",
            ].map((t) => (
              <span className="chip" key={t}>
                {t}
              </span>
            ))}
          </div>
          <div className="badges">
            <span className="badge">
              <span className="tick">✓</span> GDPR-Aligned Data Handling
            </span>
            <span className="badge">
              <span className="tick">✓</span> WhatsApp Business API Compliant
            </span>
            <span className="badge">
              <span className="tick">✓</span> Published Terms &amp; Privacy Policy
            </span>
          </div>
        </div>
      </section>

      {/* FOUNDER */}
      <section className="sec wrap" id="founder">
        <div className="sec-head reveal">
          <div className="eyebrow">
            05 <span className="dot">/</span> Leadership
          </div>
          <h2>Meet the founder</h2>
        </div>
        <div className="founder-card reveal">
          <div className="founder-avatar">MA</div>
          <div className="founder-info">
            <h3>Mir Haider Ali Bijarani</h3>
            <div className="title">Founder &amp; CEO</div>
            <p>
              Entrepreneur and technologist with expertise in AI automation,
              operations management, and agricultural technology. Building
              MinkLoom into an applied AI studio that makes intelligent
              automation accessible to businesses and families worldwide.
            </p>
            <div className="founder-links">
              <a href={COMPANY.linkedin} target="_blank" rel="noopener noreferrer">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                LinkedIn
              </a>
              <a href={COMPANY.x} target="_blank" rel="noopener noreferrer">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
                X (Twitter)
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* COMPANY */}
      <section className="sec wrap" id="company">
        <div className="sec-head reveal">
          <div className="eyebrow">
            06 <span className="dot">/</span> Company information
          </div>
          <h2>
            Registered in the <em>United Kingdom.</em>
          </h2>
          <p>
            MinkLoom Ltd is incorporated in England and Wales, fully registered
            with Companies House.
          </p>
        </div>
        <div className="detail-grid reveal">
          <div className="detail">
            <label>Company Number</label>
            <p className="mono">{COMPANY.number}</p>
          </div>
          <div className="detail">
            <label>Company Name</label>
            <p>MinkLoom Ltd</p>
          </div>
          <div className="detail">
            <label>Jurisdiction</label>
            <p>England &amp; Wales</p>
          </div>
          <div className="detail wide">
            <label>Registered Office Address</label>
            <p>
              167-169 Great Portland Street, 5th Floor
              <br />
              London, W1W 5PF, United Kingdom
            </p>
          </div>
          <div className="detail">
            <label>Company Type</label>
            <p>Private Limited Company</p>
          </div>
        </div>
        <a
          className="ch-link reveal"
          href={COMPANY.companiesHouse}
          target="_blank"
          rel="noopener noreferrer"
        >
          Verify on Companies House →
        </a>
      </section>

      {/* CTA / CONTACT */}
      <section className="end wrap" id="start">
        <div className="eyebrow">
          07 <span className="dot">/</span> Start a build
        </div>
        <h2>
          Let&apos;s build the system that <em>runs it.</em>
        </h2>
        <a className="btn btn-fill" href={`mailto:${COMPANY.email}`}>
          Start a conversation
        </a>
        <div className="contact-row">
          <a className="contact-chip" href={`mailto:${COMPANY.email}`}>
            ✉ {COMPANY.email}
          </a>
          <a
            className="contact-chip"
            href={COMPANY.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a
            className="contact-chip"
            href={COMPANY.x}
            target="_blank"
            rel="noopener noreferrer"
          >
            X (Twitter)
          </a>
        </div>
      </section>

      <footer className="wrap">
        <span className="brand">MinkLoom Ltd</span>
        <span>Applied AI Studio · Company No. {COMPANY.number}</span>
        <span className="foot-links">
          <Link href="/terms">Terms</Link>
          <Link href="/privacy">Privacy</Link>
        </span>
      </footer>
    </>
  );
}
