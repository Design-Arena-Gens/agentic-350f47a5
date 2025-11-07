"use client";

import { useMemo, useState } from "react";

const PHONE = "+966540000000"; // Replace with real business number
const WHATSAPP = "+966540000000"; // Replace with real business WhatsApp

const translations = {
  ar: {
    dir: "rtl",
    langLabel: "AR",
    headline: "????? ????? ?? ??????",
    sub: "????? ?????? ????? ??????? ???????? ? ???? ????? ?? ??? ?????",
    callNow: "???? ????",
    whatsapp: "??????",
    trust1: "???? ?????? ?????",
    trust2: "????? ???? ???? 24-48 ????",
    trust3: "????? ????? ????? ????",
    formTitle: "???? ????? ?????? ?????",
    name: "?????",
    phone: "??? ??????",
    address: "????/???????",
    submit: "????? ?????",
    or: "??"
  },
  bn: {
    dir: "ltr",
    langLabel: "BN",
    headline: "??????? ?????????? ?????",
    sub: "????? ? ?????? ???? ?????? ????? ? ??? ???? ???? ??????",
    callNow: "???? ?? ????",
    whatsapp: "????????????",
    trust1: "???? ?????? ? ??????",
    trust2: "??-?? ??????? ????? ?????????",
    trust3: "???-????????? ??????? ? ??????????",
    formTitle: "??? ???? ????? ??? ????",
    name: "???",
    phone: "?????? ?????",
    address: "?????/??????",
    submit: "?????????? ?????",
    or: "????"
  },
  en: {
    dir: "ltr",
    langLabel: "EN",
    headline: "Premium Curtains in Riyadh",
    sub: "Custom-made curtains for homes & offices ? Same-day free measurement",
    callNow: "Call Now",
    whatsapp: "WhatsApp",
    trust1: "Free measurement & design",
    trust2: "Fast installation in 24?48h",
    trust3: "Luxury fabrics with warranty",
    formTitle: "Book a free visit today",
    name: "Name",
    phone: "Phone",
    address: "District/Address",
    submit: "Send Request",
    or: "or"
  }
};

