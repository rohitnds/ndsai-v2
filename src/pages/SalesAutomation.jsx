import React, { useState } from "react";
import {
  Target,
  Flame,
  Gauge,
  ArrowUpRight,
  Plus,
  Zap,
  LineChart,
  Check,
  ShieldCheck,
  Workflow,
  Repeat,
  Filter,
} from "lucide-react";
import { ILLUSTRATIONS } from "@/pages/illustrations";
import { useEffect } from "react";

/* ------------------------------------------------------------------ */
/* helpers                                                             */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* Nav                                                                 */
/* ------------------------------------------------------------------ */
const Nav = () => (
  <nav
    data-testid="nav"
    className="bg-forest text-cream w-full sticky top-0 z-40 border-b border-forest-mid"
  >
    <div className="max-w-[1300px] mx-auto flex items-center justify-between px-6 md:px-10 py-4">
      <a
        data-testid="nav-logo"
        href="#top"
        className="flex items-center gap-2.5 font-medium text-[15px]"
      >
        <span
          className="w-2.5 h-2.5 rounded-full inline-block"
          style={{
            background: "var(--lime)",
            boxShadow: "0 0 0 4px rgba(201,245,66,.18)",
          }}
        />
        <span className="text-cream">
          nDimensions<span className="text-lime">.ai</span>
        </span>
      </a>
      <div className="hidden lg:flex items-center gap-8 text-sm text-cream-muted">
        {[
          "AI Services",
          "AI Agents",
          "Industries",
          "Use Cases",
          "Resources",
          "About",
        ].map((l) => (
          <span
            key={l}
            data-testid={`nav-${l.toLowerCase().replace(/\s+/g, "-")}`}
            className="hover:text-cream transition-colors cursor-pointer"
          >
            {l}
          </span>
        ))}
      </div>
      <div className="flex items-center gap-3">
        <span className="hidden sm:inline text-sm text-cream-muted hover:text-cream cursor-pointer">
          Explore AI Services
        </span>
        <button data-testid="nav-cta-audit" className="btn-lime text-sm">
          Book AI Growth Audit
        </button>
      </div>
    </div>
  </nav>
);

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */
const Hero = () => {
  const subServices = [
    { label: "Lead Generation", tag: "Acquire", tile: "tile-dashboard" },
    { label: "Lead Nurturing", tag: "Engage", tile: "tile-orange" },
    { label: "Lead Scoring", tag: "Qualify", tile: "tile-mint" },
    {
      label: "Retargeting Automation",
      tag: "Recover",
      tile: "tile-cream-warm",
    },
  ];

  return (
    <section
      id="top"
      data-testid="hero"
      className="bg-forest text-cream relative overflow-hidden grain"
    >
      <div className="max-w-[1300px] mx-auto px-6 md:px-10 pt-14 pb-24 md:pt-20 md:pb-28 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* left copy */}
          <div className="fade-up">
            <span data-testid="hero-eyebrow" className="eyebrow text-cream">
              AI Sales Automation
            </span>
            <h1
              data-testid="hero-title"
              className="mt-6 text-[44px] sm:text-[56px] lg:text-[68px] leading-[1.02] font-medium tracking-[-0.02em]"
            >
              Your sales team&apos;s{" "}
              <span className="serif text-lime">always-on</span>
              <br />
              revenue engine.
            </h1>
            <p
              data-testid="hero-subtitle"
              className="mt-6 text-[17px] text-cream-muted max-w-[520px] leading-relaxed"
            >
              Four connected AI systems that find, qualify, nurture and win back
              buyers — plugged straight into your CRM, WhatsApp, ads and
              website. No new tools. No new team. Just more pipeline.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <button data-testid="hero-cta-primary" className="btn-lime">
                Book AI Growth Audit
                <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
              </button>
              <button
                data-testid="hero-cta-secondary"
                className="btn-outline-cream"
              >
                See Sales Systems
              </button>
            </div>

            {/* mini trust row */}
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm text-cream-muted">
              {[
                "Works with HubSpot, Salesforce, Zoho",
                "WhatsApp + Meta CAPI native",
                "Live in 4–6 weeks",
              ].map((t) => (
                <span key={t} className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-lime" strokeWidth={2.5} />
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* right — 4 sub-service tiles */}
          <div
            data-testid="hero-tiles"
            className="grid grid-cols-2 gap-4 lg:gap-5"
          >
            {subServices.map((s, i) => {
              const Illustration = ILLUSTRATIONS[s.label];
              return (
                <a
                  key={s.label}
                  data-testid={`hero-tile-${s.label.toLowerCase().replace(/\s+/g, "-")}`}
                  href={`#${s.tag.toLowerCase()}`}
                  className={`${s.tile} relative rounded-2xl overflow-hidden aspect-[4/5] flex flex-col justify-end p-5 group cursor-pointer`}
                  style={{ animationDelay: `${i * 0.08}s` }}
                >
                  <Illustration className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:scale-[1.03] transition-transform duration-500 p-4" />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(7,26,18,0.85) 100%)",
                    }}
                  />
                  <div className="relative z-10">
                    <span className="text-[10px] tracking-[0.18em] uppercase text-cream-muted">
                      {s.tag}
                    </span>
                    <div className="serif text-[26px] text-cream leading-none mt-1">
                      {s.label}
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/* Stats bar                                                           */
/* ------------------------------------------------------------------ */

const steps = [
  {
    num: 1,
    title: "Lead Captured",
    sub: "Forms, ads, landing pages, WhatsApp",
    icon: (
      <svg
        width="58"
        height="52"
        viewBox="0 0 58 52"
        fill="none"
        stroke="#b5f23d"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="4" y="16" width="40" height="30" rx="4" />
        <path d="M4 22l20 13 20-13" />
        <rect x="24" y="2" width="22" height="20" rx="3" fill="#0e2b1e" />
        <circle cx="35" cy="9" r="4" />
        <line x1="27" y1="17" x2="43" y2="17" />
        <line x1="27" y1="13" x2="43" y2="13" />
      </svg>
    ),
  },
  {
    num: 2,
    title: "Smart Segmentation",
    sub: "Industry, source, intent, behaviour",
    icon: (
      <svg
        width="58"
        height="56"
        viewBox="0 0 58 56"
        fill="none"
        stroke="#b5f23d"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="16" cy="8" r="3.5" />
        <circle cx="29" cy="8" r="3.5" />
        <circle cx="42" cy="8" r="3.5" />
        <path d="M8 18h42L33 40v10l-8-5V40L8 18z" />
        <circle cx="29" cy="50" r="2.8" fill="#0e2b1e" stroke="#b5f23d" />
      </svg>
    ),
  },
  {
    num: 3,
    title: "Automated Nurturing",
    sub: "Email, WhatsApp, alerts, reminders",
    icon: (
      <svg
        width="64"
        height="56"
        viewBox="0 0 64 56"
        fill="none"
        stroke="#b5f23d"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="M10 4h22a4 4 0 014 4v12a4 4 0 01-4 4H18l-8 5v-5a4 4 0 01-4-4V8a4 4 0 014-4z"
          strokeDasharray="5 3"
        />
        <rect x="30" y="24" width="28" height="20" rx="4" />
        <path d="M30 30l14 7 14-7" />
        <path d="M20 46l-4 4-4-4" strokeDasharray="3 2" />
        <line x1="16" y1="50" x2="16" y2="42" strokeDasharray="3 2" />
      </svg>
    ),
  },
  {
    num: 4,
    title: "Engagement Analytics",
    sub: "Opens, clicks, replies, drop-offs",
    icon: (
      <svg
        width="60"
        height="54"
        viewBox="0 0 60 54"
        fill="none"
        stroke="#b5f23d"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="4" y="36" width="9" height="14" rx="2" />
        <rect x="18" y="26" width="9" height="24" rx="2" opacity="0.7" />
        <rect
          x="32"
          y="14"
          width="9"
          height="36"
          rx="2"
          fill="#b5f23d"
          stroke="#b5f23d"
        />
        <path d="M7 28 20 18 35 10 52 4" strokeWidth="1.7" />
        <circle cx="52" cy="4" r="3" fill="#b5f23d" stroke="#b5f23d" />
      </svg>
    ),
  },
  {
    num: 5,
    title: "Lead Scoring",
    sub: "Intent score, fit score, urgency score",
    icon: (
      <svg
        width="60"
        height="56"
        viewBox="0 0 60 56"
        fill="none"
        stroke="#b5f23d"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="24" cy="14" r="10" />
        <circle cx="24" cy="14" r="6" />
        <path d="M10 50c0-7.7 6.3-14 14-14" />
        <circle
          cx="46"
          cy="40"
          r="12"
          fill="#b5f23d"
          stroke="#102015"
          strokeWidth="1.8"
        />
        <text
          x="46"
          y="44.5"
          textAnchor="middle"
          fontSize="10"
          fontWeight="700"
          fill="#0e2b1e"
          fontFamily="sans-serif"
          stroke="none"
        >
          92
        </text>
      </svg>
    ),
  },
  {
    num: 6,
    title: "CRM + Sales Handoff",
    sub: "Sync, assign, notify, follow-up",
    icon: (
      <svg
        width="66"
        height="56"
        viewBox="0 0 66 56"
        fill="none"
        stroke="#b5f23d"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="4" y="8" width="40" height="40" rx="5" />
        <text
          x="10"
          y="24"
          fontSize="8"
          fontWeight="700"
          fill="#b5f23d"
          stroke="none"
          fontFamily="sans-serif"
          letterSpacing="0.5"
        >
          CRM
        </text>
        <line x1="10" y1="30" x2="34" y2="30" />
        <line x1="10" y1="36" x2="34" y2="36" />
        <line x1="10" y1="42" x2="28" y2="42" />
        <circle cx="52" cy="20" r="9" fill="#0e2b1e" />
        <circle cx="52" cy="17" r="4.5" />
        <path d="M43 28c0-5 4-9 9-9" />
        <circle cx="52" cy="20" r="8.5" />
        <circle cx="52" cy="42" r="9" fill="#0e2b1e" />
        <path d="M47.5 42l3 3 6.5-6.5" strokeWidth="1.7" />
        <circle cx="52" cy="42" r="8.5" />
      </svg>
    ),
  },
];

const stats = [
  {
    num: "3.4×",
    head: "more sales-qualified leads",
    sub: "vs. non-automated funnels — nDimensions client average.",
  },
  {
    num: "68%",
    head: "faster lead follow-up",
    sub: "First response in under 60 seconds, day or night.",
  },
  {
    num: "45%",
    head: "lower cost per acquisition",
    sub: "By re-scoring, re-routing and retargeting the right buyers.",
  },
  {
    num: "20+",
    head: "native integrations",
    sub: "CRMs, ad platforms, WhatsApp, email and web analytics.",
  },
];

const Stats = () => {
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;1,400;1,500&display=swap";
    document.head.appendChild(link);
  }, []);

  return (
    <section
      data-testid="stats"
      className="text-dark"
      style={{ background: "#efe8dc" }}
    >
      <div className="max-w-[1300px] mx-auto px-6 md:px-10 py-20 md:py-28">
        {/* ── Flow card ── */}
        <div
          style={{
            background: "#efe8dc",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 22,
            padding: "44px 36px 36px",
            textAlign: "center",
          }}
        >
          <h2
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: "clamp(28px, 3.8vw, 52px)",
              fontWeight: 400,
              color: "#0e2a1e",
              lineHeight: 1.08,
              letterSpacing: "-0.01em",
              marginBottom: 10,
            }}
          >
            AI Sales Automation{" "}
            <span style={{ color: "#0e2b1f", fontStyle: "italic" }}>Flow</span>
          </h2>
          <p
            style={{
              fontSize: 13,
              color: "#7a9a7e",
              lineHeight: 1.6,
              marginBottom: 32,
            }}
          >
            Capture, segment, nurture, score and move every qualified lead into
            your sales pipeline automatically.
          </p>

          {/* Cards row */}
          <div style={{ display: "flex", alignItems: "stretch" }}>
            {steps.map((step, i) => (
              <div key={step.num} style={{ display: "contents" }}>
                <div
                  style={{
                    flex: 1,
                    background: "rgb(14 43 31)",
                    border: "1px solid rgb(14 43 31)",
                    borderRadius: 14,
                    padding: "16px 10px 20px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                    minWidth: 0,
                  }}
                >
                  {/* Badge */}
                  <div
                    style={{
                      width: 24,
                      height: 24,
                      background: "#b5f23d",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 11,
                      fontWeight: 700,
                      color: "#071409",
                      marginBottom: 12,
                      flexShrink: 0,
                    }}
                  >
                    {step.num}
                  </div>

                  {/* Icon */}
                  <div
                    style={{
                      width: 60,
                      height: 56,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: 12,
                    }}
                  >
                    {step.icon}
                  </div>

                  {/* Title */}
                  <p
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      fontSize: 14,
                      fontWeight: 400,
                      color: "rgb(239 232 220)",
                      marginBottom: 6,
                      lineHeight: 1.3,
                    }}
                  >
                    {step.title}
                  </p>

                  {/* Sub */}
                  <p
                    style={{
                      fontSize: 10,
                      color: "rgb(239 232 220)",
                      lineHeight: 1.55,
                    }}
                  >
                    {step.sub}
                  </p>
                </div>

                {/* Arrow separator */}
                {i < steps.length - 1 && (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      width: 22,
                    }}
                  >
                    <svg
                      width="16"
                      height="12"
                      viewBox="0 0 16 12"
                      fill="none"
                      stroke="#3d5e42"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M1 6h14M9 1l6 5-6 5" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Loop / cycle row */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              marginTop: 16,
              height: 32,
            }}
          >
            <svg
              width="100%"
              height="32"
              viewBox="0 0 200 32"
              preserveAspectRatio="none"
              style={{
                flex: 1,
                overflow: "visible",
                maxWidth: "calc(50% - 20px)",
              }}
            >
              <defs>
                <marker
                  id="aL"
                  viewBox="0 0 10 10"
                  refX="2"
                  refY="5"
                  markerWidth="5"
                  markerHeight="5"
                  orient="auto-start-reverse"
                >
                  <path
                    d="M8 1L2 5L8 9"
                    fill="none"
                    stroke="#0e2b1e"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </marker>
              </defs>
              <polyline
                points="200,2 3,2 3,30"
                fill="none"
                stroke="#0e2b1e"
                strokeWidth="1.5"
                markerEnd="url(#aL)"
              />
            </svg>

            <div
              style={{
                width: 30,
                height: 30,
                border: "1.5px solid #0e2b1e",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#0e2b1e"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M23 4v6h-6" />
                <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
              </svg>
            </div>

            <svg
              width="100%"
              height="32"
              viewBox="0 0 200 32"
              preserveAspectRatio="none"
              style={{
                flex: 1,
                overflow: "visible",
                maxWidth: "calc(50% - 20px)",
              }}
            >
              <defs>
                <marker
                  id="aR"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="5"
                  markerHeight="5"
                  orient="auto-start-reverse"
                >
                  <path
                    d="M2 1L8 5L2 9"
                    fill="none"
                    stroke="#0e2b1e"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </marker>
              </defs>
              <polyline
                points="0,2 197,2 197,30"
                fill="none"
                stroke="#0e2b1e"
                strokeWidth="1.5"
                markerEnd="url(#aR)"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* ── Divider ── */}
      {/* <div
          className="mt-16 mb-16 border-t border-cream-line"
          style={{ borderColor: "rgba(255,255,255,0.08)" }}
        /> */}

      {/* ── Stats ── */}
      {/* <span className="eyebrow" style={{ color: "#7a9a7e" }}>
          Success in numbers
        </span>
        <h2
          className="mt-5 text-[38px] md:text-[54px] leading-[1.05] max-w-3xl font-medium tracking-[-0.02em]"
          style={{ color: "#ede9e0" }}
        >
          Built to move the numbers{" "}
          <span className="serif" style={{ color: "#b5f23d" }}>
            that matter
          </span>
          .
        </h2>

        <div className="mt-14 grid md:grid-cols-2 gap-x-12 gap-y-10">
          {stats.map((s, i) => (
            <div
              key={s.num}
              data-testid={`stat-${i}`}
              className="flex items-start justify-between gap-8 pb-8"
              style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}
            >
              <div className="max-w-sm">
                <p
                  className="text-[15px] leading-relaxed"
                  style={{ color: "#ede9e0" }}
                >
                  {s.head}
                </p>
                <p className="mt-3 text-sm" style={{ color: "#7a9a7e" }}>
                  {s.sub}
                </p>
              </div>
              <div
                className="serif text-[68px] md:text-[86px] leading-none"
                style={{ color: "#b5f23d" }}
              >
                {s.num}
              </div>
            </div>
          ))}
        </div> */}
    </section>
  );
};

/* ------------------------------------------------------------------ */
/* Four capability cards                                               */
/* ------------------------------------------------------------------ */
const Capabilities = () => {
  const items = [
    {
      id: "acquire",
      icon: <Target className="w-5 h-5" strokeWidth={2} />,
      tag: "01 · Acquire",
      title: "Lead Generation",
      copy: "AI agents that hunt on autopilot — scraping intent signals, enriching prospects and pushing high-fit leads into your pipeline every single day.",
      bullets: [
        "Intent-based prospect discovery (LinkedIn, web, ad clicks)",
        "Auto-enriched profiles with firmographic + technographic data",
        "Multi-channel outbound: email, WhatsApp, LinkedIn DMs",
        "Warm handoff to sales with full conversation history",
      ],
      tile: "tile-dashboard",
    },
    {
      id: "engage",
      icon: <Flame className="w-5 h-5" strokeWidth={2} />,
      tag: "02 · Engage",
      title: "Lead Nurturing",
      copy: "Personalised, on-brand nurture journeys generated per lead — across email, WhatsApp and SMS — so no prospect ever goes cold in your CRM.",
      bullets: [
        "GPT-written sequences tuned to buyer stage & industry",
        "Behavioural triggers (email opens, page visits, replies)",
        "WhatsApp broadcast + 1:1 conversational nurture",
        "Auto-pause when a lead becomes sales-ready",
      ],
      tile: "tile-orange",
    },
    {
      id: "qualify",
      icon: <Gauge className="w-5 h-5" strokeWidth={2} />,
      tag: "03 · Qualify",
      title: "Lead Scoring",
      copy: "A live scoring model that reads intent, fit and engagement — routing hot leads to sales in seconds and quietly nurturing the rest until they're ready.",
      bullets: [
        "Fit score (ICP match) + intent score (behaviour)",
        "Real-time re-scoring on every touchpoint",
        "SLA-driven routing to the right rep, instantly",
        "Transparent 'why this score' explanations for sales",
      ],
      tile: "tile-mint",
    },
    {
      id: "recover",
      icon: <Repeat className="w-5 h-5" strokeWidth={2} />,
      tag: "04 · Recover",
      title: "Retargeting Automation",
      copy: "Bring lost, dormant and drop-off leads back — with AI-generated creative, Meta CAPI-tracked audiences and WhatsApp win-back flows that actually convert.",
      bullets: [
        "Server-side retargeting via Meta CAPI + Google Enhanced Conversions",
        "Auto-built lookalike & win-back audience segments",
        "AI-generated ad variants, refreshed weekly",
        "WhatsApp + email win-back journeys for cold CRM records",
      ],
      tile: "tile-cream-warm",
    },
  ];

  return (
    <section data-testid="capabilities" className="bg-cream text-dark">
      <div className="max-w-[1300px] mx-auto px-6 md:px-10 py-20 md:py-28">
        <span className="eyebrow">The Sales Engine</span>
        <h2 className="mt-5 text-[38px] md:text-[58px] leading-[1.03] max-w-4xl font-medium tracking-[-0.02em]">
          Four systems. <span className="serif">One sales engine.</span> Built
          to convert — end to end.
        </h2>
        <p className="mt-6 max-w-xl text-dark-muted text-[16px] leading-relaxed">
          Every stage of your funnel gets an AI layer that removes manual work,
          speeds up response, and compounds over time.
        </p>

        <div className="mt-16 grid md:grid-cols-2 gap-6 lg:gap-8">
          {items.map((item, i) => {
            const Illustration = ILLUSTRATIONS[item.title];
            return (
              <div
                key={item.id}
                id={item.id}
                data-testid={`cap-${item.id}`}
                className="card-cream p-6 md:p-8 flex flex-col"
              >
                <div
                  className={`${item.tile} rounded-xl overflow-hidden aspect-[16/9] mb-6 relative`}
                >
                  <Illustration className="absolute inset-0 w-full h-full p-6" />
                </div>
                <div className="flex items-start gap-4">
                  <div className="icon-tile">{item.icon}</div>
                  <div>
                    <div className="text-xs tracking-[0.16em] uppercase text-dark-muted font-medium">
                      {item.tag}
                    </div>
                    <h3 className="mt-1 text-[26px] md:text-[30px] font-medium leading-tight tracking-[-0.01em]">
                      {item.title}
                    </h3>
                  </div>
                </div>
                <p className="mt-4 text-[15.5px] text-dark-muted leading-relaxed">
                  {item.copy}
                </p>
                <ul className="mt-5 space-y-2.5">
                  {item.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-3 text-[14.5px] text-dark leading-relaxed"
                    >
                      <Check
                        className="w-4 h-4 text-forest mt-1 flex-shrink-0"
                        strokeWidth={2.5}
                        style={{ color: "var(--forest)" }}
                      />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/* How it works                                                        */
/* ------------------------------------------------------------------ */
const HowItWorks = () => {
  const steps = [
    {
      n: "01",
      t: "Growth Audit",
      d: "We map your funnel, tools and drop-off points — and pinpoint the 3 highest-leverage automations first.",
      icon: <Filter className="w-5 h-5" strokeWidth={2} />,
    },
    {
      n: "02",
      t: "Design",
      d: "We wireframe the AI systems, the data flow, and the KPIs each one moves — before a single line of code.",
      icon: <Workflow className="w-5 h-5" strokeWidth={2} />,
    },
    {
      n: "03",
      t: "Build & Wire",
      d: "AI agents, prompt logic, CRM & ad-platform integrations — deployed and connected to what you already use.",
      icon: <Zap className="w-5 h-5" strokeWidth={2} />,
    },
    {
      n: "04",
      t: "Optimise",
      d: "Weekly performance reviews, model tuning, and new plays added as your pipeline matures.",
      icon: <LineChart className="w-5 h-5" strokeWidth={2} />,
    },
  ];
  return (
    <section
      data-testid="how-it-works"
      className="bg-forest text-cream relative overflow-hidden"
    >
      <div className="max-w-[1300px] mx-auto px-6 md:px-10 py-20 md:py-28">
        <span className="eyebrow text-cream">How we build it</span>
        <h2 className="mt-5 text-[38px] md:text-[58px] leading-[1.03] max-w-3xl font-medium tracking-[-0.02em]">
          From audit to <span className="serif text-lime">production</span> in
          4–6 weeks.
        </h2>

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((s) => (
            <div
              key={s.n}
              data-testid={`step-${s.n}`}
              className="card-forest p-6"
            >
              <div
                className="icon-tile"
                style={{ background: "rgba(201,245,66,.12)" }}
              >
                {s.icon}
              </div>
              <div className="mt-6 serif text-[46px] leading-none text-lime">
                {s.n}
              </div>
              <h3 className="mt-3 text-[22px] font-medium text-cream">{s.t}</h3>
              <p className="mt-2 text-[14.5px] text-cream-muted leading-relaxed">
                {s.d}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/* Why nDimensions                                                     */
/* ------------------------------------------------------------------ */
const WhyUs = () => {
  const items = [
    {
      t: "Outcomes, not features",
      d: "Every system ties to a hard number — MQLs, response time, CAC, or hours saved.",
      icon: <Target className="w-5 h-5" strokeWidth={2} />,
    },
    {
      t: "Connected, not siloed",
      d: "Leads flow across gen → nurture → scoring → retargeting without manual handoffs.",
      icon: <Workflow className="w-5 h-5" strokeWidth={2} />,
    },
    {
      t: "Plugs into your stack",
      d: "HubSpot, Salesforce, Zoho, WhatsApp, Meta, Google Ads, Sheets — no rip-and-replace.",
      icon: <Repeat className="w-5 h-5" strokeWidth={2} />,
    },
    {
      t: "Owned by you",
      d: "You keep the data, the prompts, the models and the workflows. We hand it all over.",
      icon: <ShieldCheck className="w-5 h-5" strokeWidth={2} />,
    },
  ];
  return (
    <section data-testid="why-us" className="bg-cream text-dark">
      <div className="max-w-[1300px] mx-auto px-6 md:px-10 py-20 md:py-28">
        <span className="eyebrow">Why nDimensions</span>
        <h2 className="mt-5 text-[38px] md:text-[58px] leading-[1.03] max-w-3xl font-medium tracking-[-0.02em]">
          A sales AI partner that actually <span className="serif">ships</span>.
        </h2>
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((it, i) => (
            <div
              key={it.t}
              data-testid={`why-${i}`}
              className="p-6 border-t border-cream-line pt-8"
            >
              <div className="icon-tile">{it.icon}</div>
              <div className="text-xs tracking-[0.16em] uppercase text-dark-muted mt-6">
                0{i + 1}
              </div>
              <h3 className="mt-2 text-[22px] font-medium leading-tight">
                {it.t}
              </h3>
              <p className="mt-3 text-[14.5px] text-dark-muted leading-relaxed">
                {it.d}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/* Case studies                                                        */
/* ------------------------------------------------------------------ */
const Cases = () => {
  const cases = [
    {
      tag: "B2B SaaS",
      title: "Global SaaS platform",
      quote:
        "We doubled qualified pipeline in a quarter without adding a single SDR. The scoring model is now our best sales rep.",
      body: "Lead scoring + nurture stack reduced their sales cycle by 22% and lifted MQL→SQL conversion from 14% to 31%.",
    },
    {
      tag: "Retail",
      title: "Enterprise retail brand",
      quote:
        "For the first time our WhatsApp, ads and CRM speak the same language. Dormant customers are coming back on their own.",
      body: "Retargeting automation recovered 18% of dropped-off checkout and enquiry leads within 60 days.",
    },
  ];
  return (
    <section data-testid="cases" className="bg-forest text-cream">
      <div className="max-w-[1300px] mx-auto px-6 md:px-10 py-20 md:py-28">
        <span className="eyebrow text-cream">Customer stories</span>
        <h2 className="mt-5 text-[38px] md:text-[54px] leading-[1.05] max-w-3xl font-medium tracking-[-0.02em]">
          Real teams. <span className="serif text-lime">Real pipeline</span>.
        </h2>
        <div className="mt-14 grid md:grid-cols-2 gap-6">
          {cases.map((c, i) => (
            <article
              key={c.title}
              data-testid={`case-${i}`}
              className="card-forest p-8 md:p-10 relative overflow-hidden"
            >
              <div
                className="absolute inset-0 opacity-40"
                style={{
                  background:
                    "radial-gradient(circle at 20% 20%, rgba(201,245,66,0.18), transparent 55%)",
                }}
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(140deg, rgba(14,42,30,.85) 0%, rgba(14,42,30,.6) 100%)",
                }}
              />
              <div className="relative z-10">
                <span className="text-xs tracking-[0.16em] uppercase text-cream-muted">
                  Customer Story
                </span>
                <blockquote className="serif text-[26px] md:text-[30px] leading-[1.18] text-cream mt-4">
                  “{c.quote}”
                </blockquote>
                <p className="mt-6 text-[15px] text-cream-muted leading-relaxed max-w-lg">
                  <span className="text-cream font-medium">{c.title}</span> —{" "}
                  {c.body}
                </p>
                <div className="mt-8 flex items-center justify-between">
                  <span className="text-sm text-lime flex items-center gap-1.5 cursor-pointer">
                    Read the story <ArrowUpRight className="w-4 h-4" />
                  </span>
                  <span
                    className="text-[11px] tracking-[0.14em] uppercase px-3 py-1 rounded-full border"
                    style={{ borderColor: "rgba(239,232,220,.25)" }}
                  >
                    {c.tag}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/* Integrations strip                                                  */
/* ------------------------------------------------------------------ */
const Integrations = () => {
  const tools = [
    "HubSpot",
    "Salesforce",
    "Zoho CRM",
    "Pipedrive",
    "WhatsApp Business",
    "Meta Ads",
    "Google Ads",
    "LinkedIn Ads",
    "Segment",
    "Google Sheets",
    "Slack",
    "Zapier",
  ];
  return (
    <section
      data-testid="integrations"
      className="bg-cream-soft text-dark border-t border-cream-line"
    >
      <div className="max-w-[1300px] mx-auto px-6 md:px-10 py-16 md:py-20">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-10 items-start">
          <div>
            <span className="eyebrow">Native integrations</span>
            <h2 className="mt-4 text-[28px] md:text-[36px] leading-tight font-medium tracking-[-0.01em]">
              Plugs into the tools your{" "}
              <span className="serif">sales team</span> already lives in.
            </h2>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {tools.map((t) => (
              <span
                key={t}
                data-testid={`integration-${t.toLowerCase().replace(/\s+/g, "-")}`}
                className="px-4 py-2 rounded-full text-sm text-dark border border-cream-line bg-cream"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */
const FAQ = () => {
  const faqs = [
    {
      q: "Will this replace our sales team?",
      a: "No. It replaces the manual, repetitive work that keeps your sales team from actually selling — enrichment, first-touch replies, follow-ups, scoring, list-building. Reps close more because they only see hot, context-rich leads.",
    },
    {
      q: "Do we need a specific CRM to start?",
      a: "We work with HubSpot, Salesforce, Zoho, Pipedrive, Close and most modern CRMs. If your CRM has an API, we can wire the systems in. No CRM? We'll help you pick a lean one first.",
    },
    {
      q: "How long until we see results?",
      a: "First automation goes live in 2–3 weeks. The full 4-system sales engine (gen + nurture + scoring + retargeting) is usually live in 4–6 weeks, with measurable pipeline impact from week 6 onwards.",
    },
    {
      q: "What about data privacy and prompt IP?",
      a: "You own everything — the prompts, the models, the workflows, the data. We deploy inside your accounts (OpenAI/Anthropic/etc.), not ours. Full handover documentation included.",
    },
    {
      q: "Can this work with WhatsApp for lead follow-up?",
      a: "Yes — WhatsApp is a core channel. We use the official WhatsApp Business API for compliant broadcast, 1:1 conversational nurture, and retargeting win-back flows.",
    },
  ];
  const [open, setOpen] = useState(0);
  return (
    <section data-testid="faq" className="bg-cream text-dark">
      <div className="max-w-[1000px] mx-auto px-6 md:px-10 py-20 md:py-28">
        <span className="eyebrow">FAQs</span>
        <h2 className="mt-5 text-[38px] md:text-[54px] leading-[1.05] font-medium tracking-[-0.02em]">
          Frequently asked <span className="serif">questions</span>.
        </h2>
        <div className="mt-12">
          {faqs.map((f, i) => (
            <div key={f.q} data-testid={`faq-item-${i}`} className="faq-item">
              <button
                data-testid={`faq-trigger-${i}`}
                className="faq-trigger"
                data-open={open === i}
                onClick={() => setOpen(open === i ? -1 : i)}
              >
                <span>{f.q}</span>
                <Plus className="plus w-5 h-5" strokeWidth={2} />
              </button>
              {open === i && (
                <div data-testid={`faq-answer-${i}`} className="faq-answer">
                  {f.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/* CTA banner                                                          */
/* ------------------------------------------------------------------ */
const CTABanner = () => (
  <section data-testid="cta-banner" className="bg-forest-deep text-cream">
    <div className="max-w-[1300px] mx-auto px-6 md:px-10 py-20 md:py-28">
      <div className="grid lg:grid-cols-[1.4fr_1fr] gap-10 items-end">
        <div>
          <span className="eyebrow text-cream">Ready to build</span>
          <h2 className="mt-5 text-[42px] md:text-[64px] leading-[1.02] font-medium tracking-[-0.02em] max-w-3xl">
            Turn your CRM into a{" "}
            <span className="serif text-lime">revenue engine</span>.
          </h2>
          <p className="mt-6 text-cream-muted text-[16.5px] max-w-lg leading-relaxed">
            Start with a free AI Growth Audit. We&apos;ll map your funnel, spot
            the top 3 revenue leaks, and show you the exact AI systems that fix
            them — no pitch deck, just a working plan.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 lg:justify-end">
          <button data-testid="cta-primary" className="btn-lime">
            Book AI Growth Audit <ArrowUpRight className="w-4 h-4" />
          </button>
          <button data-testid="cta-secondary" className="btn-outline-cream">
            Explore AI Services
          </button>
        </div>
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */
const Footer = () => (
  <footer
    data-testid="footer"
    className="bg-forest-deep text-cream-muted border-t border-forest-mid"
  >
    <div className="max-w-[1300px] mx-auto px-6 md:px-10 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-sm">
      <div className="flex items-center gap-2.5">
        <span
          className="w-2 h-2 rounded-full"
          style={{ background: "var(--lime)" }}
        />
        <span className="text-cream">
          nDimensions<span className="text-lime">.ai</span>
        </span>
        <span className="ml-3 text-cream-muted">· AI Growth Studio</span>
      </div>
      <div className="flex items-center gap-6">
        <span className="cursor-pointer hover:text-cream">Privacy</span>
        <span className="cursor-pointer hover:text-cream">Terms</span>
        <span className="cursor-pointer hover:text-cream">Contact</span>
        <span>© 2026</span>
      </div>
    </div>
  </footer>
);

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */
const SalesAutomation = () => (
  <div data-testid="page-sales-automation" className="bg-cream min-h-screen">
    <Nav />
    <Hero />
    <Stats />
    <Capabilities />
    <HowItWorks />
    <WhyUs />
    <Cases />
    <Integrations />
    <FAQ />
    <CTABanner />
    <Footer />
  </div>
);

export default SalesAutomation;
