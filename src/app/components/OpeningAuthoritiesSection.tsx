import cuauhtemocPhoto from "../../../Ponentes/CUAUHTEMOC.jpg";

const authorities = [
  {
    name: "Cuauhtémoc Mancillas L.",
    role: "Jefe del Departamento de Computación",
    photo: cuauhtemocPhoto,
    accent: "#e879f9",
    imageBg: "linear-gradient(180deg, rgba(36,12,39,0.92), rgba(7,11,32,0.9))",
  },
];

export function OpeningAuthoritiesSection() {
  return (
    <section
      id="authorities"
      className="section-sheen relative overflow-hidden py-24"
      style={{
        background: "var(--section-alt-bg)",
        borderTop: "1px solid rgba(147,197,253,0.08)",
        borderBottom: "1px solid rgba(147,197,253,0.08)",
      }}
    >
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-[12%] h-[260px] w-[260px] opacity-10"
          style={{ background: "radial-gradient(circle, #38bdf8, transparent 72%)", filter: "blur(70px)" }}
        />
        <div
          className="absolute bottom-0 right-[10%] h-[260px] w-[260px] opacity-10"
          style={{ background: "radial-gradient(circle, #e879f9, transparent 72%)", filter: "blur(70px)" }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <div
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-5"
            style={{
              background: "rgba(56,189,248,0.08)",
              border: "1px solid rgba(56,189,248,0.22)",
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
              AUTORIDADES DE INAUGURACIÓN
            </span>
          </div>

          <h2
            className="mb-4"
            style={{
              fontFamily: "Space Grotesk, sans-serif",
              fontWeight: 700,
              fontSize: "clamp(1.9rem, 3.3vw, 2.9rem)",
              letterSpacing: "-0.02em",
              color: "#14213d",
            }}
          >
            Participación institucional
          </h2>

          <p
            className="max-w-2xl mx-auto"
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "1rem",
              lineHeight: 1.75,
              color: "rgba(51, 65, 85, 0.86)",
            }}
          >
            La apertura del taller contará con representación institucional del CINVESTAV y del área
            de Computación, presentada aquí de forma diferenciada de las ponencias académicas.
          </p>
        </div>

        <div className="mx-auto grid max-w-4xl gap-8 lg:grid-cols-1">
          {authorities.map((authority) => (
            <article
              key={authority.name}
              className="overflow-hidden rounded-[2rem]"
              style={{
                background: "linear-gradient(180deg, rgba(255,255,255,1), rgba(248,251,255,0.96))",
                border: `1px solid ${authority.accent}30`,
                boxShadow: "0 18px 60px rgba(148, 163, 184, 0.14)",
                backdropFilter: "blur(18px)",
              }}
            >
              <div className="grid md:grid-cols-[280px_minmax(0,1fr)]">
                <div
                  className="flex items-center justify-center p-5"
                  style={{
                    background: "linear-gradient(180deg, rgba(224,242,254,0.8), rgba(253,242,248,0.8))",
                    borderRight: "1px solid rgba(148,163,184,0.08)",
                  }}
                >
                  <div
                    className="w-full overflow-hidden rounded-[1.5rem] p-3"
                    style={{
                      background: "rgba(255,255,255,0.08)",
                      border: "1px solid rgba(255,255,255,0.12)",
                    }}
                  >
                    <img
                      src={authority.photo}
                      alt={`Fotografía de ${authority.name}`}
                      className="block h-[280px] w-full rounded-[1.1rem]"
                      style={{ objectFit: "contain", background: "rgba(255,255,255,0.03)" }}
                    />
                  </div>
                </div>

                <div className="flex flex-col justify-center p-7 md:p-8">
                  <p
                    className="mb-3"
                    style={{
                      fontFamily: "Space Mono, monospace",
                      fontSize: "0.7rem",
                      color: authority.accent,
                      letterSpacing: "0.12em",
                    }}
                  >
                    APERTURA INSTITUCIONAL
                  </p>

                  <h3
                    className="mb-4"
                    style={{
                      fontFamily: "Space Grotesk, sans-serif",
                      fontWeight: 700,
                      fontSize: "clamp(1.25rem, 2.1vw, 1.75rem)",
                      lineHeight: 1.2,
                      color: "#14213d",
                    }}
                  >
                    {authority.name}
                  </h3>

                  <div
                    className="inline-flex w-fit rounded-full px-4 py-2"
                    style={{
                      background: `${authority.accent}12`,
                      border: `1px solid ${authority.accent}28`,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "Inter, sans-serif",
                        fontSize: "0.96rem",
                        fontWeight: 600,
                        color: "#334155",
                        lineHeight: 1.5,
                      }}
                    >
                      {authority.role}
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
