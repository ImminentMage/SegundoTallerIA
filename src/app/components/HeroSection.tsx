import { NeuralCanvas } from "./NeuralCanvas";
import { ArrowRight, ChevronDown } from "lucide-react";
import cinvestavLogo from "../../../Ponentes/cinvestavipn_logo-Photoroom.png";

const workshopAddress =
  "Av. Instituto Politécnico Nacional No. 2508, Col. San Pedro Zacatenco, C.P. 07360, Ciudad de México";
const googleMapsUrl = "https://maps.app.goo.gl/hHdnAtL52t6ptKWSA?g_st=aw";
const teamsUrl = "https://teams.microsoft.com/meet/279414483498557?p=ocrj2My5qTWiwlohZg";

const scienceChips = [
  { label: "Medicina de Precisión", color: "#e879f9" },
  { label: "scRNA-seq", color: "#a855f7" },
  { label: "Inmunoterapia", color: "#38bdf8" },
  { label: "Biología Computacional", color: "#06b6d4" },
  { label: "Modelado Estructural", color: "#f472b6" },
  { label: "Infección Viral", color: "#818cf8" },
  { label: "Aprendizaje Automático", color: "#e879f9" },
];

export function HeroSection() {
  return (
    <section
      className="section-sheen relative min-h-screen overflow-hidden flex items-center"
      style={{
        background: "var(--hero-bg)",
      }}
    >
      <div className="absolute inset-0 opacity-55">
        <NeuralCanvas nodeCount={65} dark={false} />
      </div>

      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-40 -left-40 w-[650px] h-[650px] rounded-full opacity-18"
          style={{ background: "radial-gradient(circle, #e879f9 0%, transparent 70%)", filter: "blur(70px)" }}
        />
        <div
          className="absolute -bottom-40 -right-40 w-[650px] h-[650px] rounded-full opacity-15"
          style={{ background: "radial-gradient(circle, #06b6d4 0%, transparent 70%)", filter: "blur(70px)" }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full opacity-8"
          style={{ background: "radial-gradient(circle, #a855f7 0%, transparent 70%)", filter: "blur(90px)" }}
        />
      </div>

      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(232,121,249,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.6) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="absolute top-28 right-12 opacity-25 hidden lg:block pointer-events-none">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="absolute rounded-full border"
            style={{
              width: `${280 - i * 52}px`,
              height: `${280 - i * 52}px`,
              top: `${i * 26}px`,
              left: `${i * 26}px`,
              borderColor: i % 2 === 0 ? "rgba(232,121,249,0.35)" : "rgba(56,189,248,0.3)",
              animation: `spin ${14 + i * 4}s linear infinite ${i % 2 === 0 ? "" : "reverse"}`,
            }}
          />
        ))}
        <div
          className="absolute rounded-full"
          style={{
            width: "12px",
            height: "12px",
            top: "52px",
            left: "50%",
            transform: "translateX(-50%)",
            background: "#e879f9",
            boxShadow: "0 0 14px #e879f9",
          }}
        />
      </div>

      <div className="absolute bottom-36 left-10 opacity-20 hidden lg:block pointer-events-none">
        <svg width="100" height="100" viewBox="0 0 100 100">
          <polygon
            points="50,4 96,28 96,72 50,96 4,72 4,28"
            fill="none"
            stroke="url(#hexGrad)"
            strokeWidth="1.2"
          />
          <polygon
            points="50,18 82,35 82,65 50,82 18,65 18,35"
            fill="none"
            stroke="url(#hexGrad2)"
            strokeWidth="0.8"
          />
          <defs>
            <linearGradient id="hexGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#e879f9" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
            <linearGradient id="hexGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-20 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h1
            className="mb-6 max-w-5xl"
            style={{
              fontFamily: "Space Grotesk, sans-serif",
              fontWeight: 700,
              fontSize: "clamp(1.65rem, 3.4vw, 2.85rem)",
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              color: "#14213d",
            }}
          >
            <span className="block">2º Taller de</span>
            <span
              className="block"
              style={{
                background: "linear-gradient(135deg, #e879f9 0%, #a855f7 45%, #38bdf8 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Inteligencia Artificial
            </span>
            <span className="block">y Aprendizaje Automático</span>
            <span
              className="block"
              style={{
                background: "linear-gradient(135deg, #c084fc 0%, #60a5fa 55%, #22d3ee 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              para la Medicina de Precisión y de Sistemas
            </span>
          </h1>

          <div
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full mb-7"
            style={{
              background: "rgba(20, 184, 166, 0.08)",
              border: "1px solid rgba(20, 184, 166, 0.25)",
              backdropFilter: "blur(10px)",
            }}
          >
            <img
              src={cinvestavLogo}
              alt="CINVESTAV"
              style={{ width: "16px", height: "16px", objectFit: "contain", opacity: 0.9 }}
            />
            <span
              style={{
                fontFamily: "Space Mono, monospace",
                fontSize: "0.72rem",
                color: "#14b8a6",
                letterSpacing: "0.1em",
              }}
            >
              CINVESTAV · ABRIL 2026
            </span>
          </div>

          <div
            className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2"
            style={{
              fontFamily: "Space Mono, monospace",
              fontSize: "0.76rem",
              color: "rgba(51, 65, 85, 0.8)",
              letterSpacing: "0.04em",
            }}
          >
            <span style={{ color: "#e879f9", fontWeight: 700 }}>2ª Ed.</span>
            <span style={{ color: "rgba(148, 163, 184, 0.9)" }}>•</span>
            <span
              className="rounded-full px-3 py-1"
              style={{
                fontSize: "clamp(0.92rem, 1.3vw, 1.12rem)",
                fontWeight: 800,
                color: "#1e3a8a",
                letterSpacing: "0.02em",
                background: "linear-gradient(135deg, rgba(232,121,249,0.14), rgba(56,189,248,0.14))",
                border: "1px solid rgba(125, 211, 252, 0.32)",
                boxShadow: "0 10px 24px rgba(125, 211, 252, 0.12)",
              }}
            >
              20 y 21 de abril de 2026
            </span>
          </div>

          <p
            className="mb-5 max-w-xl"
            style={{
              fontFamily: "Inter, sans-serif",
              fontWeight: 500,
              fontSize: "clamp(1.12rem, 1.7vw, 1.35rem)",
              lineHeight: 1.75,
              color: "#7e22ce",
              fontStyle: "italic",
            }}
          >
            Espacio científico de sinergia entre IA, Aprendizaje Automático, y Medicina y
            Biología
          </p>

          <div
            className="mb-10 max-w-2xl rounded-[1.6rem] p-5"
            style={{
              background: "linear-gradient(135deg, rgba(255,255,255,0.94), rgba(245,249,255,0.95))",
              border: "1px solid rgba(125, 211, 252, 0.28)",
              boxShadow: "0 18px 42px rgba(148, 163, 184, 0.14)",
            }}
          >
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-lg">
                <p
                  style={{
                    fontFamily: "Space Mono, monospace",
                    fontSize: "clamp(1.3rem, 2.4vw, 1.7rem)",
                    fontWeight: 800,
                    color: "#be185d",
                    letterSpacing: "0.03em",
                    lineHeight: 1.4,
                  }}
                >
                  20 de abril
                </p>
                <p
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "1rem",
                    fontWeight: 700,
                    color: "#14213d",
                    lineHeight: 1.55,
                    marginTop: "0.35rem",
                  }}
                >
                  Auditorio Jorge Suárez Díaz, Departamento de Computación - CINVESTAV
                </p>
              </div>

              <div className="max-w-md">
                <p
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "0.94rem",
                    color: "rgba(51, 65, 85, 0.92)",
                    lineHeight: 1.65,
                  }}
                >
                  {workshopAddress}
                </p>
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex min-h-[44px] items-center justify-center rounded-full px-4 py-2 transition-all duration-300 hover:scale-[1.02]"
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "0.92rem",
                    fontWeight: 700,
                    color: "#0f172a",
                    background: "linear-gradient(135deg, rgba(232,121,249,0.16), rgba(56,189,248,0.14))",
                    border: "1px solid rgba(125, 211, 252, 0.3)",
                  }}
                >
                  Ver ubicación del Departamento de Computación
                </a>
              </div>
            </div>

          </div>

          <div className="flex flex-wrap items-stretch sm:items-center gap-4">
            <a
              href="#program"
              className="inline-flex min-h-[56px] items-center justify-center gap-2.5 px-7 py-4 rounded-full text-white transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              style={{
                fontFamily: "Inter, sans-serif",
                fontWeight: 600,
                fontSize: "1rem",
                background: "linear-gradient(135deg, #e879f9 0%, #a855f7 50%, #38bdf8 100%)",
                boxShadow: "0 0 30px rgba(168, 85, 247, 0.45), 0 4px 15px rgba(0,0,0,0.3)",
              }}
            >
              Programa
              <ArrowRight size={17} />
            </a>
            <a
              href="#talks"
              className="inline-flex min-h-[56px] items-center justify-center gap-2.5 px-7 py-4 rounded-full transition-all duration-300 hover:scale-105"
              style={{
                fontFamily: "Inter, sans-serif",
                fontWeight: 600,
                fontSize: "1rem",
                color: "#1e293b",
                background: "rgba(255,255,255,0.86)",
                border: "1px solid rgba(125,211,252,0.3)",
                backdropFilter: "blur(10px)",
              }}
            >
              Ponencias
            </a>
            <div
              className="flex min-h-[56px] flex-col justify-center rounded-[1.4rem] px-4 py-3"
              style={{
                background: "rgba(255,255,255,0.82)",
                border: "1px solid rgba(125,211,252,0.24)",
                backdropFilter: "blur(10px)",
              }}
            >
              <span
                style={{
                  fontFamily: "Space Mono, monospace",
                  fontSize: "0.62rem",
                  letterSpacing: "0.1em",
                  color: "#7c3aed",
                  textTransform: "uppercase",
                }}
              >
                Transmisión en línea
              </span>
              <a
                href={teamsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center text-sm transition-opacity hover:opacity-80"
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "0.92rem",
                  fontWeight: 600,
                  color: "#1d4ed8",
                }}
              >
                2o TIAAA-MPS 2026
              </a>
            </div>
          </div>
        </div>

        <div className="hidden lg:flex justify-center items-center relative">
          <div className="relative flex items-center justify-center">
            <div
              className="absolute rounded-full"
              style={{
                width: "420px",
                height: "420px",
                top: "-12px",
                left: "-12px",
                background: "conic-gradient(from 0deg, #e879f9, #a855f7, #38bdf8, #06b6d4, #e879f9)",
                padding: "1.5px",
                borderRadius: "50%",
                animation: "spin 14s linear infinite",
              }}
            >
              <div className="w-full h-full rounded-full" style={{ background: "rgba(255, 255, 255, 0.94)" }} />
            </div>

            <div
              className="w-96 h-96 rounded-full flex items-center justify-center relative z-10"
              style={{
                background:
                  "radial-gradient(ellipse at 35% 35%, rgba(232,121,249,0.2), rgba(168,85,247,0.12), rgba(6,182,212,0.08), transparent 72%)",
                border: "1px solid rgba(232,121,249,0.18)",
                boxShadow: "0 0 80px rgba(232,121,249,0.12), 0 0 160px rgba(56,189,248,0.08)",
              }}
            >
              <div className="text-center px-6">
                <div
                  className="mx-auto w-20 h-20 rounded-2xl flex items-center justify-center mb-5"
                  style={{
                    background: "linear-gradient(135deg, rgba(232,121,249,0.2), rgba(56,189,248,0.1))",
                    border: "1px solid rgba(232,121,249,0.3)",
                    boxShadow: "0 0 30px rgba(232,121,249,0.15)",
                  }}
                >
                  <svg viewBox="0 0 48 48" width="44" height="44" fill="none">
                    <path
                      d="M12 6 C16 14, 32 14, 36 22 C32 30, 16 30, 12 38"
                      stroke="#e879f9"
                      strokeWidth="1.8"
                      fill="none"
                      strokeLinecap="round"
                    />
                    <path
                      d="M36 6 C32 14, 16 14, 12 22 C16 30, 32 30, 36 38"
                      stroke="#38bdf8"
                      strokeWidth="1.8"
                      fill="none"
                      strokeLinecap="round"
                    />
                    <line x1="14" y1="10" x2="34" y2="10" stroke="#a855f7" strokeWidth="1" opacity="0.7" />
                    <line x1="12.5" y1="18" x2="35.5" y2="18" stroke="#a855f7" strokeWidth="1" opacity="0.7" />
                    <line x1="12.5" y1="26" x2="35.5" y2="26" stroke="#a855f7" strokeWidth="1" opacity="0.7" />
                    <line x1="14" y1="34" x2="34" y2="34" stroke="#a855f7" strokeWidth="1" opacity="0.7" />
                    <circle cx="14" cy="10" r="2" fill="#e879f9" opacity="0.9" />
                    <circle cx="34" cy="10" r="2" fill="#38bdf8" opacity="0.9" />
                    <circle cx="12.5" cy="26" r="2" fill="#e879f9" opacity="0.9" />
                    <circle cx="35.5" cy="26" r="2" fill="#38bdf8" opacity="0.9" />
                  </svg>
                </div>
                <div
                  style={{
                    fontFamily: "Space Mono, monospace",
                    fontSize: "0.65rem",
                    color: "#e879f9",
                    letterSpacing: "0.18em",
                    opacity: 0.85,
                  }}
                >
                  MEDICINA · IA · SISTEMAS
                </div>
              </div>

              {scienceChips.slice(0, 5).map((chip, i) => {
                const positions = [
                  { top: "6%", left: "50%" },
                  { top: "28%", left: "94%" },
                  { top: "70%", left: "88%" },
                  { top: "88%", left: "40%" },
                  { top: "22%", left: "4%" },
                ];
                const pos = positions[i];
                return (
                  <div
                    key={chip.label}
                    className="absolute px-3 py-1.5 rounded-full whitespace-nowrap"
                    style={{
                      top: pos.top,
                      left: pos.left,
                      transform: "translate(-50%, -50%)",
                      background: "rgba(255, 255, 255, 0.88)",
                      border: `1px solid ${chip.color}50`,
                      backdropFilter: "blur(10px)",
                      boxShadow: `0 0 12px ${chip.color}28`,
                      fontFamily: "Space Mono, monospace",
                      fontSize: "0.6rem",
                      color: chip.color,
                      letterSpacing: "0.04em",
                    }}
                  >
                    {chip.label}
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "0.68rem",
            color: "#64748b",
            letterSpacing: "0.15em",
          }}
        >
          EXPLORAR
        </span>
        <ChevronDown size={16} style={{ color: "#64748b" }} />
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}
