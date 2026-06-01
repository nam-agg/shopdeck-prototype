import React, { useState, useMemo } from "react";
import {
  Target, Sparkles, Globe, Megaphone, Tag, MessageCircle, Truck,
  ArrowLeft, ArrowRight, Check, Phone, ShieldCheck, Send,
  LayoutGrid, ShoppingCart, MapPin, Search, Gauge, FileText,
  TrendingUp, Repeat, Crosshair, Activity, Info, PhoneCall, Wallet
} from "lucide-react";

/* glossary — plain-English definitions surfaced via the (i) tooltip,
   so first-time sellers aren't lost on jargon like ROAS / RTO / NDR */
const TERMS = {
  ROAS: "Return on Ad Spend — revenue earned for every ₹1 spent on ads. 5x means ₹5 back for every ₹1 in.",
  RTO: "Return to Origin — an order that ships but comes back undelivered (refused or unreachable). Every RTO costs you shipping both ways.",
  NDR: "Non-Delivery Report — a failed delivery attempt. Acting on it fast often saves the order from becoming an RTO.",
  CAC: "Customer Acquisition Cost — what you spend on marketing to win one paying customer.",
  AOV: "Average Order Value — the typical amount a customer spends per order.",
  SEO: "Search Engine Optimisation — making your pages rank on Google so buyers find you without paid ads.",
  COD: "Cash on Delivery — paying in cash when the order arrives. Popular in India but carries higher return risk.",
  Prepaid: "Order paid online up-front. Far less likely to be returned than COD.",
};

/* ------------------------------------------------------------------ */
/*  ShopDeck — Smart Demo Intake (revised "Book a Free Demo" flow)    */
/*  Phase 1 prototype: entry → fork → [knows] / [describe] → handoff  */
/* ------------------------------------------------------------------ */