export default function HomePage() {
  const [lang, setLang] = useState("ar");
  const t = translations[lang];
  const dir = t.dir;

  const telHref = useMemo(() => `tel:${PHONE}`, []);
  const waHref = useMemo(
    () => `https://wa.me/${WHATSAPP.replace(/[^\d]/g, "")}?text=${encodeURIComponent("Hi, I'm interested in curtains in Riyadh")}`,
    []
  );

  return (
    <main style={{ fontFamily: "ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial", backgroundColor: "#0f172a", color: "#fff", minHeight: "100vh" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 20px", borderBottom: "1px solid #1f2937" }}>
        <div style={{ fontWeight: 700, letterSpacing: 0.5 }}>Riyadh Curtains</div>
        <div style={{ display: "flex", gap: 8 }}>
          {(["ar", "bn", "en"]).map(code => (
            <button key={code} onClick={() => setLang(code)} style={{ padding: "6px 10px", background: lang === code ? "#22c55e" : "#111827", color: "#fff", borderRadius: 6, border: "1px solid #374151" }}>
              {translations[code].langLabel}
            </button>
          ))}
        </div>
      </header>

      <section dir={dir} style={{ display: "grid", gridTemplateColumns: "1fr", gap: 24, padding: "32px 20px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 16 }}>
          <h1 style={{ fontSize: 36, lineHeight: 1.2, fontWeight: 800 }}>{t.headline}</h1>
          <p style={{ fontSize: 18, color: "#cbd5e1" }}>{t.sub}</p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <a href={telHref} style={{ background: "#22c55e", color: "#052e16", fontWeight: 700, padding: "12px 18px", borderRadius: 10, textDecoration: "none" }}>{t.callNow}</a>
            <a href={waHref} target="_blank" rel="noopener noreferrer" style={{ background: "#10b981", color: "#052e16", fontWeight: 700, padding: "12px 18px", borderRadius: 10, textDecoration: "none" }}>{t.whatsapp}</a>
          </div>
          <ul style={{ marginTop: 10, display: "grid", gap: 6, padding: 0, listStyle: "none", color: "#e2e8f0" }}>
            <li>? {t.trust1}</li>
            <li>? {t.trust2}</li>
            <li>? {t.trust3}</li>
          </ul>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 16 }}>
          <img src="https://images.unsplash.com/photo-1545239351-1141bd82e8a6?q=80&w=1600&auto=format&fit=crop" alt="Curtains" style={{ width: "100%", height: 280, objectFit: "cover", borderRadius: 12, border: "1px solid #1f2937" }} />
          <div style={{ background: "#0b1220", border: "1px solid #1f2937", borderRadius: 12, padding: 16 }}>
            <h2 style={{ marginBottom: 12, fontSize: 20, fontWeight: 700 }}>{t.formTitle}</h2>
            <form onSubmit={(e) => { e.preventDefault(); const form = e.currentTarget; const data = new FormData(form); const payload = Object.fromEntries(data.entries()); alert("Thank you! We will call you back shortly.\n" + JSON.stringify(payload, null, 2)); form.reset(); }} style={{ display: "grid", gap: 10 }}>
              <label style={{ display: "grid", gap: 6 }}>
                <span>{t.name}</span>
                <input name="name" required placeholder={t.name} style={{ background: "#0a0f1a", border: "1px solid #1f2937", borderRadius: 8, padding: "10px 12px", color: "#fff" }} />
              </label>
              <label style={{ display: "grid", gap: 6 }}>
                <span>{t.phone}</span>
                <input name="phone" required placeholder={t.phone} inputMode="tel" pattern="[0-9+\-\s]+" style={{ background: "#0a0f1a", border: "1px solid #1f2937", borderRadius: 8, padding: "10px 12px", color: "#fff" }} />
              </label>
              <label style={{ display: "grid", gap: 6 }}>
                <span>{t.address}</span>
                <input name="address" placeholder={t.address} style={{ background: "#0a0f1a", border: "1px solid #1f2937", borderRadius: 8, padding: "10px 12px", color: "#fff" }} />
              </label>
              <button type="submit" style={{ background: "#2563eb", color: "white", fontWeight: 700, padding: "12px 16px", borderRadius: 10, border: "1px solid #1d4ed8" }}>{t.submit}</button>
              <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#9ca3af" }}>
                <span style={{ flex: 1, height: 1, background: "#1f2937" }} />
                <span>{t.or}</span>
                <span style={{ flex: 1, height: 1, background: "#1f2937" }} />
              </div>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <a href={telHref} style={{ background: "#22c55e", color: "#052e16", fontWeight: 700, padding: "10px 14px", borderRadius: 8, textDecoration: "none" }}>{t.callNow}</a>
                <a href={waHref} target="_blank" rel="noopener noreferrer" style={{ background: "#10b981", color: "#052e16", fontWeight: 700, padding: "10px 14px", borderRadius: 8, textDecoration: "none" }}>{t.whatsapp}</a>
              </div>
            </form>
          </div>
        </div>
      </section>

      <footer style={{ padding: 20, textAlign: "center", borderTop: "1px solid #1f2937", color: "#94a3b8" }}>
        ? {new Date().getFullYear()} Riyadh Curtains ? CR: 101xxxxxx ? Riyadh, Saudi Arabia
      </footer>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: "Riyadh Curtains",
        image: [
          "https://agentic-350f47a5.vercel.app/og.jpg"
        ],
        telephone: PHONE,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Riyadh",
          addressCountry: "SA"
        },
        areaServed: "Riyadh",
        url: "https://agentic-350f47a5.vercel.app",
        sameAs: [
          "https://maps.google.com"
        ]
      }) }} />
    </main>
  );
}
