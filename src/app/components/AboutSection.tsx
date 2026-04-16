import { FlaskConical, BrainCircuit, Network, Activity } from "lucide-react";

const pillars = [
  {
    icon: FlaskConical,
    title: "Investigación de frontera",
    desc: "Ponencias que integran bioinformática, modelado computacional y datos clínicos reales.",
    color: "#e879f9",
    bg: "rgba(232,121,249,0.07)",
    border: "rgba(232,121,249,0.18)",
  },
  {
    icon: BrainCircuit,
    title: "Aprendizaje automático aplicado",
    desc: "Modelos de ML para predicción terapéutica, clasificación molecular y análisis de señales.",
    color: "#a855f7",
    bg: "rgba(168,85,247,0.07)",
    border: "rgba(168,85,247,0.18)",
  },
  {
    icon: Network,
    title: "Biología de sistemas",
    desc: "Redes de señalización, dinámica tumoral y modelado de la respuesta inmune antitumoral.",
    color: "#38bdf8",
    bg: "rgba(56,189,248,0.07)",
    border: "rgba(56,189,248,0.18)",
  },
  {
    icon: Activity,
    title: "Medicina de precisión",
    desc: "Desde scRNA-seq y transcriptómica hasta predicción de respuesta a inmunoterapia.",
    color: "#06b6d4",
    bg: "rgba(6,182,212,0.07)",
    border: "rgba(6,182,212,0.18)",
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="biomed-bg-section section-sheen relative overflow-hidden py-28"
      style={{
        background: "var(--section-bg)",
      }}
    >
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 right-0 w-[400px] h-[400px] opacity-10 rounded-full"
          style={{ background: "radial-gradient(circle, #e879f9, transparent 70%)", filter: "blur(65px)" }}
        />
        <div
          className="absolute bottom-0 left-0 w-[400px] h-[400px] opacity-8 rounded-full"
          style={{ background: "radial-gradient(circle, #38bdf8, transparent 70%)", filter: "blur(65px)" }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6"
              style={{
                background: "rgba(56,189,248,0.1)",
                border: "1px solid rgba(56,189,248,0.25)",
              }}
            >
              <span
                style={{
                  fontFamily: "Space Mono, monospace",
                  fontSize: "0.7rem",
                  color: "#38bdf8",
                  letterSpacing: "0.12em",
                }}
              >
                SOBRE EL TALLER
              </span>
            </div>

            <p
              className="mb-5"
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "1.02rem",
                lineHeight: 1.78,
                color: "rgba(51, 65, 85, 0.88)",
              }}
            >
              El{" "}
              <strong style={{ color: "#e879f9" }}>
                2º Taller de Inteligencia Artificial y Aprendizaje Automático para la Medicina de
                Precisión y de Sistemas
              </strong>{" "}
              reúne ponencias sobre análisis computacional, modelado estructural, aprendizaje
              automático y medicina de precisión aplicada a problemas biomédicos.
            </p>
            <p
              className="mb-0"
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "1.02rem",
                lineHeight: 1.78,
                color: "rgba(71, 85, 105, 0.82)",
              }}
            >
              El programa articula discusión académica en salud, biología de sistemas y análisis de
              datos biológicos.
            </p>

          </div>

          <div className="grid grid-cols-2 gap-4">
            {pillars.map((p, i) => {
              const Icon = p.icon;
              return (
                <div
                  key={i}
                  className="p-6 rounded-2xl transition-transform duration-300 hover:-translate-y-1"
                  style={{
                    background: `linear-gradient(180deg, rgba(255,255,255,0.98), rgba(248,251,255,0.94)), ${p.bg.replace("0.07", "0.12")}`,
                    border: `1px solid ${p.border}`,
                    backdropFilter: "blur(10px)",
                    boxShadow: "0 16px 36px rgba(148, 163, 184, 0.12)",
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                    style={{
                      background: `${p.color}20`,
                      border: `1px solid ${p.color}40`,
                    }}
                  >
                    <Icon size={18} style={{ color: p.color }} />
                  </div>
                  <h3
                    className="mb-2"
                    style={{
                      fontFamily: "Space Grotesk, sans-serif",
                      fontWeight: 600,
                      fontSize: "0.92rem",
                      color: "#14213d",
                      lineHeight: 1.35,
                    }}
                  >
                    {p.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: "0.8rem",
                      lineHeight: 1.65,
                      color: "rgba(191, 208, 237, 0.76)",
                    }}
                  >
                    {p.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