const C = {
  bg: "#070708",
  surface: "#141417",
  surface2: "#1B1B20",
  border: "#2A2A30",
  borderSoft: "#202026",
  blue: "#4F63E8",
  blueHover: "#5E70F0",
  blueSoft: "rgba(79,99,232,0.12)",
  blueBorder: "rgba(79,99,232,0.55)",
  text: "#F5F5F7",
  sub: "#8E8E98",
  subDim: "#62626B",
  green: "#34D399",
  greenSoft: "rgba(52,211,153,0.12)",
  wa: "#25D366",
};

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');
* { box-sizing: border-box; }
.sd-root { font-family: 'Poppins', sans-serif; -webkit-font-smoothing: antialiased; }
.sd-root ::selection { background: ${C.blueSoft}; }
.sd-step { animation: sdStep .45s cubic-bezier(.22,1,.36,1); }
@keyframes sdStep { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
@keyframes sdRise { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
.sd-rise { opacity: 0; animation: sdRise .5s cubic-bezier(.22,1,.36,1) forwards; }
.sd-input::placeholder { color: ${C.subDim}; }
.sd-input:focus { border-color: ${C.blueBorder} !important; box-shadow: 0 0 0 4px ${C.blueSoft}; }
.sd-card { transition: transform .18s ease, border-color .18s ease, background .18s ease, box-shadow .18s ease; }
.sd-card:hover { transform: translateY(-3px); border-color: ${C.blueBorder}; }
.sd-btn { transition: background .18s ease, transform .12s ease, opacity .18s ease; }
.sd-btn:not(:disabled):hover { background: ${C.blueHover}; }
.sd-btn:not(:disabled):active { transform: scale(.985); }
.sd-ghost { transition: color .18s ease, border-color .18s ease; }
.sd-ghost:hover { color: ${C.text}; border-color: ${C.border}; }
.sd-chip { transition: all .16s ease; }
.sd-chip:hover { border-color: ${C.blueBorder}; color: ${C.text}; }
.sd-wapulse { animation: waPulse 2.2s ease-in-out infinite; }
@keyframes waPulse { 0%,100%{ box-shadow: 0 0 0 0 rgba(37,211,102,.25);} 50%{ box-shadow: 0 0 0 10px rgba(37,211,102,0);} }
.sd-tip { position: relative; display: inline-flex; align-items: center; cursor: help; }
.sd-tip .sd-tip-body { visibility: hidden; opacity: 0; transition: opacity .16s ease; position: absolute; bottom: calc(100% + 8px); left: 50%; transform: translateX(-50%); width: 220px; background: #232329; color: #E9E9EE; border: 1px solid ${C.border}; border-radius: 10px; padding: 10px 12px; font-size: 11.5px; line-height: 1.5; font-weight: 400; z-index: 50; box-shadow: 0 12px 32px rgba(0,0,0,.5); text-transform: none; letter-spacing: 0; }
.sd-tip:hover .sd-tip-body, .sd-tip:focus .sd-tip-body, .sd-tip:focus-within .sd-tip-body { visibility: visible; opacity: 1; }
.sd-tip .sd-tip-body::after { content: ""; position: absolute; top: 100%; left: 50%; transform: translateX(-50%); border: 6px solid transparent; border-top-color: #232329; }
`;

/* ---------------------------- data ---------------------------- */
const SOLUTIONS = {
  website:    { icon: Globe,         title: "Website Building",       blurb: "Conversion-optimised D2C storefront, live in days" },
  marketing:  { icon: Megaphone,     title: "Performance Marketing",  blurb: "RTO-adjusted Facebook, Google & influencer campaigns" },
  conversion: { icon: Tag,           title: "Conversion Solutioning", blurb: "Smart offers, seasonal campaigns & 3-step checkout" },
  whatsapp:   { icon: MessageCircle, title: "WhatsApp Engine",        blurb: "Cart retargeting, acquisition & order flows — your brand name" },
  shipping:   { icon: Truck,         title: "Shipping & RTO",         blurb: "12+ low-cost partners with RTO-reduction algorithms" },
};
const SOLUTION_ORDER = ["website", "marketing", "conversion", "whatsapp", "shipping"];

const PROBLEM_CHIPS = [
  { label: "I don't have a website yet",        sol: "website" },
  { label: "My site doesn't convert visitors",  sol: "conversion" },
  { label: "Ads aren't profitable / CAC too high", sol: "marketing" },
  { label: "Too many returns (high RTO)",        sol: "shipping" },
  { label: "Customers abandon their carts",      sol: "whatsapp" },
  { label: "I don't know where to start",        sol: "website" },
];

const KEYWORDS = {
  website:    ["website", "site", "store", "storefront", "online", "shopify", "no site", "build", "page"],
  marketing:  ["ad", "ads", "marketing", "facebook", "meta", "google", "instagram", "roas", "cac", "leads", "traffic", "reach", "influencer", "spend"],
  conversion: ["convert", "conversion", "offer", "discount", "sale", "checkout", "drop", "bounce", "add to cart"],
  whatsapp:   ["whatsapp", "abandon", "cart", "retarget", "follow up", "nudge", "repeat", "message"],
  shipping:   ["rto", "return", "returns", "delivery", "courier", "shipping", "cod", "ndr", "logistics"],
};

const REASONS = {
  website: "you need a storefront that's built to sell",
  marketing: "your growth is gated by marketing ROI",
  conversion: "traffic is coming but not converting",
  whatsapp: "you're losing buyers after they show intent",
  shipping: "returns are eating into your margins",
};

/* mapping engine (deterministic stand-in for the eventual AI mapper) */
function mapProblem(text, chips) {
  const score = {};
  SOLUTION_ORDER.forEach((k) => (score[k] = 0));
  chips.forEach((c) => (score[c] += 2));
  const t = (text || "").toLowerCase();
  Object.entries(KEYWORDS).forEach(([sol, words]) => {
    words.forEach((w) => { if (t.includes(w)) score[sol] += 1; });
  });
  let ranked = SOLUTION_ORDER.filter((k) => score[k] > 0).sort((a, b) => score[b] - score[a]);
  if (ranked.length === 0) ranked = ["website", "marketing"]; // sensible default
  return ranked.slice(0, 3);
}

/* real named clients from the brochure's public "brands working with us"
   wall — used as a credibility strip (name + soft outcome only).
   NOTE: specific P&L figures are intentionally NOT attributed to a named
   brand; the detailed numbers live in the anonymised case-study card. */
const CLIENT_BRANDS = {
  Fashion: [
    { name: "Rekhae Maniyar", note: "Saree & ethnic wear" },
    { name: "GoSriki", note: "Women's fashion" },
    { name: "London Hills", note: "Apparel" },
    { name: "Binnis Wardrobe", note: "Ethnic wear" },
  ],
  Beauty: [
    { name: "Fargo", note: "Lifestyle & personal care" },
    { name: "GoSriki", note: "Fashion & lifestyle" },
    { name: "London Hills", note: "Lifestyle" },
  ],
  "Home Decor": [
    { name: "Homerz", note: "Home & cushions" },
    { name: "D'Decora", note: "Home decor" },
    { name: "LimeStone", note: "Home & living" },
    { name: "Krish-e by Mahindra", note: "Lifestyle" },
  ],
  Others: [
    { name: "Krish-e by Mahindra", note: "Multi-category" },
    { name: "Fargo", note: "Lifestyle" },
    { name: "Homerz", note: "Home" },
    { name: "LimeStone", note: "Living" },
  ],
};

/* real ShopDeck case studies (anonymised P&L, as in the brochure) */
const BRAND_PROOF = {
  Fashion: { name: "Delhi-based Kurti brand", run: "₹5 Cr+ yearly NMV", rto: "27%", profit: "3.3%", note: "Scaled to 13,500+ monthly orders while holding net profit positive." },
  "Home Decor": { name: "Panipat-based Bedsheet brand", run: "₹55 L+ monthly sales", rto: "23%", profit: "4.6%", note: "Grew orders 77% in three months with RTO-adjusted scaling." },
  Beauty: { name: "Mumbai-based Personal-care brand", run: "₹2 Cr+ yearly revenue", rto: "18%", profit: "6.1%", note: "Built repeat-purchase flows that lifted net margin quarter on quarter." },
  Others: { name: "Mumbai-based Jewellery brand", run: "₹7 Cr+ yearly revenue", rto: "12%", profit: "8.3%", note: "Kept RTO low and net profit near 8–9% across quarters." },
};

/* ----------------------- Phase 2 data ----------------------- */
/* category-tuned default palettes (used when no site URL is given) */
const CATEGORY_PALETTES = {
  Fashion:      ["#B23A48", "#1F2A44", "#C99700"],
  Beauty:       ["#C2569A", "#7A4B9E", "#E08B8B"],
  "Home Decor": ["#2F6E5B", "#8A5A2B", "#445C7A"],
  Others:       [C.blue, "#0F9D8C", "#D9772E"],
};

/* per-category context: what they sell + the problems they actually hit */
const CATEGORY_PROFILE = {
  Fashion: {
    noun: "saree", plural: "kurtis & sarees",
    problems: ["Size/fit returns inflate RTO", "Seasonal demand swings hard", "Heavy COD dependence"],
    seoTerms: ["banarasi saree online", "cotton kurti set", "party wear lehenga"],
  },
  Beauty: {
    noun: "serum", plural: "skincare & makeup",
    problems: ["Trust & authenticity doubts", "Repeat-purchase is everything", "Ingredient/claim education"],
    seoTerms: ["vitamin c serum", "matte lipstick long stay", "sulphate free shampoo"],
  },
  "Home Decor": {
    noun: "cushion", plural: "home & decor pieces",
    problems: ["High shipping cost on bulky items", "Damage-in-transit returns", "Long consideration cycles"],
    seoTerms: ["cotton bedsheet double bed", "decorative cushion covers", "table runner set"],
  },
  Others: {
    noun: "product", plural: "products",
    problems: ["Standing out in a crowded niche", "Educating first-time buyers", "Keeping CAC sustainable"],
    seoTerms: ["best {category} online", "buy {category} india", "{category} price"],
  },
};

/* deterministic "palette extraction" stand-in for a real site scrape */
function simulatePalette(url) {
  let h = 0;
  for (let i = 0; i < url.length; i++) h = (h * 31 + url.charCodeAt(i)) >>> 0;
  const base = h % 360;
  const hsl = (off, s, l) => `hsl(${(base + off) % 360}, ${s}%, ${l}%)`;
  return [hsl(0, 58, 46), hsl(28, 42, 30), hsl(-32, 50, 52)];
}

/* sample WhatsApp flows shown in the WhatsApp Engine showcase */
const WA_FLOWS = [
  {
    key: "confirm", label: "Order confirmation + tracking",
    strategy: "Fire instantly on order — sets a trusted, branded tone and slashes 'where is my order' tickets.",
    msg: ["Order confirmed! ✅", "Hi {name}, thanks for shopping with {brand}. Your order is being packed — we'll notify you once it ships. 📦", "Track order ›"],
  },
  {
    key: "cart", label: "Cart drop-off retargeting",
    strategy: "Nudge abandoners within an hour with a time-boxed offer — typically the single highest-ROI WhatsApp flow.",
    msg: ["🛒 Still thinking it over?", "Your {item} is waiting! Grab it now — extra 10% off, valid for the next 2 hours ⏳", "Complete my order ›"],
  },
  {
    key: "chatbot", label: "Chatbot support, built-in",
    strategy: "Deflect routine queries 24×7 — order status, sizing, returns — in your brand name, no human needed.",
    msg: ["Hi, I'm your {brand} assistant 🤖", "Tap a menu option for instant help:", "📦 Track order   ↩️ Return   💬 Talk to us"],
  },
  {
    key: "ndr", label: "Delivery-failure (NDR) feedback",
    strategy: "Catch failed deliveries the same day and let the customer re-confirm — directly pulls RTO down.",
    msg: ["Delivery couldn't be completed today 📦", "Reply with a preferred time and we'll re-attempt — or pick a new slot below.", "Select delivery date ›"],
  },
];

/* showcase content per solution (lighter ones reuse strategy cards) */
const SHOWCASE = {
  marketing: {
    headline: "Marketing that's measured on profit, not vanity reach",
    cards: [
      ["RTO-adjusted scaling", "We scale spend on profiles & geographies that actually convert and deliver — not just cheap clicks."],
      ["Target 5x ROAS in ₹30k", "Most brands hit a >5x return within their first ~₹30k of continuous, optimised spend."],
      ["Lookalike + retargeting", "Smart retargeting on cart visitors and lookalikes of your best buyers across Meta, Google & YouTube."],
      ["Weekly P&L troubleshoot", "Every week your account is tuned at product, campaign, pincode & gender level for ROI."],
    ],
  },
  conversion: {
    headline: "Turn the traffic you already have into orders",
    cards: [
      ["3-step checkout", "A stripped, mobile-first checkout that removes the friction where most carts die."],
      ["Smart product widgets", "Bestsellers, testimonials & recent-purchase nudges placed where they lift conversion."],
      ["Seasonal campaign engine", "Festive & sale campaigns wired in, ready to launch without a designer."],
      ["Post-purchase offers", "Unlock a next-order coupon right after checkout to drive repeat cart value."],
    ],
  },
  shipping: {
    headline: "Protect your margins from returns",
    cards: [
      ["12+ low-cost partners", "Auto-route each order to the best-priced, best-performing courier for that pincode."],
      ["RTO below 35%", "Customer-flagging algorithms + RTO-adjusted marketing pull returns down to a healthy band."],
      ["Auto address fill", "Verified addresses for 5Cr+ ShopDeck customers reduce failed deliveries at the source."],
      ["NDR calling", "Failed deliveries are chased the same day so they convert instead of bouncing back."],
    ],
  },
};

/* ---------------------------- atoms ---------------------------- */
function Logo() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
      <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
        <rect x="9.5" y="3.5" width="17" height="17" rx="4.5" stroke={C.blue} strokeWidth="3" />
        <rect x="3.5" y="9.5" width="17" height="17" rx="4.5" fill={C.bg} stroke={C.blue} strokeWidth="3" />
      </svg>
      <span style={{ color: C.text, fontWeight: 700, fontSize: 22, letterSpacing: -0.5 }}>ShopDeck</span>
    </div>
  );
}

function ProgressBar({ pct }) {
  return (
    <div style={{ height: 3, width: "100%", background: C.borderSoft, borderRadius: 99, overflow: "hidden" }}>
      <div style={{ height: "100%", width: `${pct}%`, background: C.blue, borderRadius: 99, transition: "width .5s cubic-bezier(.22,1,.36,1)" }} />
    </div>
  );
}

function PrimaryButton({ children, disabled, onClick }) {
  return (
    <button
      className="sd-btn"
      disabled={disabled}
      onClick={onClick}
      style={{
        width: "100%", border: "none", cursor: disabled ? "not-allowed" : "pointer",
        background: disabled ? "#3A3A40" : C.blue, color: disabled ? C.sub : "#fff",
        fontFamily: "inherit", fontWeight: 600, fontSize: 16, padding: "16px 20px",
        borderRadius: 99, opacity: disabled ? 0.7 : 1,
        display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
      }}
    >
      {children}
    </button>
  );
}

function BackBtn({ onClick }) {
  return (
    <button
      className="sd-ghost"
      onClick={onClick}
      style={{
        display: "flex", alignItems: "center", gap: 6, background: "none", border: "none",
        color: C.sub, fontFamily: "inherit", fontSize: 14, cursor: "pointer", padding: 0,
      }}
    >
      <ArrowLeft size={16} /> Back
    </button>
  );
}

function Field({ label, hint, children }) {
  return (
    <div style={{ marginBottom: 22 }}>
      <div style={{ color: C.text, fontSize: 14.5, fontWeight: 500, marginBottom: hint ? 4 : 10 }}>{label}</div>
      {hint && <div style={{ color: C.subDim, fontSize: 12.5, marginBottom: 12, lineHeight: 1.5 }}>{hint}</div>}
      {children}
    </div>
  );
}

/* pill-style single/multi options */
function Pills({ options, value, onChange, multi }) {
  const arr = multi ? value : [value];
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
      {options.map((opt) => {
        const active = arr.includes(opt);
        return (
          <button
            key={opt}
            onClick={() => {
              if (multi) onChange(active ? value.filter((v) => v !== opt) : [...value, opt]);
              else onChange(opt);
            }}
            className="sd-chip"
            style={{
              fontFamily: "inherit", fontSize: 14, cursor: "pointer",
              padding: "10px 16px", borderRadius: 99,
              border: `1.5px solid ${active ? C.blueBorder : C.border}`,
              background: active ? C.blueSoft : "transparent",
              color: active ? "#fff" : C.sub, fontWeight: active ? 500 : 400,
            }}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}

/* ---------------------- Phase 2 components ---------------------- */

/* a small, brand-themed storefront mockup rendered with CSS */
function StorePreview({ accent, category, brand, variant }) {
  const tint = `${accent}22`;
  const layouts = {
    classic: { hero: "Festive Edit", grid: 4 },
    bold:    { hero: "New Arrivals", grid: 6 },
    minimal: { hero: "The Essentials", grid: 4 },
  };
  const L = layouts[variant] || layouts.classic;
  return (
    <div style={{ borderRadius: 12, overflow: "hidden", border: `1px solid ${C.border}`, background: "#fff", boxShadow: "0 10px 30px rgba(0,0,0,.35)" }}>
      {/* top bar */}
      <div style={{ background: accent, color: "#fff", padding: "8px 12px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 0.4 }}>{brand || "YOUR BRAND"}</span>
        <span style={{ fontSize: 9, opacity: 0.85 }}>HOME · SHOP · BESTSELLERS</span>
      </div>
      {/* hero */}
      <div style={{ background: tint, padding: "16px 12px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontSize: 7, color: accent, fontWeight: 700, letterSpacing: 1 }}>{variant === "bold" ? "UPTO 50% OFF" : "SHOP THE"}</div>
          <div style={{ fontSize: 15, fontWeight: 800, color: "#1A1A1A", lineHeight: 1.1, marginTop: 2 }}>{L.hero}</div>
          <div style={{ marginTop: 8, display: "inline-block", background: accent, color: "#fff", fontSize: 8, fontWeight: 700, padding: "4px 10px", borderRadius: 99 }}>SHOP NOW</div>
        </div>
        <div style={{ width: 46, height: 46, borderRadius: 8, background: accent, opacity: 0.25 }} />
      </div>
      {/* product grid */}
      <div style={{ padding: 10, display: "grid", gridTemplateColumns: `repeat(${L.grid === 6 ? 3 : 2}, 1fr)`, gap: 7 }}>
        {Array.from({ length: L.grid }).map((_, i) => (
          <div key={i} style={{ borderRadius: 6, overflow: "hidden", border: "1px solid #EEE" }}>
            <div style={{ height: 34, background: `linear-gradient(135deg, ${tint}, ${accent}44)` }} />
            <div style={{ padding: "4px 5px" }}>
              <div style={{ height: 4, width: "80%", background: "#E5E5E5", borderRadius: 2 }} />
              <div style={{ height: 4, width: "40%", background: accent, borderRadius: 2, marginTop: 4 }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* WhatsApp flow card with phone mock + strategy + copy */
function WaFlowCard({ flow, brand, category, delay }) {
  const profile = CATEGORY_PROFILE[category] || CATEGORY_PROFILE.Others;
  const fill = (s) => s.replace(/{name}/g, "Priya").replace(/{brand}/g, brand || "your brand").replace(/{item}/g, profile.noun);
  return (
    <div className="sd-rise" style={{ animationDelay: `${delay}ms`, display: "flex", gap: 16, background: C.surface, border: `1px solid ${C.border}`, borderRadius: 14, padding: 16, alignItems: "stretch" }}>
      {/* phone */}
      <div style={{ width: 150, flexShrink: 0, background: "#0B141A", borderRadius: 12, border: "5px solid #20303A", padding: 8, display: "flex", flexDirection: "column", gap: 6 }}>
        {flow.msg.map((m, i) => {
          const isBtn = m.endsWith("›");
          return isBtn ? (
            <div key={i} style={{ textAlign: "center", color: C.wa, border: `1px solid ${C.wa}`, borderRadius: 8, fontSize: 9.5, fontWeight: 600, padding: "5px 6px" }}>{fill(m)}</div>
          ) : (
            <div key={i} style={{ alignSelf: "flex-start", background: "#1F2C33", color: "#E9EDF0", padding: "7px 9px", borderRadius: "3px 9px 9px 9px", fontSize: 9.8, lineHeight: 1.45, maxWidth: "94%" }}>{fill(m)}</div>
          );
        })}
      </div>
      {/* copy */}
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 14.5, fontWeight: 600, marginBottom: 6 }}>{flow.label}</div>
        <div style={{ color: C.sub, fontSize: 12.8, lineHeight: 1.55 }}>{flow.strategy}</div>
      </div>
    </div>
  );
}

/* fork choice card — module scope (avoids remount-on-render anti-pattern) */
function ForkCard({ icon: Icon, title, desc, tag, onClick, delay }) {
  return (
    <button
      onClick={onClick}
      className="sd-card sd-rise"
      style={{
        textAlign: "left", cursor: "pointer", flex: 1, minWidth: 230,
        background: C.surface, border: `1px solid ${C.border}`, borderRadius: 18, padding: 24,
        animationDelay: `${delay}ms`, display: "flex", flexDirection: "column", gap: 14,
      }}
    >
      <div style={{ width: 46, height: 46, borderRadius: 12, background: C.blueSoft, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Icon size={22} color={C.blue} />
      </div>
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
          <span style={{ fontSize: 17, fontWeight: 600 }}>{title}</span>
          {tag && <span style={{ fontSize: 10.5, fontWeight: 600, color: C.green, background: C.greenSoft, padding: "2px 8px", borderRadius: 99 }}>{tag}</span>}
        </div>
        <div style={{ color: C.sub, fontSize: 13.5, lineHeight: 1.5 }}>{desc}</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 6, color: C.blue, fontSize: 13.5, fontWeight: 500, marginTop: 2 }}>
        Continue <ArrowRight size={15} />
      </div>
    </button>
  );
}

/* inline glossary term — shows an (i) badge with a hover/tap definition */
function Term({ k }) {
  if (!TERMS[k]) return <span>{k}</span>;
  return (
    <span className="sd-tip" tabIndex={0}>
      <span style={{ borderBottom: `1px dotted ${C.sub}` }}>{k}</span>
      <Info size={12} color={C.sub} style={{ marginLeft: 3, marginBottom: 6 }} />
      <span className="sd-tip-body">{TERMS[k]}</span>
    </span>
  );
}

/* icon-led feature card — roomier than a plain text block, optional (i) term */
function FeatureCard({ icon: Icon, title, body, term, delay }) {
  return (
    <div className="sd-rise" style={{ animationDelay: `${delay || 0}ms`, background: C.surface, border: `1px solid ${C.border}`, borderRadius: 14, padding: "16px 16px 17px" }}>
      <div style={{ width: 36, height: 36, borderRadius: 10, background: C.blueSoft, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 12 }}>
        <Icon size={18} color={C.blue} />
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 5, flexWrap: "wrap" }}>
        <span style={{ fontSize: 14, fontWeight: 600 }}>{title}</span>
        {term && <Term k={term} />}
      </div>
      <div style={{ color: C.sub, fontSize: 12.8, lineHeight: 1.55 }}>{body}</div>
    </div>
  );
}

function StrategyCard({ title, body, delay }) {
  return (
    <div className="sd-rise" style={{ animationDelay: `${delay}ms`, background: C.surface, border: `1px solid ${C.border}`, borderRadius: 14, padding: "16px 18px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 7 }}>
        <span style={{ width: 7, height: 7, borderRadius: 99, background: C.blue }} />
        <span style={{ fontSize: 14.5, fontWeight: 600 }}>{title}</span>
      </div>
      <div style={{ color: C.sub, fontSize: 13, lineHeight: 1.55 }}>{body}</div>
    </div>
  );
}

/* real-brand proof card — anonymised P&L (matches brochure), tailored note per solution */
function ProofCard({ category, solution }) {
  const p = BRAND_PROOF[category] || BRAND_PROOF.Others;
  const solNote = {
    website: "Their conversion-optimised store + 3-step checkout lifted order volume fast.",
    marketing: "RTO-adjusted ad scaling got them past 5x ROAS without burning margin.",
    conversion: "Smart product widgets + a shorter checkout cut cart drop-offs sharply.",
    whatsapp: "Cart-recovery & NDR flows on WhatsApp clawed back orders that would've been lost.",
    shipping: "Pincode-level courier routing + NDR calling pulled RTO into a healthy band.",
  }[solution] || p.note;
  const Metric = ({ v, l, tone }) => (
    <div style={{ textAlign: "center", flex: 1 }}>
      <div style={{ fontSize: 19, fontWeight: 700, color: tone || C.text }}>{v}</div>
      <div style={{ fontSize: 10.5, color: C.subDim, marginTop: 2 }}>{l}</div>
    </div>
  );
  return (
    <div style={{ background: `linear-gradient(135deg, ${C.surface}, ${C.surface2})`, border: `1px solid ${C.border}`, borderRadius: 14, padding: "18px 20px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
        <span style={{ fontSize: 10.5, fontWeight: 700, color: C.green, background: C.greenSoft, padding: "3px 9px", borderRadius: 99 }}>REAL SHOPDECK BRAND</span>
      </div>
      <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 2 }}>{p.name}</div>
      <div style={{ color: C.sub, fontSize: 12.8, marginBottom: 14, lineHeight: 1.5 }}>{solNote}</div>
      <div style={{ display: "flex", gap: 8, background: C.bg, borderRadius: 10, padding: "12px 10px" }}>
        <Metric v={p.run.split(" ").slice(0, 2).join(" ")} l="run rate" tone={C.text} />
        <div style={{ width: 1, background: C.borderSoft }} />
        <Metric v={p.rto} l="RTO" tone="#E0995E" />
        <div style={{ width: 1, background: C.borderSoft }} />
        <Metric v={p.profit} l="net profit" tone={C.green} />
      </div>
      <div style={{ color: C.subDim, fontSize: 10, marginTop: 8, lineHeight: 1.4 }}>Representative {category || "D2C"} brand on ShopDeck · figures from published case studies.</div>
    </div>
  );
}

/* named-client credibility strip — real brands from the brochure, by category */
function ClientStrip({ category }) {
  const brands = CLIENT_BRANDS[category] || CLIENT_BRANDS.Others;
  return (
    <div style={{ background: C.surface, border: `1px solid ${C.borderSoft}`, borderRadius: 14, padding: "16px 18px" }}>
      <div style={{ fontSize: 12, fontWeight: 600, color: C.subDim, marginBottom: 12, letterSpacing: 0.4, textTransform: "uppercase" }}>
        {category || "D2C"} brands already growing with ShopDeck
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
        {brands.map((b, i) => (
          <div key={b.name} className="sd-rise" style={{ animationDelay: `${i * 70}ms`, display: "flex", alignItems: "center", gap: 10, background: C.bg, border: `1px solid ${C.borderSoft}`, borderRadius: 10, padding: "9px 13px" }}>
            <span style={{ width: 26, height: 26, borderRadius: 7, background: C.blueSoft, color: C.blue, fontWeight: 700, fontSize: 12, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              {b.name.charAt(0)}
            </span>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: C.text, lineHeight: 1.1 }}>{b.name}</div>
              <div style={{ fontSize: 10.5, color: C.subDim, marginTop: 1 }}>{b.note}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* interactive performance-marketing projection (slider-driven) */
function MarketingSimulator({ accent, category }) {
  const [perDay, setPerDay] = React.useState(1000);
  const monthly = perDay * 30;
  const roas = 5.2;                       // ShopDeck target: >5x within continuous spend
  const revenue = Math.round(monthly * roas);
  const aov = { Fashion: 1450, Beauty: 750, "Home Decor": 1650, Others: 1100 }[category] || 1100;
  const deliveredOrders = Math.round((revenue * 0.78) / aov); // ~22% RTO/cancel buffer
  const fmt = (n) => "₹" + n.toLocaleString("en-IN");
  return (
    <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 16, padding: 22 }}>
      <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>Try it: your marketing math</div>
      <div style={{ color: C.sub, fontSize: 12.8, marginBottom: 18 }}>Drag your daily ad spend — see the profit-first projection for a {category || "D2C"} brand.</div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 8 }}>
        <span style={{ color: C.sub, fontSize: 13 }}>Daily ad spend</span>
        <span style={{ color: C.text, fontSize: 20, fontWeight: 700 }}>{fmt(perDay)}<span style={{ fontSize: 12, color: C.subDim, fontWeight: 400 }}>/day</span></span>
      </div>
      <input
        type="range" min={1000} max={10000} step={500} value={perDay}
        onChange={(e) => setPerDay(Number(e.target.value))}
        style={{ width: "100%", accentColor: accent, marginBottom: 6, cursor: "pointer" }}
      />
      <div style={{ display: "flex", justifyContent: "space-between", color: C.subDim, fontSize: 11, marginBottom: 20 }}>
        <span>₹1k</span><span>₹10k</span>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
        {[
          [fmt(monthly), "monthly spend", C.text, null],
          ["~" + roas + "x", "target ROAS", accent, "ROAS"],
          [fmt(revenue), "projected revenue", C.green, null],
        ].map(([v, l, tone, term]) => (
          <div key={l} style={{ background: C.bg, borderRadius: 10, padding: "14px 10px", textAlign: "center" }}>
            <div style={{ fontSize: 17, fontWeight: 700, color: tone }}>{v}</div>
            <div style={{ fontSize: 10.5, color: C.subDim, marginTop: 3, display: "flex", alignItems: "center", justifyContent: "center", gap: 3 }}>
              {term ? <Term k={term} /> : l}
            </div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 12, background: C.blueSoft, borderRadius: 10, padding: "10px 14px", fontSize: 12.5, color: C.sub, lineHeight: 1.5 }}>
        ≈ <b style={{ color: C.text }}>{deliveredOrders.toLocaleString("en-IN")} delivered orders/month</b>, with spend scaled only on profiles that actually convert & deliver — not just cheap clicks.
      </div>
    </div>
  );
}

/* interactive conversion demo — checkout toggle + smart-widget switches */
function ConversionDemo({ accent, brand, category }) {
  const [threeStep, setThreeStep] = React.useState(true);
  const [widgets, setWidgets] = React.useState({ bestseller: true, reviews: true, recent: false });
  const steps5 = ["Cart", "Login", "Address", "Summary", "Payment"];
  const steps3 = ["Cart", "Address + Pay", "Done"];
  const steps = threeStep ? steps3 : steps5;
  const toggle = (k) => setWidgets((w) => ({ ...w, [k]: !w[k] }));

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
      {/* checkout toggle */}
      <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 16, padding: 18 }}>
        <div style={{ fontSize: 13.5, fontWeight: 600, marginBottom: 12 }}>Checkout length</div>
        <div style={{ display: "flex", background: C.bg, borderRadius: 99, padding: 3, marginBottom: 16 }}>
          {[["Typical", false], ["ShopDeck", true]].map(([lbl, val]) => (
            <button key={lbl} onClick={() => setThreeStep(val)}
              style={{ flex: 1, border: "none", cursor: "pointer", fontFamily: "inherit", fontSize: 12.5, fontWeight: 600, padding: "8px", borderRadius: 99, background: threeStep === val ? accent : "transparent", color: threeStep === val ? "#fff" : C.sub }}>
              {lbl}
            </button>
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
          {steps.map((s, i) => (
            <div key={s} className="sd-rise" style={{ display: "flex", alignItems: "center", gap: 9, fontSize: 12.5, color: C.text }}>
              <span style={{ width: 20, height: 20, borderRadius: 99, background: accent, color: "#fff", fontSize: 10, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{i + 1}</span>
              {s}
            </div>
          ))}
        </div>
        <div style={{ marginTop: 14, fontSize: 11.5, color: threeStep ? C.green : "#E0995E", fontWeight: 500 }}>
          {threeStep ? "Fewer steps → fewer drop-offs at the riskiest point." : "Every extra step bleeds carts."}
        </div>
      </div>

      {/* smart widgets on a mock product card */}
      <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 16, padding: 18 }}>
        <div style={{ fontSize: 13.5, fontWeight: 600, marginBottom: 12 }}>Smart product widgets</div>
        <div style={{ background: "#fff", borderRadius: 10, overflow: "hidden", marginBottom: 14 }}>
          <div style={{ height: 64, background: `linear-gradient(135deg, ${accent}33, ${accent})`, position: "relative" }}>
            {widgets.bestseller && <span style={{ position: "absolute", top: 8, left: 8, background: "#1A1A1A", color: "#fff", fontSize: 9, fontWeight: 700, padding: "3px 8px", borderRadius: 99 }}>★ BESTSELLER</span>}
          </div>
          <div style={{ padding: "8px 10px" }}>
            <div style={{ height: 5, width: "70%", background: "#E5E5E5", borderRadius: 2 }} />
            <div style={{ height: 5, width: "35%", background: accent, borderRadius: 2, marginTop: 6 }} />
            {widgets.reviews && <div style={{ fontSize: 10, color: "#666", marginTop: 7 }}>★★★★★ <span style={{ color: "#999" }}>(214 reviews)</span></div>}
            {widgets.recent && <div style={{ fontSize: 9.5, color: C.green, marginTop: 5, fontWeight: 600 }}>🔥 18 bought in the last 24h</div>}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {[["bestseller", "Bestseller badge"], ["reviews", "Ratings & reviews"], ["recent", "Recent-purchase nudge"]].map(([k, lbl]) => (
            <button key={k} onClick={() => toggle(k)}
              style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "transparent", border: "none", cursor: "pointer", fontFamily: "inherit", padding: 0 }}>
              <span style={{ fontSize: 12.5, color: C.text }}>{lbl}</span>
              <span style={{ width: 34, height: 19, borderRadius: 99, background: widgets[k] ? accent : C.border, position: "relative", transition: "background .18s" }}>
                <span style={{ position: "absolute", top: 2, left: widgets[k] ? 17 : 2, width: 15, height: 15, borderRadius: 99, background: "#fff", transition: "left .18s" }} />
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* lightweight tap-through in-chat demo (Phase 3 — kept intentionally light) */
function InteractiveChat({ accent, brand, category, topSolution, firstName, onFinish }) {
  const profile = CATEGORY_PROFILE[category] || CATEGORY_PROFILE.Others;
  const fill = (s) => s.replace(/{name}/g, firstName).replace(/{brand}/g, brand || "your brand").replace(/{item}/g, profile.noun);

  const scripts = {
    whatsapp: [
      { who: "bot", t: "Hi {name}! 👋 This is the demo of your cart-recovery flow." },
      { who: "bot", t: "Imagine a shopper added a {item} and left without paying…" },
      { who: "user", t: "Okay, show me", choice: true },
      { who: "bot", t: "🛒 Still thinking it over? Your {item} is waiting — extra 10% off for the next 2 hours ⏳" },
      { who: "bot", t: "That single nudge recovers a big slice of dropped carts — automatically, in your brand name." },
    ],
    website: [
      { who: "bot", t: "Hi {name}! 👋 Here's a peek at your storefront demo." },
      { who: "bot", t: "Your {item} pages come with bestseller widgets, reviews & a 3-step checkout built in." },
      { who: "user", t: "Looks clean — what about returns?", choice: true },
      { who: "bot", t: "Address autofill for 5Cr+ buyers + RTO-adjusted setup keeps failed deliveries low from day one." },
    ],
    marketing: [
      { who: "bot", t: "Hi {name}! 👋 Here's how we'd run marketing for {brand}." },
      { who: "bot", t: "We start small — ₹1,000/day — and scale only what delivers profit, not just clicks." },
      { who: "user", t: "How fast do I see returns?", choice: true },
      { who: "bot", t: "Most brands cross a 5x ROAS within their first ~₹30k of continuous, tuned spend 📈" },
      { who: "bot", t: "And every week your account is troubleshot at campaign, pincode & product level." },
    ],
    conversion: [
      { who: "bot", t: "Hi {name}! 👋 Let's lift conversions for {brand}." },
      { who: "bot", t: "Your checkout drops from 5 steps to 3 — fewer drop-offs at the riskiest moment." },
      { who: "user", t: "Nice — anything on the product page?", choice: true },
      { who: "bot", t: "Bestseller badges, reviews & recent-purchase nudges build trust right where buyers decide 🛒" },
    ],
    shipping: [
      { who: "bot", t: "Hi {name}! 👋 Let's protect {brand}'s margins from returns." },
      { who: "bot", t: "We flag risky orders, auto-route to the best courier per pincode & chase failed deliveries same-day." },
      { who: "user", t: "Will that actually lower my RTO?", choice: true },
      { who: "bot", t: "RTO-adjusted marketing + NDR calling typically pulls returns into a healthy band below 35% 📦" },
    ],
    default: [
      { who: "bot", t: "Hi {name}! 👋 This is a quick taste of how {brand} runs on ShopDeck." },
      { who: "bot", t: "Everything you saw — set up for you, then tuned weekly for profit." },
      { who: "user", t: "Got it, what's next?", choice: true },
      { who: "bot", t: "Whenever you're ready, you can get started below — no long sales call needed." },
    ],
  };
  const script = scripts[topSolution] || scripts.default;
  const [shown, setShown] = React.useState(1);
  const done = shown >= script.length;

  return (
    <div>
      <div style={{ background: "#0B141A", border: `1px solid ${C.border}`, borderRadius: 18, overflow: "hidden", maxWidth: 400, margin: "0 auto 18px", boxShadow: "0 24px 60px rgba(0,0,0,.5)" }}>
        <div style={{ background: "#1F2C33", padding: "12px 16px", display: "flex", alignItems: "center", gap: 11 }}>
          <div style={{ width: 36, height: 36, borderRadius: 99, background: accent, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <span style={{ color: "#fff", fontWeight: 700, fontSize: 14 }}>{(brand || "B").slice(0, 1).toUpperCase()}</span>
          </div>
          <div>
            <div style={{ color: "#fff", fontSize: 14, fontWeight: 600 }}>{brand || "Your Brand"}</div>
            <div style={{ color: "#8696A0", fontSize: 11.5 }}>powered by ShopDeck</div>
          </div>
        </div>
        <div style={{ padding: "16px 14px", display: "flex", flexDirection: "column", gap: 9, minHeight: 220 }}>
          {script.slice(0, shown).map((m, i) => (
            <div key={i} className="sd-rise" style={{
              alignSelf: m.who === "user" ? "flex-end" : "flex-start", maxWidth: "84%",
              background: m.who === "user" ? "#005C4B" : "#1F2C33", color: "#E9EDF0",
              padding: "9px 12px", borderRadius: m.who === "user" ? "10px 10px 3px 10px" : "3px 10px 10px 10px",
              fontSize: 13, lineHeight: 1.5,
            }}>
              {fill(m.t)}
            </div>
          ))}
        </div>
      </div>

      {!done ? (
        <PrimaryButton onClick={() => setShown((s) => Math.min(s + 1, script.length))}>
          Continue <ArrowRight size={17} />
        </PrimaryButton>
      ) : (
        <PrimaryButton onClick={onFinish}>
          See how to get started <ArrowRight size={18} />
        </PrimaryButton>
      )}
    </div>
  );
}

/* layout shell — defined at module scope so it is NOT recreated on
   every render (otherwise React remounts inputs and drops focus) */
function Shell({ step, pct, maxWidth = 560, children, bottomBar, overlay, hideBar }) {
  return (
    <div className="sd-root" style={{ minHeight: "100%", background: C.bg, color: C.text, padding: hideBar ? "0 0 64px" : "0 0 110px" }}>
      <style>{STYLES}</style>
      <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: 600, height: 320, background: `radial-gradient(ellipse at center, ${C.blueSoft}, transparent 70%)`, pointerEvents: "none", filter: "blur(20px)" }} />
      <div style={{ position: "relative", maxWidth: 1100, margin: "0 auto", padding: "26px 24px 0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Logo />
        <span style={{ color: C.subDim, fontSize: 13 }}>Smart Demo</span>
      </div>
      <div style={{ position: "relative", maxWidth, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ margin: "26px 0 34px" }}><ProgressBar pct={pct} /></div>
        <div className="sd-step" key={step}>{children}</div>
      </div>
      {!hideBar && bottomBar}
      {overlay}
    </div>
  );
}

/* ---------------------------- screens ---------------------------- */
export default function App() {
  const [step, setStep] = useState("entry");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [tc, setTc] = useState(true);

  // path A
  const [picked, setPicked] = useState([]);
  // shared brand details
  const [skus, setSkus] = useState("");
  const [gst, setGst] = useState("");
  const [cat, setCat] = useState("");
  const [channel, setChannel] = useState("");
  const [orders, setOrders] = useState("");
  const [email, setEmail] = useState("");
  // path B
  const [problem, setProblem] = useState("");
  const [chips, setChips] = useState([]);

  // phase 2 — theming + showcase
  const [siteUrl, setSiteUrl] = useState("");
  const [brandName, setBrandName] = useState("");
  const [detected, setDetected] = useState(null);   // simulated palette from URL
  const [accent, setAccent] = useState("");          // chosen accent colour
  const [tab, setTab] = useState(null);              // active showcase solution
  const [personalizeOpen, setPersonalizeOpen] = useState(false);
  const [chosenSolutions, setChosenSolutions] = useState([]);
  // phase 3 — onboarding / payment
  const [payMethod, setPayMethod] = useState("upi");
  const [paying, setPaying] = useState(false);
  // persistent "talk to a consultant" affordance
  const [consultOpen, setConsultOpen] = useState(false);

  const firstName = name.trim().split(" ")[0] || "there";
  const phoneValid = phone.replace(/\D/g, "").length === 10;
  const mapped = useMemo(() => mapProblem(problem, chips), [problem, chips]);

  // solutions are computed during intake, then LOCKED into state when the
  // user enters the showcase — so downstream steps (showcase/demo/onboard)
  // don't lose them (Path B users have empty `picked`).
  const computedSolutions = step.startsWith("B") || step === "mapping" ? mapped
    : picked.length ? picked : ["website"];
  const DOWNSTREAM = ["showcase", "demo", "interactive", "onboard", "payment", "success", "callbooked"];
  const finalSolutions = DOWNSTREAM.includes(step) && chosenSolutions.length
    ? chosenSolutions : computedSolutions;

  // Progress reflects honest phase, not commitment. Exploration (intake →
  // demo) tops out well before 100 so a browsing user never feels "locked in"
  // to a purchase. Onboarding/payment is a separate, clearly-entered segment.
  const pct = {
    entry: 8, fork: 18,
    Aoffer: 30, Abrand: 42,
    Bproblem: 34, mapping: 46,
    showcase: 58, demo: 64, interactive: 70,
    onboard: 82, payment: 92, success: 100,
    callbooked: 100,
  }[step] || 0;

  const catPalette = CATEGORY_PALETTES[cat] || CATEGORY_PALETTES.Others;
  const swatches = [...(detected || []), ...catPalette];
  const activeAccent = accent || swatches[0] || C.blue;

  // context the consultant would already have (drives the confirm prompt)
  const knownContext = [
    cat && `${cat} brand`,
    orders && `${orders} orders/mo`,
    ...(finalSolutions.length ? finalSolutions.map((s) => SOLUTIONS[s].title) : []),
  ].filter(Boolean);

  // persistent "talk to a consultant" bar — shown on every screen except
  // terminal ones, so a hesitant user always has a one-tap human exit.
  const consultBar = (
    <div style={{ position: "fixed", left: 0, right: 0, bottom: 0, background: "rgba(7,7,8,0.92)", backdropFilter: "blur(10px)", borderTop: `1px solid ${C.borderSoft}`, padding: "12px 16px", zIndex: 40 }}>
      <div style={{ maxWidth: 720, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
        <span style={{ color: C.sub, fontSize: 13 }}>Not sure about something?</span>
        <button
          onClick={() => setConsultOpen(true)}
          className="sd-btn"
          style={{ display: "flex", alignItems: "center", gap: 7, border: `1px solid ${C.blueBorder}`, background: C.blueSoft, color: "#fff", fontFamily: "inherit", fontSize: 13.5, fontWeight: 500, padding: "9px 16px", borderRadius: 99, cursor: "pointer" }}
        >
          <Phone size={14} /> Talk to a consultant
        </button>
      </div>
    </div>
  );

  // context-confirm prompt shown before routing to the call handoff
  const consultOverlay = consultOpen ? (
    <div onClick={() => setConsultOpen(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.62)", backdropFilter: "blur(3px)", zIndex: 60, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div onClick={(e) => e.stopPropagation()} className="sd-rise" style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 18, padding: 24, maxWidth: 420, width: "100%", boxShadow: "0 30px 80px rgba(0,0,0,.6)" }}>
        <div style={{ width: 48, height: 48, borderRadius: 12, background: C.blueSoft, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
          <Phone size={22} color={C.blue} />
        </div>
        <h2 style={{ fontSize: 19, fontWeight: 700, margin: "0 0 8px", letterSpacing: -0.3 }}>Talk it through with a consultant</h2>
        <p style={{ color: C.sub, fontSize: 13.5, margin: "0 0 16px", lineHeight: 1.55 }}>
          {knownContext.length
            ? "They'll already have your context, so the call picks up where you left off — no starting over."
            : "Share your number and a growth consultant will reach out to help you figure out the right fit."}
        </p>
        {knownContext.length > 0 && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 18 }}>
            {knownContext.map((t) => (
              <span key={t} style={{ fontSize: 12, color: C.text, background: C.surface2, border: `1px solid ${C.borderSoft}`, padding: "5px 11px", borderRadius: 99 }}>{t}</span>
            ))}
          </div>
        )}
        <PrimaryButton onClick={() => { setConsultOpen(false); setStep("callbooked"); }}>
          Yes, have someone call me <ArrowRight size={17} />
        </PrimaryButton>
        <button onClick={() => setConsultOpen(false)} style={{ width: "100%", marginTop: 10, background: "transparent", border: "none", color: C.sub, fontFamily: "inherit", fontSize: 13.5, padding: "8px", cursor: "pointer" }}>
          Keep exploring
        </button>
      </div>
    </div>
  ) : null;

  /* ---------- ENTRY ---------- */
  if (step === "entry") {
    return (
      <Shell step={step} pct={pct} bottomBar={consultBar} overlay={consultOverlay}>
        <h1 style={{ fontSize: 38, fontWeight: 700, margin: "0 0 10px", letterSpacing: -1, lineHeight: 1.1 }}>
          Book a <span style={{ color: C.blue }}>Free Demo</span>
        </h1>
        <p style={{ color: C.sub, fontSize: 15.5, margin: "0 0 32px", lineHeight: 1.55 }}>
          See exactly how ShopDeck helps you set up and grow your D2C business — profitably.
        </p>
        <div style={{ background: C.surface, border: `1px solid ${C.borderSoft}`, borderRadius: 20, padding: 28 }}>
          <Field label="Your Name *">
            <input
              className="sd-input" value={name} onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              style={inputStyle}
            />
          </Field>
          <Field label="Phone Number *">
            <div style={{ display: "flex", alignItems: "center", gap: 0, ...inputStyle, padding: 0, overflow: "hidden" }}>
              <span style={{ padding: "0 14px", color: C.sub, fontSize: 15, borderRight: `1px solid ${C.border}`, height: 30, display: "flex", alignItems: "center" }}>+91</span>
              <input
                className="sd-input" value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                placeholder="Enter valid 10-digit phone number"
                style={{ ...inputStyle, border: "none", boxShadow: "none", background: "transparent", flex: 1 }}
              />
            </div>
          </Field>
          <button onClick={() => setTc(!tc)} style={{ display: "flex", alignItems: "center", gap: 10, background: "none", border: "none", cursor: "pointer", padding: 0, marginBottom: 24 }}>
            <span style={{ width: 20, height: 20, borderRadius: 6, border: `1.5px solid ${tc ? C.blue : C.border}`, background: tc ? C.blue : "transparent", display: "flex", alignItems: "center", justifyContent: "center" }}>
              {tc && <Check size={13} color="#fff" strokeWidth={3} />}
            </span>
            <span style={{ color: C.sub, fontSize: 13.5 }}>
              I have read the <span style={{ color: C.blue }}>T&amp;C</span> and <span style={{ color: C.blue }}>Privacy Policy.</span>
            </span>
          </button>
          <PrimaryButton disabled={!name.trim() || !phoneValid || !tc} onClick={() => setStep("fork")}>
            Get Started <ArrowRight size={18} />
          </PrimaryButton>
        </div>
      </Shell>
    );
  }

  /* ---------- FORK ---------- */
  if (step === "fork") {
    return (
      <Shell step={step} pct={pct} maxWidth={760} bottomBar={consultBar} overlay={consultOverlay}>
        <BackBtn onClick={() => setStep("entry")} />
        <h1 style={{ fontSize: 30, fontWeight: 700, margin: "20px 0 8px", letterSpacing: -0.6 }}>
          One quick thing, {firstName} 👋
        </h1>
        <p style={{ color: C.sub, fontSize: 15.5, margin: "0 0 30px", lineHeight: 1.55 }}>
          How would you like to explore ShopDeck? Pick whichever feels right — we'll tailor the rest.
        </p>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          <ForkCard
            icon={Target} title="I know what I need" tag="Faster" delay={60}
            desc="I already know which ShopDeck solutions I want — let me pick them and jump straight to a tailored demo."
            onClick={() => setStep("Aoffer")}
          />
          <ForkCard
            icon={Sparkles} title="Help me figure it out" delay={140}
            desc="I'll describe what's not working, and you map the right solutions for my brand — then show me how they work."
            onClick={() => setStep("Bproblem")}
          />
        </div>
        <div style={{ marginTop: 24, display: "flex", alignItems: "center", gap: 10, color: C.subDim, fontSize: 13, background: C.surface, border: `1px solid ${C.borderSoft}`, borderRadius: 12, padding: "14px 16px" }}>
          <Sparkles size={15} color={C.blue} style={{ flexShrink: 0 }} />
          Either way takes about 2 minutes — no call needed to get started, and a consultant is one tap away if you get stuck.
        </div>
      </Shell>
    );
  }

  /* ---------- PATH A · OFFERINGS ---------- */
  if (step === "Aoffer") {
    return (
      <Shell step={step} pct={pct} maxWidth={620} bottomBar={consultBar} overlay={consultOverlay}>
        <BackBtn onClick={() => setStep("fork")} />
        <h1 style={{ fontSize: 28, fontWeight: 700, margin: "20px 0 6px", letterSpacing: -0.5 }}>
          Which solutions are you interested in?
        </h1>
        <p style={{ color: C.sub, fontSize: 14.5, margin: "0 0 26px" }}>Select all that apply — pick as many as you like.</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {SOLUTION_ORDER.map((id, i) => {
            const s = SOLUTIONS[id]; const Icon = s.icon; const active = picked.includes(id);
            return (
              <button
                key={id}
                className="sd-card sd-rise"
                onClick={() => setPicked(active ? picked.filter((p) => p !== id) : [...picked, id])}
                style={{
                  textAlign: "left", cursor: "pointer", display: "flex", alignItems: "center", gap: 16,
                  background: active ? C.blueSoft : C.surface, borderRadius: 14, padding: "16px 18px",
                  border: `1.5px solid ${active ? C.blueBorder : C.border}`, animationDelay: `${i * 60}ms`,
                }}
              >
                <div style={{ width: 42, height: 42, borderRadius: 11, flexShrink: 0, background: active ? C.blue : C.surface2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon size={20} color={active ? "#fff" : C.sub} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 15.5, fontWeight: 600 }}>{s.title}</div>
                  <div style={{ color: C.sub, fontSize: 13, marginTop: 2 }}>{s.blurb}</div>
                </div>
                <span style={{ width: 22, height: 22, borderRadius: 99, flexShrink: 0, border: `1.5px solid ${active ? C.blue : C.border}`, background: active ? C.blue : "transparent", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {active && <Check size={13} color="#fff" strokeWidth={3} />}
                </span>
              </button>
            );
          })}
        </div>
        <div style={{ marginTop: 28 }}>
          <PrimaryButton disabled={picked.length === 0} onClick={() => setStep("Abrand")}>
            Continue {picked.length > 0 && `· ${picked.length} selected`} <ArrowRight size={18} />
          </PrimaryButton>
        </div>
      </Shell>
    );
  }

  /* ---------- PATH A · BRAND DETAILS ---------- */
  if (step === "Abrand") {
    const brandValid = brandName.trim() && skus && gst && cat && channel && orders && /\S+@\S+\.\S+/.test(email);
    return (
      <Shell step={step} pct={pct} maxWidth={620} bottomBar={consultBar} overlay={consultOverlay}>
        <BackBtn onClick={() => setStep("Aoffer")} />
        <h1 style={{ fontSize: 28, fontWeight: 700, margin: "20px 0 6px", letterSpacing: -0.5 }}>Tell us about your brand</h1>
        <p style={{ color: C.sub, fontSize: 14.5, margin: "0 0 28px" }}>This shapes the tailored demo we put together for you.</p>

        <Field label="Brand name *" hint="We'll use this across your store & WhatsApp previews.">
          <input className="sd-input" value={brandName} onChange={(e) => setBrandName(e.target.value)} placeholder="e.g. Rekhae Maniyar" style={inputStyle} />
        </Field>
        <Field label="How many SKUs do you sell online? *" hint="Listing-ready products. More SKUs = higher revenue potential.">
          <Pills options={["<30", "30–75", "76–100", "100+"]} value={skus} onChange={setSkus} />
        </Field>
        <Field label="Do you have a GST? *">
          <Pills options={["Yes", "Already Applied", "Not Applied Yet"]} value={gst} onChange={setGst} />
        </Field>
        <Field label="What category of products do you sell? *">
          <Pills options={["Fashion", "Beauty", "Home Decor", "Others"]} value={cat} onChange={setCat} />
        </Field>
        <Field label="Where do you sell online? *" hint="Marketplace = Amazon, Flipkart, Meesho, etc.">
          <Pills options={["Marketplace", "Own Website", "Both", "None"]} value={channel} onChange={setChannel} />
        </Field>
        <Field label="Monthly online orders right now? *">
          <Pills options={["0", "1–20", "20–100", "100+"]} value={orders} onChange={setOrders} />
        </Field>
        <Field label="E-mail Address *">
          <input className="sd-input" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your mail address" style={inputStyle} />
        </Field>

        <PrimaryButton disabled={!brandValid} onClick={() => { setChosenSolutions(picked); setTab(picked[0]); setStep("showcase"); }}>
          Build my demo <ArrowRight size={18} />
        </PrimaryButton>
      </Shell>
    );
  }

  /* ---------- PATH B · PROBLEM ---------- */
  if (step === "Bproblem") {
    const ok = (problem.trim().length > 3 || chips.length > 0) && cat && orders && /\S+@\S+\.\S+/.test(email);
    return (
      <Shell step={step} pct={pct} maxWidth={620} bottomBar={consultBar} overlay={consultOverlay}>
        <BackBtn onClick={() => setStep("fork")} />
        <h1 style={{ fontSize: 28, fontWeight: 700, margin: "20px 0 6px", letterSpacing: -0.5 }}>
          What's the biggest challenge in your D2C journey?
        </h1>
        <p style={{ color: C.sub, fontSize: 14.5, margin: "0 0 22px" }}>Tap what fits, or describe it in your own words — we'll map it to the right solution.</p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 22 }}>
          {PROBLEM_CHIPS.map((c) => {
            const active = chips.includes(c.sol);
            return (
              <button
                key={c.label}
                className="sd-chip"
                onClick={() => setChips(active ? chips.filter((x) => x !== c.sol) : [...chips, c.sol])}
                style={{
                  fontFamily: "inherit", fontSize: 13.5, cursor: "pointer", padding: "9px 14px", borderRadius: 99,
                  border: `1.5px solid ${active ? C.blueBorder : C.border}`, background: active ? C.blueSoft : "transparent",
                  color: active ? "#fff" : C.sub,
                }}
              >
                {c.label}
              </button>
            );
          })}
        </div>

        <textarea
          className="sd-input"
          value={problem} onChange={(e) => setProblem(e.target.value)}
          placeholder="e.g. I get traffic from Instagram but barely any orders, and my returns are really high…"
          rows={4}
          style={{ ...inputStyle, resize: "none", lineHeight: 1.55, paddingTop: 14 }}
        />

        <div style={{ height: 22 }} />
        <Field label="Your product category *">
          <Pills options={["Fashion", "Beauty", "Home Decor", "Others"]} value={cat} onChange={setCat} />
        </Field>
        <Field label="Monthly online orders right now? *">
          <Pills options={["0", "1–20", "20–100", "100+"]} value={orders} onChange={setOrders} />
        </Field>
        <Field label="E-mail Address *">
          <input className="sd-input" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your mail address" style={inputStyle} />
        </Field>

        <PrimaryButton disabled={!ok} onClick={() => setStep("mapping")}>
          See my recommendation <Sparkles size={17} />
        </PrimaryButton>
      </Shell>
    );
  }

  /* ---------- PATH B · MAPPING RESULT ---------- */
  if (step === "mapping") {
    return (
      <Shell step={step} pct={pct} maxWidth={620} bottomBar={consultBar} overlay={consultOverlay}>
        <BackBtn onClick={() => setStep("Bproblem")} />
        <div style={{ display: "inline-flex", alignItems: "center", gap: 7, background: C.greenSoft, color: C.green, fontSize: 12.5, fontWeight: 500, padding: "5px 12px", borderRadius: 99, margin: "20px 0 14px" }}>
          <Sparkles size={14} /> Mapped from what you told us
        </div>
        <h1 style={{ fontSize: 27, fontWeight: 700, margin: "0 0 8px", letterSpacing: -0.5 }}>
          Here's where ShopDeck moves the needle for you
        </h1>
        <p style={{ color: C.sub, fontSize: 14.5, margin: "0 0 26px", lineHeight: 1.55 }}>
          {orders === "0"
            ? `For a ${cat} brand just getting started, these are the highest-impact pieces — in priority order.`
            : `Based on your ${cat} brand at ${orders} orders/month, these are the highest-impact pieces — in priority order.`}
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {mapped.map((id, i) => {
            const s = SOLUTIONS[id]; const Icon = s.icon;
            return (
              <div key={id} className="sd-rise" style={{ background: C.surface, border: `1px solid ${i === 0 ? C.blueBorder : C.border}`, borderRadius: 14, padding: "16px 18px", display: "flex", gap: 16, alignItems: "flex-start", animationDelay: `${i * 110}ms` }}>
                <div style={{ width: 42, height: 42, borderRadius: 11, flexShrink: 0, background: i === 0 ? C.blue : C.surface2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon size={20} color={i === 0 ? "#fff" : C.sub} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 15.5, fontWeight: 600 }}>{s.title}</span>
                    {i === 0 && <span style={{ fontSize: 10.5, fontWeight: 600, color: C.blue, background: C.blueSoft, padding: "2px 8px", borderRadius: 99 }}>Top priority</span>}
                  </div>
                  <div style={{ color: C.sub, fontSize: 13, marginTop: 3, lineHeight: 1.5 }}>
                    Because {REASONS[id]} — {s.blurb.toLowerCase()}.
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <p style={{ color: C.subDim, fontSize: 12.5, margin: "18px 0 24px", lineHeight: 1.5 }}>
          Not quite right? You can refine your answers, and a growth consultant will fine-tune this with you on the call.
        </p>
        <PrimaryButton onClick={() => { setChosenSolutions(mapped); setTab(mapped[0]); setStep("showcase"); }}>
          Show me this in action <ArrowRight size={18} />
        </PrimaryButton>
      </Shell>
    );
  }

  /* ---------- PHASE 2 · SOLUTION SHOWCASE ---------- */
  if (step === "showcase") {
    const profile = CATEGORY_PROFILE[cat] || CATEGORY_PROFILE.Others;
    const active = tab || finalSolutions[0];

    const backTo = picked.length ? "Abrand" : "mapping";

    return (
      <Shell step={step} pct={pct} maxWidth={760} bottomBar={consultBar} overlay={consultOverlay}>
        <BackBtn onClick={() => setStep(backTo)} />
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
          <div style={{ flex: 1, minWidth: 260 }}>
            <h1 style={{ fontSize: 27, fontWeight: 700, margin: "18px 0 6px", letterSpacing: -0.5 }}>
              How ShopDeck works for {brandName || "your brand"}
            </h1>
            <p style={{ color: C.sub, fontSize: 14.5, margin: "0 0 0", lineHeight: 1.55 }}>
              A tailored walk-through of what you'll get — built around your {cat || "D2C"} brand. Switch between your solutions below.
            </p>
          </div>
          {!personalizeOpen && (
            <button
              onClick={() => setPersonalizeOpen(true)}
              className="sd-chip"
              style={{ marginTop: 18, flexShrink: 0, display: "flex", alignItems: "center", gap: 7, fontFamily: "inherit", fontSize: 13, cursor: "pointer", padding: "9px 15px", borderRadius: 99, border: `1.5px solid ${C.blueBorder}`, background: C.blueSoft, color: "#fff", fontWeight: 500 }}
            >
              <Sparkles size={14} color={C.blue} /> Personalise with my colours
            </button>
          )}
        </div>

        {/* gated personalisation panel */}
        {personalizeOpen && (
          <div className="sd-rise" style={{ background: C.surface, border: `1px solid ${C.blueBorder}`, borderRadius: 14, padding: 18, margin: "18px 0 6px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
              <span style={{ fontSize: 14, fontWeight: 600, display: "flex", alignItems: "center", gap: 8 }}>
                <Sparkles size={15} color={C.blue} /> Make it feel like your brand
              </span>
              <button onClick={() => setPersonalizeOpen(false)} style={{ background: "none", border: "none", color: C.sub, cursor: "pointer", fontFamily: "inherit", fontSize: 13 }}>Done</button>
            </div>
            <div style={{ display: "flex", gap: 10, marginBottom: 14, flexWrap: "wrap" }}>
              <input
                className="sd-input" value={siteUrl} onChange={(e) => setSiteUrl(e.target.value)}
                placeholder="yourbrand.com (optional)"
                style={{ ...inputStyle, flex: 2, minWidth: 180, fontSize: 14, padding: "12px 14px" }}
              />
              <button
                onClick={() => {
                  const u = siteUrl.trim(); if (!u) return;
                  const pal = simulatePalette(u); setDetected(pal); setAccent(pal[0]);
                  const nm = u.replace(/^https?:\/\//, "").replace(/^www\./, "").split(/[./]/)[0];
                  if (nm && !brandName) setBrandName(nm.charAt(0).toUpperCase() + nm.slice(1));
                }}
                className="sd-btn"
                style={{ border: "none", cursor: "pointer", background: C.surface2, color: C.text, fontFamily: "inherit", fontWeight: 500, fontSize: 13.5, padding: "0 16px", borderRadius: 10, whiteSpace: "nowrap" }}
              >
                Detect colours
              </button>
              <input
                className="sd-input" value={brandName} onChange={(e) => setBrandName(e.target.value)}
                placeholder="Brand name"
                style={{ ...inputStyle, flex: 1, minWidth: 130, fontSize: 14, padding: "12px 14px" }}
              />
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
              <span style={{ color: C.subDim, fontSize: 12.5, marginRight: 4 }}>{detected ? "From your site:" : "Tuned for " + (cat || "you") + ":"}</span>
              {swatches.map((sw, i) => {
                const on = activeAccent === sw;
                return (
                  <button key={sw + i} onClick={() => setAccent(sw)} className="sd-card"
                    style={{ cursor: "pointer", width: 38, height: 38, borderRadius: 10, background: sw, border: `2.5px solid ${on ? "#fff" : "transparent"}`, boxShadow: on ? `0 0 0 2px ${C.blue}` : "none", position: "relative" }}>
                    {on && <Check size={14} color="#fff" strokeWidth={3} style={{ position: "absolute", inset: 0, margin: "auto" }} />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div style={{ height: 22 }} />

        {/* solution tabs */}
        <div style={{ display: "flex", gap: 9, flexWrap: "wrap", marginBottom: 24 }}>
          {finalSolutions.map((id) => {
            const on = id === active; const Icon = SOLUTIONS[id].icon;
            return (
              <button
                key={id}
                onClick={() => setTab(id)}
                className="sd-chip"
                style={{
                  display: "flex", alignItems: "center", gap: 8, fontFamily: "inherit", fontSize: 13.5,
                  cursor: "pointer", padding: "9px 15px", borderRadius: 99,
                  border: `1.5px solid ${on ? C.blueBorder : C.border}`,
                  background: on ? C.blueSoft : "transparent", color: on ? "#fff" : C.sub, fontWeight: on ? 500 : 400,
                }}
              >
                <Icon size={15} color={on ? C.blue : C.sub} /> {SOLUTIONS[id].title}
              </button>
            );
          })}
        </div>

        {/* per-solution panel */}
        <div className="sd-step" key={active}>
          {active === "website" && (
            <div>
              <div style={{ fontSize: 17, fontWeight: 600, marginBottom: 4 }}>Storefronts built to convert — themed to {brandName || "you"}</div>
              <div style={{ color: C.sub, fontSize: 13.5, marginBottom: 18 }}>A few directions for a {cat || "D2C"} brand. Every template ships conversion-ready.</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 14, marginBottom: 28 }}>
                {["classic", "bold", "minimal"].map((v, i) => (
                  <div key={v} className="sd-rise" style={{ animationDelay: `${i * 90}ms` }}>
                    <StorePreview accent={activeAccent} category={cat} brand={brandName} variant={v} />
                    <div style={{ color: C.subDim, fontSize: 11.5, textAlign: "center", marginTop: 8, textTransform: "capitalize" }}>{v} layout</div>
                  </div>
                ))}
              </div>
              <div style={{ fontSize: 13.5, fontWeight: 600, color: C.blue, marginBottom: 12 }}>Built in, so you don't have to think about it</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12 }}>
                <FeatureCard icon={LayoutGrid} title="Smart product widgets" body="Bestsellers, reviews & recent-purchase nudges, placed to build trust fast." delay={40} />
                <FeatureCard icon={ShoppingCart} title="3-step checkout" body="A mobile-first checkout that strips friction where carts usually die." delay={90} />
                <FeatureCard icon={MapPin} title="Address autofill" body="Prefilled for 5Cr+ ShopDeck buyers — fewer drop-offs and failed deliveries." delay={140} />
                <FeatureCard icon={Search} title="Intent-led SEO" term="SEO" body={`Pages tuned for searches like “${profile.seoTerms[0]}”.`} delay={190} />
                <FeatureCard icon={Gauge} title="Fast, rich pages" body="Schema markup + quick mobile loads so you rank and keep impatient shoppers." delay={240} />
                <FeatureCard icon={FileText} title="Category landing pages" body="Auto-built collection pages that capture long-tail search demand." delay={290} />
              </div>
            </div>
          )}

          {active === "whatsapp" && (
            <div>
              <div style={{ fontSize: 17, fontWeight: 600, marginBottom: 4 }}>WhatsApp flows — in {brandName || "your"} name</div>
              <div style={{ color: C.sub, fontSize: 13.5, marginBottom: 18 }}>The exact automations your customers receive, with copy ready to go.</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {WA_FLOWS.map((f, i) => (
                  <WaFlowCard key={f.key} flow={f} brand={brandName} category={cat} delay={i * 90} />
                ))}
              </div>
            </div>
          )}

          {active === "marketing" && (
            <div>
              <div style={{ fontSize: 17, fontWeight: 600, marginBottom: 4 }}>{SHOWCASE.marketing.headline}</div>
              <div style={{ color: C.sub, fontSize: 13.5, marginBottom: 18 }}>Spend tuned for profit, not vanity reach — see it move.</div>
              <div style={{ marginBottom: 18 }}>
                <MarketingSimulator accent={activeAccent} category={cat} />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12 }}>
                <FeatureCard icon={Crosshair} title="RTO-adjusted scaling" term="RTO" body="We scale spend on profiles & regions that actually convert and deliver — not just cheap clicks." delay={40} />
                <FeatureCard icon={TrendingUp} title="5x ROAS target" term="ROAS" body="Most brands cross a 5x return within their first ~₹30k of continuous, tuned spend." delay={90} />
                <FeatureCard icon={Repeat} title="Lookalike + retargeting" body="Smart retargeting of cart visitors and lookalikes of your best buyers across Meta, Google & YouTube." delay={140} />
                <FeatureCard icon={Activity} title="Weekly P&L troubleshoot" body="Every week your account is tuned at product, campaign, pincode & gender level for ROI." delay={190} />
              </div>
            </div>
          )}

          {active === "conversion" && (
            <div>
              <div style={{ fontSize: 17, fontWeight: 600, marginBottom: 4 }}>{SHOWCASE.conversion.headline}</div>
              <div style={{ color: C.sub, fontSize: 13.5, marginBottom: 18 }}>Toggle the levers below — this is what lifts your conversion.</div>
              <div style={{ marginBottom: 18 }}>
                <ConversionDemo accent={activeAccent} brand={brandName} category={cat} />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12 }}>
                <FeatureCard icon={Tag} title="Seasonal campaign engine" body="Festive & sale campaigns wired in, ready to launch without a designer." delay={40} />
                <FeatureCard icon={Wallet} title="Post-purchase offers" term="AOV" body="Unlock a next-order coupon right after checkout to lift repeat cart value." delay={90} />
              </div>
            </div>
          )}

          {active === "shipping" && (
            <div>
              <div style={{ fontSize: 17, fontWeight: 600, marginBottom: 4 }}>{SHOWCASE.shipping.headline}</div>
              <div style={{ color: C.sub, fontSize: 13.5, marginBottom: 18 }}>Returns quietly eat D2C margins — here's how we keep them in check.</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12 }}>
                <FeatureCard icon={Truck} title="12+ low-cost partners" body="Auto-route each order to the best-priced, best-performing courier for that pincode." delay={40} />
                <FeatureCard icon={Crosshair} title="RTO below 35%" term="RTO" body="Customer-flagging + RTO-adjusted marketing pull returns into a healthy band." delay={90} />
                <FeatureCard icon={MapPin} title="Auto address fill" body="Verified addresses for 5Cr+ ShopDeck buyers cut failed deliveries at the source." delay={140} />
                <FeatureCard icon={PhoneCall} title="NDR calling" term="NDR" body="Failed deliveries are chased the same day so they convert instead of bouncing back." delay={190} />
              </div>
            </div>
          )}

          {/* named client strip — real brands, by category */}
          <div className="sd-rise" style={{ marginTop: 22 }}>
            <ClientStrip category={cat} />
          </div>
        </div>

        {/* common challenges callout */}
        <div style={{ background: C.surface, border: `1px dashed ${C.border}`, borderRadius: 14, padding: "16px 18px", margin: "26px 0 24px" }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: C.text, marginBottom: 8 }}>What we usually fix for {cat || "brands like yours"}</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {profile.problems.map((p) => (
              <span key={p} style={{ fontSize: 12.5, color: C.sub, background: C.surface2, border: `1px solid ${C.borderSoft}`, padding: "6px 12px", borderRadius: 99 }}>{p}</span>
            ))}
          </div>
        </div>

        <PrimaryButton onClick={() => setStep("demo")}>
          Send this to my WhatsApp <ArrowRight size={18} />
        </PrimaryButton>
      </Shell>
    );
  }

  /* ---------- CONVERGENCE · WHATSAPP HANDOFF ---------- */
  if (step === "demo") {
    const top = finalSolutions[0];
    const previewMsg = {
      website: { title: "Your store preview is ready", body: "Tap to see how your D2C storefront could look — themed to your brand colours. 👀" },
      marketing: { title: "Your ROI projection", body: "Here's the marketing math for a brand your size: target 5x ROAS within ₹30k spend. 📈" },
      conversion: { title: "Conversion walk-through", body: "See the 3-step checkout + smart offers that lift cart value. 🛒" },
      whatsapp: { title: "Live cart-recovery demo", body: "A customer just abandoned a cart — watch the message that brings them back. 💬" },
      shipping: { title: "RTO reduction demo", body: "See how we'd flag risky orders & cut your returns below 35%. 📦" },
    }[top];

    return (
      <Shell step={step} pct={pct} maxWidth={620} bottomBar={consultBar} overlay={consultOverlay}>
        <div style={{ marginBottom: 18 }}><BackBtn onClick={() => setStep("showcase")} /></div>
        <div style={{ textAlign: "center", marginBottom: 6 }}>
          <div className="sd-wapulse" style={{ width: 64, height: 64, borderRadius: 99, background: C.wa, display: "inline-flex", alignItems: "center", justifyContent: "center", marginBottom: 18 }}>
            <MessageCircle size={30} color="#fff" />
          </div>
          <h1 style={{ fontSize: 27, fontWeight: 700, margin: "0 0 10px", letterSpacing: -0.5 }}>
            Your personalised demo is on its way
          </h1>
          <p style={{ color: C.sub, fontSize: 15, margin: "0 auto 28px", lineHeight: 1.6, maxWidth: 440 }}>
            We're sending an interactive demo to your WhatsApp at <span style={{ color: C.text, fontWeight: 500 }}>+91 {phone || "•••• •••••"}</span> — built around {finalSolutions.map((s) => SOLUTIONS[s].title).join(", ")}.
          </p>
        </div>

        {/* mock whatsapp preview */}
        <div style={{ background: "#0B141A", border: `1px solid ${C.border}`, borderRadius: 18, overflow: "hidden", maxWidth: 380, margin: "0 auto 26px", boxShadow: "0 24px 60px rgba(0,0,0,.5)" }}>
          <div style={{ background: "#1F2C33", padding: "12px 16px", display: "flex", alignItems: "center", gap: 11 }}>
            <div style={{ width: 36, height: 36, borderRadius: 99, background: activeAccent, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <span style={{ color: "#fff", fontWeight: 700, fontSize: 14 }}>{(brandName || cat || "B").slice(0, 1).toUpperCase()}</span>
            </div>
            <div>
              <div style={{ color: "#fff", fontSize: 14, fontWeight: 600, display: "flex", alignItems: "center", gap: 5 }}>
                {brandName || "Your Brand"} <ShieldCheck size={13} color={C.wa} />
              </div>
              <div style={{ color: "#8696A0", fontSize: 11.5 }}>powered by ShopDeck</div>
            </div>
          </div>
          <div style={{ padding: "18px 14px", display: "flex", flexDirection: "column", gap: 10, background: "#0B141A" }}>
            <div style={{ alignSelf: "flex-start", maxWidth: "86%", background: "#1F2C33", color: "#E9EDF0", padding: "10px 13px", borderRadius: "4px 12px 12px 12px", fontSize: 13.5, lineHeight: 1.5 }}>
              Hi {firstName}! 👋 I'm your ShopDeck assistant.
            </div>
            <div style={{ alignSelf: "flex-start", maxWidth: "86%", background: "#1F2C33", color: "#E9EDF0", padding: "12px 13px", borderRadius: 12, fontSize: 13.5, lineHeight: 1.5 }}>
              <div style={{ fontWeight: 600, marginBottom: 4 }}>{previewMsg.title}</div>
              {previewMsg.body}
            </div>
            <button onClick={() => setStep("interactive")} style={{ alignSelf: "flex-start", background: "transparent", border: `1px solid ${C.wa}`, color: C.wa, fontFamily: "inherit", fontSize: 13, fontWeight: 500, padding: "9px 16px", borderRadius: 99, cursor: "pointer", display: "flex", alignItems: "center", gap: 7 }}>
              <Send size={13} /> Start the demo
            </button>
            <div style={{ color: "#5A6B73", fontSize: 10.5, textAlign: "right", marginTop: 2 }}>delivered · just now</div>
          </div>
        </div>

        <PrimaryButton onClick={() => setStep("interactive")}>
          Open my demo <ArrowRight size={18} />
        </PrimaryButton>
        <button
          className="sd-ghost"
          onClick={() => { setStep("entry"); setName(""); setPhone(""); setPicked([]); setSkus(""); setGst(""); setCat(""); setChannel(""); setOrders(""); setEmail(""); setProblem(""); setChips([]); setSiteUrl(""); setBrandName(""); setDetected(null); setAccent(""); setTab(null); setPersonalizeOpen(false); setChosenSolutions([]); setConsultOpen(false); }}
          style={{ width: "100%", marginTop: 12, background: "transparent", border: `1px solid ${C.borderSoft}`, color: C.sub, fontFamily: "inherit", fontSize: 14, padding: "13px", borderRadius: 99, cursor: "pointer" }}
        >
          Restart the flow
        </button>
      </Shell>
    );
  }

  /* ---------- PHASE 3 · INTERACTIVE DEMO (lighter) ---------- */
  if (step === "interactive") {
    return (
      <Shell step={step} pct={pct} maxWidth={560} bottomBar={consultBar} overlay={consultOverlay}>
        <div style={{ marginBottom: 16 }}><BackBtn onClick={() => setStep("demo")} /></div>
        <h1 style={{ fontSize: 25, fontWeight: 700, margin: "0 0 6px", letterSpacing: -0.5 }}>
          Your demo, live
        </h1>
        <p style={{ color: C.sub, fontSize: 14, margin: "0 0 22px", lineHeight: 1.55 }}>
          Tap through exactly what your customers would experience.
        </p>
        <InteractiveChat
          accent={activeAccent} brand={brandName} category={cat}
          topSolution={finalSolutions[0]} firstName={firstName}
          onFinish={() => setStep("onboard")}
        />
      </Shell>
    );
  }

  /* ---------- PHASE 3 · ONBOARDING SUMMARY (main focus) ---------- */
  if (step === "onboard") {
    const Row = ({ k, v }) => (
      <div style={{ display: "flex", justifyContent: "space-between", padding: "11px 0", borderBottom: `1px solid ${C.borderSoft}`, fontSize: 13.5 }}>
        <span style={{ color: C.sub }}>{k}</span>
        <span style={{ color: C.text, fontWeight: 500, textAlign: "right", maxWidth: "62%" }}>{v}</span>
      </div>
    );
    return (
      <Shell step={step} pct={pct} maxWidth={620} bottomBar={consultBar} overlay={consultOverlay}>
        <div style={{ marginBottom: 16 }}><BackBtn onClick={() => setStep("interactive")} /></div>
        <h1 style={{ fontSize: 27, fontWeight: 700, margin: "0 0 6px", letterSpacing: -0.5 }}>
          Ready when you are, {firstName}
        </h1>
        <p style={{ color: C.sub, fontSize: 14.5, margin: "0 0 24px", lineHeight: 1.55 }}>
          Here's what {brandName || "your brand"} would get, and how pricing works. Start whenever it feels right — or talk it through with a consultant first.
        </p>

        {/* pricing */}
        <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 16, padding: 22, marginBottom: 16 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: C.blue, marginBottom: 14, letterSpacing: 0.3, textTransform: "uppercase" }}>ShopDeck pricing</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
            {[["₹0", "Website setup & maintenance"], ["0%", "Commission on marketing budget"], ["3% + GST", "On delivered orders only"]].map(([big, small]) => (
              <div key={small} style={{ background: C.surface2, borderRadius: 12, padding: "14px 12px", textAlign: "center" }}>
                <div style={{ fontSize: 22, fontWeight: 700, color: C.text }}>{big}</div>
                <div style={{ fontSize: 11.5, color: C.sub, marginTop: 4, lineHeight: 1.4 }}>{small}</div>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "flex-start", marginTop: 16, background: C.greenSoft, borderRadius: 10, padding: "12px 14px" }}>
            <ShieldCheck size={16} color={C.green} style={{ flexShrink: 0, marginTop: 1 }} />
            <div style={{ color: C.sub, fontSize: 12.5, lineHeight: 1.5 }}>
              You only pay the 3% when ShopDeck delivers an order. To begin, a <b style={{ color: C.text }}>fully refundable ₹2,000 security deposit</b> is collected — returned once your account is live.
            </div>
          </div>
        </div>

        {/* prefilled summary */}
        <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 16, padding: "8px 22px 18px", marginBottom: 16 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: C.blue, margin: "14px 0 4px", letterSpacing: 0.3, textTransform: "uppercase" }}>Your details</div>
          <Row k="Name" v={name || "—"} />
          <Row k="Phone" v={`+91 ${phone || "—"}`} />
          <Row k="Category" v={cat || "—"} />
          {skus && <Row k="SKUs online" v={skus} />}
          <Row k="Monthly orders" v={orders || "—"} />
          <Row k="Solutions" v={finalSolutions.map((s) => SOLUTIONS[s].title).join(", ")} />
        </div>

        <PrimaryButton onClick={() => setStep("callbooked")}>
          <Phone size={17} /> Talk to a consultant first
        </PrimaryButton>
        <button
          onClick={() => setStep("payment")}
          className="sd-btn"
          style={{ width: "100%", marginTop: 12, background: "transparent", border: `1.5px solid ${C.blueBorder}`, color: C.text, fontFamily: "inherit", fontWeight: 600, fontSize: 15, padding: "15px", borderRadius: 99, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}
        >
          I'm ready — get me onboarded <ArrowRight size={17} />
        </button>
        <p style={{ color: C.subDim, fontSize: 12, textAlign: "center", marginTop: 12, lineHeight: 1.5 }}>
          Most new sellers start with a quick consultant chat. Already sure? Onboard directly above.
        </p>
      </Shell>
    );
  }

  /* ---------- PHASE 3 · PAYMENT ---------- */
  if (step === "payment") {
    const methods = [
      { id: "upi", label: "UPI", sub: "GPay · PhonePe · Paytm" },
      { id: "card", label: "Card", sub: "Credit / Debit" },
      { id: "netbanking", label: "Net Banking", sub: "All major banks" },
    ];
    return (
      <Shell step={step} pct={pct} maxWidth={520} bottomBar={consultBar} overlay={consultOverlay}>
        <div style={{ marginBottom: 16 }}><BackBtn onClick={() => setStep("onboard")} /></div>
        <h1 style={{ fontSize: 25, fontWeight: 700, margin: "0 0 6px", letterSpacing: -0.5 }}>Secure your setup</h1>
        <p style={{ color: C.sub, fontSize: 14, margin: "0 0 22px", lineHeight: 1.55 }}>
          A refundable security deposit confirms your slot and kicks off catalogue collection.
        </p>

        <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 16, padding: 20, marginBottom: 18 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, marginBottom: 6 }}>
            <span style={{ color: C.sub }}>Refundable security deposit</span>
            <span style={{ color: C.text, fontWeight: 600 }}>₹2,000</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, color: C.subDim }}>
            <span>Website setup</span><span>₹0</span>
          </div>
          <div style={{ borderTop: `1px solid ${C.borderSoft}`, marginTop: 12, paddingTop: 12, display: "flex", justifyContent: "space-between", fontSize: 15 }}>
            <span style={{ color: C.text, fontWeight: 600 }}>Due today</span>
            <span style={{ color: C.text, fontWeight: 700 }}>₹2,000</span>
          </div>
          <div style={{ color: C.subDim, fontSize: 11.5, marginTop: 8, lineHeight: 1.5 }}>Illustrative amount for this prototype. Refunded once your account is live.</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 22 }}>
          {methods.map((m) => {
            const on = payMethod === m.id;
            return (
              <button key={m.id} onClick={() => setPayMethod(m.id)} className="sd-card"
                style={{ textAlign: "left", cursor: "pointer", display: "flex", alignItems: "center", gap: 14, background: on ? C.blueSoft : C.surface, border: `1.5px solid ${on ? C.blueBorder : C.border}`, borderRadius: 12, padding: "14px 16px" }}>
                <span style={{ width: 20, height: 20, borderRadius: 99, flexShrink: 0, border: `1.5px solid ${on ? C.blue : C.border}`, background: on ? C.blue : "transparent", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {on && <Check size={12} color="#fff" strokeWidth={3} />}
                </span>
                <div>
                  <div style={{ fontSize: 14.5, fontWeight: 500 }}>{m.label}</div>
                  <div style={{ color: C.sub, fontSize: 12.5 }}>{m.sub}</div>
                </div>
              </button>
            );
          })}
        </div>

        <PrimaryButton disabled={paying} onClick={() => { setPaying(true); setTimeout(() => { setPaying(false); setStep("success"); }, 1400); }}>
          {paying ? "Processing…" : "Pay ₹2,000 & start"} {!paying && <ShieldCheck size={17} />}
        </PrimaryButton>
        <div style={{ color: C.subDim, fontSize: 11.5, textAlign: "center", marginTop: 12, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
          <ShieldCheck size={12} /> Secured payment · prototype — no real charge
        </div>
      </Shell>
    );
  }

  /* ---------- PHASE 3 · SUCCESS ---------- */
  if (step === "success") {
    const journey = [
      ["Today", "Deposit received — your growth consultant is being assigned."],
      ["This week", "Catalogue collection + website, ad-account & payment gateway setup."],
      ["Week 3", "100-point checklist + your first category campaign goes live."],
      ["Month 2–3", "Marketing ROI & RTO tuned weekly — most brands turn profitable here."],
    ];
    return (
      <Shell step={step} pct={pct} maxWidth={560} hideBar>
        <div style={{ textAlign: "center" }}>
          <div style={{ width: 66, height: 66, borderRadius: 99, background: C.greenSoft, border: `1.5px solid ${C.green}`, display: "inline-flex", alignItems: "center", justifyContent: "center", marginBottom: 18 }}>
            <Check size={32} color={C.green} strokeWidth={3} />
          </div>
          <h1 style={{ fontSize: 27, fontWeight: 700, margin: "0 0 10px", letterSpacing: -0.5 }}>
            You're onboarded, {firstName}! 🎉
          </h1>
          <p style={{ color: C.sub, fontSize: 14.5, margin: "0 auto 26px", lineHeight: 1.6, maxWidth: 420 }}>
            {brandName || "Your brand"} is officially in setup. Here's exactly what happens next — no chasing required.
          </p>
        </div>

        <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 16, padding: "6px 22px 14px", marginBottom: 22 }}>
          {journey.map(([when, what], i) => (
            <div key={when} style={{ display: "flex", gap: 14, padding: "14px 0", borderBottom: i < journey.length - 1 ? `1px solid ${C.borderSoft}` : "none" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <span style={{ width: 11, height: 11, borderRadius: 99, background: i === 0 ? C.green : C.blue, flexShrink: 0, marginTop: 3 }} />
                {i < journey.length - 1 && <span style={{ width: 2, flex: 1, background: C.borderSoft, marginTop: 4 }} />}
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: i === 0 ? C.green : C.text }}>{when}</div>
                <div style={{ color: C.sub, fontSize: 13, marginTop: 2, lineHeight: 1.5 }}>{what}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ background: C.wa, borderRadius: 12, padding: "14px 18px", display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
          <MessageCircle size={20} color="#fff" />
          <span style={{ color: "#fff", fontSize: 13.5, fontWeight: 500 }}>Your consultant will reach out on WhatsApp at +91 {phone}.</span>
        </div>

        <button
          className="sd-ghost"
          onClick={() => { setStep("entry"); setName(""); setPhone(""); setPicked([]); setSkus(""); setGst(""); setCat(""); setChannel(""); setOrders(""); setEmail(""); setProblem(""); setChips([]); setSiteUrl(""); setBrandName(""); setDetected(null); setAccent(""); setTab(null); setPersonalizeOpen(false); setChosenSolutions([]); setPaying(false); setPayMethod("upi"); setConsultOpen(false); }}
          style={{ width: "100%", background: "transparent", border: `1px solid ${C.borderSoft}`, color: C.sub, fontFamily: "inherit", fontSize: 14, padding: "13px", borderRadius: 99, cursor: "pointer" }}
        >
          Restart the flow
        </button>
      </Shell>
    );
  }

  /* ---------- PHASE 3 · CALL BOOKED (warm handoff to sales) ---------- */
  if (step === "callbooked") {
    return (
      <Shell step={step} pct={pct} maxWidth={540} hideBar>
        <div style={{ marginBottom: 16 }}><BackBtn onClick={() => setStep("onboard")} /></div>
        <div style={{ textAlign: "center" }}>
          <div style={{ width: 64, height: 64, borderRadius: 99, background: C.blueSoft, border: `1.5px solid ${C.blueBorder}`, display: "inline-flex", alignItems: "center", justifyContent: "center", marginBottom: 18 }}>
            <Phone size={28} color={C.blue} />
          </div>
          <h1 style={{ fontSize: 25, fontWeight: 700, margin: "0 0 10px", letterSpacing: -0.5 }}>
            A consultant will call you — warm, not cold
          </h1>
          <p style={{ color: C.sub, fontSize: 14.5, margin: "0 auto 24px", lineHeight: 1.6, maxWidth: 420 }}>
            They'll already have everything you shared, so the call picks up where you left off — no repeating yourself.
          </p>
        </div>

        <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 16, padding: 20, marginBottom: 22 }}>
          <div style={{ fontSize: 12.5, fontWeight: 600, color: C.blue, marginBottom: 12, textTransform: "uppercase", letterSpacing: 0.3 }}>What they'll already know</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {[`${cat || "Category"} brand`, `${orders || "—"} orders/mo`, ...finalSolutions.map((s) => SOLUTIONS[s].title)].map((t) => (
              <span key={t} style={{ fontSize: 12.5, color: C.text, background: C.surface2, border: `1px solid ${C.borderSoft}`, padding: "6px 12px", borderRadius: 99 }}>{t}</span>
            ))}
          </div>
        </div>

        <div style={{ background: C.wa, borderRadius: 12, padding: "14px 18px", display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
          <MessageCircle size={20} color="#fff" />
          <span style={{ color: "#fff", fontSize: 13.5, fontWeight: 500 }}>Expect a WhatsApp message at +91 {phone} shortly.</span>
        </div>

        <PrimaryButton onClick={() => setStep("onboard")}>
          Actually, I'm ready to start <ArrowRight size={18} />
        </PrimaryButton>
      </Shell>
    );
  }

  return null;
}

const inputStyle = {
  width: "100%", background: C.surface2, border: `1px solid ${C.border}`, borderRadius: 12,
  color: C.text, fontFamily: "inherit", fontSize: 15, padding: "15px 16px", outline: "none",
  transition: "border-color .18s ease, box-shadow .18s ease",
};
