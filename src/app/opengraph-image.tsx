import { ImageResponse } from "next/og";

export const alt = "CanteroLab — Banco de dados, cloud e código, investigados a fundo";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "radial-gradient(circle at 85% 10%, rgba(232,121,249,0.28), transparent 45%), radial-gradient(circle at 0% 100%, rgba(34,211,238,0.22), transparent 45%), linear-gradient(135deg, #050816, #0F172A)",
          color: "#F1F5F9",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid #1C2638",
            paddingBottom: "28px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <svg width="52" height="52" viewBox="0 0 64 64" fill="none">
              <defs>
                <linearGradient id="b2flow" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#38BDF8" />
                  <stop offset="0.55" stopColor="#818CF8" />
                  <stop offset="1" stopColor="#E879F9" />
                </linearGradient>
                <radialGradient id="b2node" cx="0.38" cy="0.35" r="0.75">
                  <stop offset="0" stopColor="#F5D0FE" />
                  <stop offset="0.55" stopColor="#E879F9" />
                  <stop offset="1" stopColor="#818CF8" />
                </radialGradient>
              </defs>
              <circle cx="47" cy="32" r="12.5" fill="#E879F9" opacity="0.16" />
              <path
                d="M8 17 H22 C32 17 35 24 40 28.5"
                stroke="url(#b2flow)"
                strokeLinecap="round"
                strokeWidth="5"
              />
              <path
                d="M8 32 H40"
                stroke="url(#b2flow)"
                strokeLinecap="round"
                strokeWidth="5.5"
              />
              <path
                d="M8 47 H22 C32 47 35 40 40 35.5"
                stroke="url(#b2flow)"
                strokeLinecap="round"
                strokeWidth="5"
              />
              <path
                d="M47 16.5 V23"
                stroke="#22D3EE"
                strokeLinecap="round"
                strokeWidth="1.5"
                opacity="0.8"
              />
              <path
                d="M47 41 V47.5"
                stroke="#38BDF8"
                strokeLinecap="round"
                strokeWidth="1.5"
                opacity="0.8"
              />
              <circle cx="47" cy="13.5" r="3" fill="#22D3EE" />
              <circle cx="47" cy="50.5" r="3" fill="#38BDF8" />
              <circle cx="47" cy="32" r="8.5" fill="url(#b2node)" />
              <circle cx="44.5" cy="29.5" r="1.2" fill="#FFFFFF" opacity="0.9" />
              <circle cx="47" cy="32" r="3" fill="#FFFFFF" />
            </svg>
            <span style={{ fontSize: 25, fontWeight: 700, letterSpacing: "0.08em" }}>
              CANTEROLAB
            </span>
          </div>
          <span style={{ color: "#94A3B8", fontFamily: "monospace", fontSize: 18 }}>
            cantero@lab:~
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: 920 }}>
          <span
            style={{
              color: "#22D3EE",
              fontFamily: "monospace",
              fontSize: 19,
              marginBottom: 18,
            }}
          >
            $ whoami
          </span>
          <span
            style={{
              fontSize: 64,
              fontWeight: 650,
              letterSpacing: "-0.045em",
              lineHeight: 1.08,
            }}
          >
            Banco de dados, cloud e código, investigados a fundo.
          </span>
        </div>

        <div style={{ display: "flex", gap: 14, color: "#CBD5E1", fontSize: 19 }}>
          <span>SQL Server</span>
          <span style={{ color: "#334155" }}>/</span>
          <span>Python</span>
          <span style={{ color: "#334155" }}>/</span>
          <span>IA</span>
          <span style={{ color: "#334155" }}>/</span>
          <span>Azure</span>
        </div>
      </div>
    ),
    size,
  );
}
