import { CalendarDays, Clock3, Coffee, ExternalLink, Link2, MapPin, Mic2, Presentation, Users } from "lucide-react";
import posterArtwork from "../../../Ponentes/Cartel Taller ML&AI.jpeg";

const posterPageUrl = "https://sites.google.com/site/alfonsorojas/talleria";
const matiasInstitutionalUrl =
  "https://cinvestav.mx/investigacion/directorio-de-investigacion/jose-matias-alvarado-mentado";
const anaLorenaInstitutionalUrl =
  "https://www.cinvestav.mx/investigacion/directorio-de-investigacion/ana-lorena-gutierrez-escolano";
const joseVazquezInstitutionalUrl =
  "https://www.cinvestav.mx/zacatenco/farmacologia/conocimiento/directorio-de-investigacion/jose-vazquez-prado";
const leopoldoInstitutionalUrl =
  "https://ccc.inaoep.mx/directorio-de-investigadores-y-personal/investigadores/leopoldo-altamirano-robles";

// TODO: Add official institutional page URLs for Dr. Alfonso Rojas Domínguez, Dr. Irving Ulises Martínez Vargas,
// Dr. Ricardo Menchaca, Dr. Ricardo Barrón, Dra. Lourdes Noemí Santos, Dr. Jesús Yaljá Montiel and Dr. Andrés Espinal.

type AgendaItem = {
  time: string;
  title?: string;
  speaker?: string;
  location?: string;
  coordinator?: string;
  type: "session" | "talk" | "poster" | "coffee" | "meal" | "roundtable" | "closing";
  accent: string;
};

type ProgramDay = {
  dayLabel: string;
  heading: string;
  coordinator: string;
  accent: string;
  items: AgendaItem[];
};

const programDays: ProgramDay[] = [
  {
    dayLabel: "Día 1",
    heading: "20 de abril · Auditorio Jorge Suárez Díaz, Depto. de Computación - CINVESTAV",
    coordinator: "Coordinador: Dr. José Matías Alvarado Mentado, CINVESTAV",
    accent: "#e879f9",
    items: [
      {
        time: "09:00 - 09:15",
        title: "Inauguración",
        speaker: "Cuauhtémoc Mancillas L. y Dr. José Matías Alvarado Mentado y Dr. Alfonso Rojas Domínguez",
        location: "Auditorio Jorge Suárez Díaz, Depto. de Computación - CINVESTAV",
        type: "session",
        accent: "#a855f7",
      },
      {
        time: "09:15 - 09:25",
        title:
          "Presentación del Taller de IA y Aprendizaje Automático para la Medicina de Precisión y de Sistemas, TIAAA-MPS 2026.",
        speaker: "Dr. José Matías Alvarado Mentado",
        location: "Auditorio Jorge Suárez Díaz, Depto. de Computación - CINVESTAV",
        coordinator: "Coordinador: Dr. José Matías Alvarado Mentado, CINVESTAV",
        type: "talk",
        accent: "#38bdf8",
      },
      {
        time: "09:25 - 10:00",
        title: "Pronosticando la evolución de tumores en mastografías mediante redes generativas.",
        speaker: "Dr. Alfonso Rojas Domínguez",
        location: "Auditorio Jorge Suárez Díaz, Depto. de Computación - CINVESTAV",
        coordinator: "Coordinador: Dr. José Matías Alvarado Mentado, CINVESTAV",
        type: "talk",
        accent: "#e879f9",
      },
      {
        time: "10:00 - 10:45",
        title: "Redes de señalización oncogénica en la migración de células cancerosas.",
        speaker: "Dr. José Vázquez Prado",
        location: "Auditorio Jorge Suárez Díaz, Depto. de Computación - CINVESTAV",
        coordinator: "Coordinador: Dr. José Matías Alvarado Mentado, CINVESTAV",
        type: "talk",
        accent: "#c084fc",
      },
      {
        time: "10:45 - 11:15",
        title: "Sesión de posters",
        location: "Auditorio Jorge Suárez Díaz, Depto. de Computación - CINVESTAV",
        coordinator: "Coordinador: Dr. José Matías Alvarado Mentado, CINVESTAV",
        type: "poster",
        accent: "#22d3ee",
      },
      {
        time: "11:15 - 12:00",
        title: "Impact of Altered Oxygen Level on the Growth Dynamics of Hanging Tumor.",
        speaker: "Dr. Leopoldo Altamirano Robles",
        location: "Auditorio Jorge Suárez Díaz, Depto. de Computación - CINVESTAV",
        coordinator: "Coordinador: Dr. José Matías Alvarado Mentado, CINVESTAV",
        type: "talk",
        accent: "#f97316",
      },
      {
        time: "12:00 - 12:25",
        title: "Predicción de respuesta a la inmunoterapia en cáncer de mama con scRNA-seq y aprendizaje automático.",
        speaker: "Dr. Irving Ulises Martínez Vargas",
        location: "Auditorio Jorge Suárez Díaz, Depto. de Computación - CINVESTAV",
        coordinator: "Coordinador: Dr. José Matías Alvarado Mentado, CINVESTAV",
        type: "talk",
        accent: "#38bdf8",
      },
      {
        time: "12:25 - 12:50",
        speaker: "Dr. José Matías Alvarado Mentado",
        location: "Auditorio Jorge Suárez Díaz, Depto. de Computación - CINVESTAV",
        coordinator: "Coordinador: Dr. José Matías Alvarado Mentado, CINVESTAV",
        type: "talk",
        accent: "#8b5cf6",
      },
      {
        time: "13:00 - 14:00",
        title: "Mesa Redonda",
        location: "Auditorio Jorge Suárez Díaz, Depto. de Computación - CINVESTAV",
        coordinator: "Coordina: Matías Alvarado",
        type: "roundtable",
        accent: "#22d3ee",
      },
    ],
  },
  {
    dayLabel: "Día 2",
    heading: "21 de abril · Auditorio Adolfo Guzmán Arenas, CIC-IPN",
    coordinator: "Coordinador: Dr. Alfonso Rojas Domínguez, CIC-IPN",
    accent: "#38bdf8",
    items: [
      {
        time: "09:00 - 09:15",
        title: "Registro / Bienvenida",
        location: "Auditorio Adolfo Guzmán Arenas, CIC-IPN",
        coordinator: "Coordinador: Dr. Alfonso Rojas Domínguez, CIC-IPN",
        type: "session",
        accent: "#38bdf8",
      },
      {
        time: "09:15 - 10:00",
        title:
          "Computación al rescate: predicción de complejos proteicos en infección viral, el caso FUT8–LC–VP1 en calicivirus felino.",
        speaker: "Dra. Ana Lorena Gutiérrez",
        location: "Auditorio Adolfo Guzmán Arenas, CIC-IPN",
        coordinator: "Coordinador: Dr. Alfonso Rojas Domínguez, CIC-IPN",
        type: "talk",
        accent: "#e879f9",
      },
      {
        time: "10:00 - 10:35",
        title: "Métodos de fusión multimodal para la predicción de calidad del sueño.",
        speaker: "Dr. Ricardo Menchaca",
        location: "Auditorio Adolfo Guzmán Arenas, CIC-IPN",
        coordinator: "Coordinador: Dr. Alfonso Rojas Domínguez, CIC-IPN",
        type: "talk",
        accent: "#c084fc",
      },
      {
        time: "10:35 - 10:50",
        title: "Posters - Café",
        location: "Auditorio Adolfo Guzmán Arenas, CIC-IPN",
        coordinator: "Coordinador: Dr. Alfonso Rojas Domínguez, CIC-IPN",
        type: "coffee",
        accent: "#f59e0b",
      },
      {
        time: "10:50 - 11:25",
        title: "Diagnóstico de trastornos psicológicos mediante el EEG.",
        speaker: "Dr. Ricardo Barrón",
        location: "Auditorio Adolfo Guzmán Arenas, CIC-IPN",
        coordinator: "Coordinador: Dr. Alfonso Rojas Domínguez, CIC-IPN",
        type: "talk",
        accent: "#38bdf8",
      },
      {
        time: "11:25 - 12:00",
        title: "Diagnóstico temprano del cáncer de mama: un nuevo horizonte desde la I.A.",
        speaker: "Dra. Lourdes Noemí Santos",
        location: "Auditorio Adolfo Guzmán Arenas, CIC-IPN",
        coordinator: "Coordinador: Dr. Alfonso Rojas Domínguez, CIC-IPN",
        type: "talk",
        accent: "#e879f9",
      },
      {
        time: "12:00 - 12:30",
        title: "Sesión de Posters",
        location: "Auditorio Adolfo Guzmán Arenas, CIC-IPN",
        coordinator: "Coordinador: Dr. Alfonso Rojas Domínguez, CIC-IPN",
        type: "poster",
        accent: "#22d3ee",
      },
      {
        time: "12:30 - 13:30",
        title: "Comida",
        location: "Auditorio Adolfo Guzmán Arenas, CIC-IPN",
        coordinator: "Coordinador: Dr. Alfonso Rojas Domínguez, CIC-IPN",
        type: "meal",
        accent: "#14b8a6",
      },
      {
        time: "13:30 - 14:05",
        title: "Análisis inteligente de espectros de fluorescencia inducida de biopsias hepáticas.",
        speaker: "Dr. Jesús Yaljá Montiel",
        location: "Auditorio Adolfo Guzmán Arenas, CIC-IPN",
        coordinator: "Coordinador: Dr. Alfonso Rojas Domínguez, CIC-IPN",
        type: "talk",
        accent: "#38bdf8",
      },
      {
        time: "14:05 - 14:40",
        title: "Cómputo Reservorio para el diagnóstico automático de electrocardiogramas.",
        speaker: "Dr. Andrés Espinal",
        location: "Auditorio Adolfo Guzmán Arenas, CIC-IPN",
        coordinator: "Coordinador: Dr. Alfonso Rojas Domínguez, CIC-IPN",
        type: "talk",
        accent: "#8b5cf6",
      },
      {
        time: "14:40 - 15:00",
        title: "Discusión final / Clausura",
        location: "Auditorio Adolfo Guzmán Arenas, CIC-IPN",
        coordinator: "Coordinador: Dr. Alfonso Rojas Domínguez, CIC-IPN",
        type: "closing",
        accent: "#f472b6",
      },
    ],
  },
];

const typeConfig = {
  session: { icon: Users, label: "Sesión" },
  talk: { icon: Mic2, label: "Ponencia" },
  poster: { icon: Presentation, label: "Posters" },
  coffee: { icon: Coffee, label: "Café" },
  meal: { icon: Coffee, label: "Comida" },
  roundtable: { icon: Users, label: "Mesa redonda" },
  closing: { icon: CalendarDays, label: "Cierre" },
} as const;

function ProgramSpeaker({ item }: { item: AgendaItem }) {
  if (!item.speaker) {
    return null;
  }

  if (item.title === "Inauguración") {
    const inaugurationNames = item.speaker.split(" y ");
    return (
      <span className="flex flex-col gap-1">
        {inaugurationNames.map((name) => (
          <span key={name}>{renderInstitutionalName(name)}</span>
        ))}
      </span>
    );
  }

  return <span>{renderInstitutionalName(item.speaker)}</span>;
}

function renderInstitutionalName(name: string) {
  const cleanName = name.trim();
  const institutionalLinks: Record<string, string> = {
    "Dr. José Matías Alvarado Mentado": matiasInstitutionalUrl,
    "Matías Alvarado": matiasInstitutionalUrl,
    "Dra. Ana Lorena Gutiérrez": anaLorenaInstitutionalUrl,
    "Dra. Ana Lorena Gutiérrez Escolano": anaLorenaInstitutionalUrl,
    "Dr. José Vázquez Prado": joseVazquezInstitutionalUrl,
    "José Vázquez Prado": joseVazquezInstitutionalUrl,
    "Dr. Leopoldo Altamirano Robles": leopoldoInstitutionalUrl,
    "Leopoldo Altamirano Robles": leopoldoInstitutionalUrl,
  };
  const url = institutionalLinks[cleanName];

  if (!url) {
    return cleanName;
  }

  return (
    <a href={url} target="_blank" rel="noreferrer" style={{ color: "#0f172a", textDecoration: "underline" }}>
      {cleanName}
    </a>
  );
}

export function TopicsSection() {
  return (
    <section
      id="program"
      className="biomed-bg-section section-sheen relative overflow-hidden py-28"
      style={{
        background: "var(--section-bg)",
      }}
    >
      <div
        className="absolute inset-0 opacity-[0.028]"
        style={{
          backgroundImage: "radial-gradient(rgba(232,121,249,0.9) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="mb-16 text-center">
          <div
            className="mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5"
            style={{
              background: "rgba(232,121,249,0.1)",
              border: "1px solid rgba(232,121,249,0.25)",
            }}
          >
            <span
              style={{
                fontFamily: "Space Mono, monospace",
                fontSize: "0.7rem",
                color: "#e879f9",
                letterSpacing: "0.12em",
              }}
            >
              PROGRAMA
            </span>
          </div>

          <h2
            className="mb-4"
            style={{
              fontFamily: "Space Grotesk, sans-serif",
              fontWeight: 700,
              fontSize: "clamp(2rem, 3.6vw, 3.1rem)",
              letterSpacing: "-0.02em",
              color: "#14213d",
            }}
          >
            Programa completo ·{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #e879f9, #a855f7, #38bdf8)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              20 y 21 de abril
            </span>
          </h2>

          <p
            className="mx-auto max-w-3xl"
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "1rem",
              lineHeight: 1.75,
              color: "rgba(51, 65, 85, 0.9)",
            }}
          >
            Consulta la agenda oficial del taller por día, con horarios, sedes, coordinación y
            participación académica confirmada.
          </p>
        </div>

        <div className="grid gap-10">
          {programDays.map((day, dayIndex) => (
            <section
              key={day.dayLabel}
              className="overflow-hidden rounded-[2rem]"
              style={{
                background:
                  dayIndex === 0
                    ? "linear-gradient(180deg, rgba(255,255,255,0.98), rgba(244,248,255,0.94))"
                    : "linear-gradient(180deg, rgba(255,251,255,0.98), rgba(240,247,255,0.94))",
                border: `1px solid ${day.accent}28`,
                boxShadow: "0 22px 70px rgba(148, 163, 184, 0.18)",
                backdropFilter: "blur(18px)",
              }}
            >
              <div className="px-6 py-6 md:px-8" style={{ borderBottom: "1px solid rgba(148,163,184,0.16)" }}>
                <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                  <div>
                    <div
                      className="mb-4 inline-flex items-center gap-2 rounded-full px-4 py-1.5"
                      style={{
                        background: `${day.accent}14`,
                        border: `1px solid ${day.accent}28`,
                      }}
                    >
                      <CalendarDays size={13} style={{ color: day.accent }} />
                      <span
                        style={{
                          fontFamily: "Space Mono, monospace",
                          fontSize: "0.68rem",
                          color: day.accent,
                          letterSpacing: "0.12em",
                        }}
                      >
                        {day.dayLabel.toUpperCase()}
                      </span>
                    </div>

                    <h3
                      style={{
                        fontFamily: "Space Grotesk, sans-serif",
                        fontWeight: 700,
                        fontSize: "clamp(1.2rem, 1.7vw, 1.45rem)",
                        color: "#14213d",
                        lineHeight: 1.28,
                      }}
                    >
                      {day.heading.split(" · ")[0]}
                    </h3>
                    <p
                      style={{
                        fontFamily: "Inter, sans-serif",
                        fontSize: "0.58rem",
                        color: "#1e3a8a",
                        lineHeight: 1.55,
                        letterSpacing: "0.03em",
                        marginTop: "0.45rem",
                      }}
                    >
                      {day.heading.split(" · ")[1]}
                    </p>
                  </div>

                  <div
                    className="rounded-2xl px-4 py-3"
                    style={{
                      background: "rgba(248,250,252,0.96)",
                      border: "1px solid rgba(148,163,184,0.18)",
                    }}
                  >
                    <p
                      style={{
                        fontFamily: "Inter, sans-serif",
                        fontSize: "0.92rem",
                        lineHeight: 1.65,
                        color: "rgba(51, 65, 85, 0.92)",
                      }}
                    >
                      {day.coordinator === "Coordinador: Dr. José Matías Alvarado Mentado, CINVESTAV" ? (
                        <>
                          Coordinador: {renderInstitutionalName("Dr. José Matías Alvarado Mentado")}, CINVESTAV
                        </>
                      ) : (
                        day.coordinator
                      )}
                    </p>
                  </div>
                </div>
              </div>

              <div className="px-6 py-8 md:px-8">
                <div className="relative">
                  <div
                    className="absolute bottom-0 left-[101px] top-0 hidden w-px md:block"
                    style={{
                      background:
                        "linear-gradient(180deg, transparent, rgba(232,121,249,0.26) 10%, rgba(56,189,248,0.28) 80%, transparent)",
                    }}
                  />

                  <div className="space-y-4">
                    {day.items.map((item) => {
                      const type = typeConfig[item.type];
                      const Icon = type.icon;
                      return (
                        <article key={`${day.dayLabel}-${item.time}-${item.title ?? item.speaker ?? item.type}`} className="group flex gap-4 md:gap-6">
                          <div className="hidden w-[92px] shrink-0 text-right md:block">
                            <span
                              style={{
                                fontFamily: "Space Mono, monospace",
                                fontSize: "0.76rem",
                                color: item.accent,
                                letterSpacing: "0.04em",
                              }}
                            >
                              {item.time}
                            </span>
                          </div>

                          <div
                            className="mt-1 hidden h-6 w-6 shrink-0 items-center justify-center rounded-full md:flex"
                            style={{
                              background: `${item.accent}18`,
                              border: `1.5px solid ${item.accent}56`,
                              boxShadow: `0 0 12px ${item.accent}25`,
                            }}
                          >
                            <div className="h-2 w-2 rounded-full" style={{ background: item.accent }} />
                          </div>

                          <div
                            className="flex-1 rounded-[1.5rem] p-5 transition-transform duration-300 group-hover:-translate-y-0.5"
                            style={{
                              background:
                                item.type === "poster"
                                  ? "linear-gradient(180deg, rgba(240,253,250,0.98), rgba(236,252,255,0.95))"
                                  : item.type === "coffee" || item.type === "meal"
                                    ? "linear-gradient(180deg, rgba(255,247,237,0.98), rgba(255,251,235,0.94))"
                                    : item.type === "roundtable" || item.type === "closing"
                                      ? "linear-gradient(180deg, rgba(239,246,255,0.98), rgba(238,242,255,0.94))"
                                      : "linear-gradient(180deg, rgba(255,255,255,0.98), rgba(244,248,255,0.94))",
                              border: `1px solid ${item.accent}24`,
                              boxShadow: "0 14px 32px rgba(148, 163, 184, 0.16)",
                            }}
                          >
                            <div className="mb-3 flex flex-wrap items-center gap-3">
                              <div className="flex items-center gap-2 md:hidden">
                                <Clock3 size={12} style={{ color: item.accent }} />
                                <span
                                  style={{
                                    fontFamily: "Space Mono, monospace",
                                    fontSize: "0.74rem",
                                    color: item.accent,
                                  }}
                                >
                                  {item.time}
                                </span>
                              </div>

                              <span
                                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1"
                                style={{
                                  background: `${item.accent}14`,
                                  border: `1px solid ${item.accent}24`,
                                  fontFamily: "Space Mono, monospace",
                                  fontSize: "0.62rem",
                                  color: item.accent,
                                  letterSpacing: "0.08em",
                                }}
                              >
                                <Icon size={11} />
                                {type.label}
                              </span>
                            </div>

                            <div className="space-y-3">
                              {item.title && (
                                <h4
                                  style={{
                                    fontFamily: "Space Grotesk, sans-serif",
                                    fontWeight: 700,
                                    fontSize: "1.02rem",
                                    color: "#14213d",
                                    lineHeight: 1.45,
                                  }}
                                >
                                  {item.title}
                                </h4>
                              )}

                              {item.speaker &&
                                (item.title === "Inauguración" ||
                                item.title ===
                                  "Presentación del Taller de IA y Aprendizaje Automático para la Medicina de Precisión y de Sistemas, TIAAA-MPS 2026." ? (
                                  <div
                                    style={{
                                      fontFamily: "Inter, sans-serif",
                                      fontSize: "0.92rem",
                                      color: "rgba(51, 65, 85, 0.92)",
                                      lineHeight: 1.7,
                                    }}
                                  >
                                    <ProgramSpeaker item={item} />
                                  </div>
                                ) : (
                                  <p
                                    style={{
                                      fontFamily: "Inter, sans-serif",
                                      fontSize: "0.92rem",
                                      color: "rgba(51, 65, 85, 0.92)",
                                      lineHeight: 1.7,
                                    }}
                                  >
                                    <strong style={{ color: "#14213d" }}>Ponente:</strong>{" "}
                                    <ProgramSpeaker item={item} />
                                  </p>
                                ))}

                              {item.type === "roundtable" && item.coordinator && (
                                <p
                                  style={{
                                    fontFamily: "Inter, sans-serif",
                                    fontSize: "0.92rem",
                                    color: "rgba(51, 65, 85, 0.92)",
                                    lineHeight: 1.7,
                                  }}
                                >
                                  Coordina: {renderInstitutionalName("Matías Alvarado")}
                                </p>
                              )}

                              {item.location && (
                                <div
                                  className="rounded-2xl px-4 py-3"
                                  style={{
                                    background: "rgba(248,250,252,0.96)",
                                    border: "1px solid rgba(148,163,184,0.16)",
                                  }}
                                >
                                  <p
                                    className="mb-1"
                                    style={{
                                      fontFamily: "Space Mono, monospace",
                                      fontSize: "0.62rem",
                                      color: item.accent,
                                      letterSpacing: "0.08em",
                                    }}
                                  >
                                    UBICACIÓN
                                  </p>
                                  <p
                                    style={{
                                      fontFamily: "Inter, sans-serif",
                                      fontSize: "0.62rem",
                                      lineHeight: 1.6,
                                      color: "#1e3a8a",
                                    }}
                                  >
                                    <MapPin size={13} style={{ color: item.accent, display: "inline", marginRight: 6 }} />
                                    {item.location}
                                  </p>
                                </div>
                              )}
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>
          ))}

          <div
            className="overflow-hidden rounded-[2rem]"
            style={{
              background: "linear-gradient(180deg, rgba(255,255,255,0.98), rgba(243,248,255,0.95))",
              border: "1px solid rgba(56,189,248,0.24)",
              boxShadow: "0 24px 80px rgba(148, 163, 184, 0.16)",
              backdropFilter: "blur(18px)",
            }}
          >
            <div className="px-6 py-6 md:px-8" style={{ borderBottom: "1px solid rgba(148,163,184,0.16)" }}>
              <div
                className="mb-4 inline-flex items-center gap-2 rounded-full px-4 py-1.5"
                style={{ background: "rgba(56,189,248,0.12)", border: "1px solid rgba(56,189,248,0.24)" }}
              >
                <Link2 size={13} style={{ color: "#38bdf8" }} />
                <span
                  style={{
                    fontFamily: "Space Mono, monospace",
                    fontSize: "0.68rem",
                    color: "#38bdf8",
                    letterSpacing: "0.12em",
                  }}
                >
                  PÁGINA OFICIAL DE POSTERS
                </span>
              </div>

              <h3
                className="mb-3"
                style={{
                  fontFamily: "Space Grotesk, sans-serif",
                  fontWeight: 700,
                  fontSize: "clamp(1.3rem, 2.2vw, 1.9rem)",
                  color: "#14213d",
                }}
              >
                Página oficial de posters
              </h3>

              <p
                className="max-w-3xl"
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "0.98rem",
                  lineHeight: 1.75,
                  color: "rgba(51, 65, 85, 0.9)",
                }}
              >
                Consulta la página oficial del taller para ver la convocatoria, detalles y materiales
                relacionados con la sesión de posters.
              </p>
            </div>

            <div className="grid gap-8 px-6 py-8 md:px-8">
              <div
                className="rounded-[1.75rem] p-6 md:p-7"
                style={{
                  background: "linear-gradient(180deg, rgba(255,255,255,0.98), rgba(245,249,255,0.95))",
                  border: "1px solid rgba(148, 210, 255, 0.18)",
                  boxShadow: "0 18px 48px rgba(148, 163, 184, 0.16)",
                }}
              >
                <p
                  className="mb-3"
                  style={{
                    fontFamily: "Space Mono, monospace",
                    fontSize: "0.66rem",
                    color: "#38bdf8",
                    letterSpacing: "0.1em",
                  }}
                >
                  ENLACE OFICIAL
                </p>
                <a
                  href={posterPageUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 break-all transition-opacity hover:opacity-80"
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontWeight: 600,
                    fontSize: "1rem",
                    color: "#0f172a",
                  }}
                >
                  {posterPageUrl}
                  <ExternalLink size={16} style={{ color: "#38bdf8", flexShrink: 0 }} />
                </a>
              </div>

              <div
                className="grid items-center gap-8 rounded-[1.75rem] p-6 lg:grid-cols-[minmax(0,1fr)_280px]"
                style={{
                  background: "linear-gradient(135deg, rgba(255,255,255,0.98), rgba(248,244,255,0.94))",
                  border: "1px solid rgba(232,121,249,0.18)",
                  boxShadow: "0 18px 46px rgba(148,163,184,0.14)",
                }}
              >
                <div>
                  <div
                    className="mb-4 inline-flex items-center gap-2 rounded-full px-4 py-1.5"
                    style={{
                      background: "rgba(232,121,249,0.1)",
                      border: "1px solid rgba(232,121,249,0.22)",
                    }}
                  >
                    <Presentation size={13} style={{ color: "#e879f9" }} />
                    <span
                      style={{
                        fontFamily: "Space Mono, monospace",
                        fontSize: "0.68rem",
                        color: "#e879f9",
                        letterSpacing: "0.12em",
                      }}
                    >
                      CARTEL DEL TALLER
                    </span>
                  </div>

                  <h4
                    className="mb-3"
                    style={{
                      fontFamily: "Space Grotesk, sans-serif",
                      fontWeight: 700,
                      fontSize: "1.15rem",
                      color: "#14213d",
                    }}
                  >
                    Cartel y convocatoria de pósters
                  </h4>

                  <p
                    className="max-w-2xl"
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: "0.95rem",
                      lineHeight: 1.75,
                      color: "rgba(51, 65, 85, 0.9)",
                    }}
                  >
                    El cartel del taller permanece disponible aquí como referencia visual y apoyo
                    para la convocatoria de la sesión de pósters.
                  </p>
                </div>

                <div
                  className="mx-auto w-full max-w-[280px] overflow-hidden rounded-[1.5rem] p-2"
                  style={{
                    background: "linear-gradient(180deg, rgba(255,255,255,0.98), rgba(245,249,255,0.95))",
                    border: "1px solid rgba(148,163,184,0.16)",
                    boxShadow: "0 18px 44px rgba(148, 163, 184, 0.16)",
                  }}
                >
                  <img
                    src={posterArtwork}
                    alt="Cartel del taller y convocatoria de pósters"
                    className="block h-auto w-full rounded-[1.1rem]"
                    style={{ objectFit: "contain" }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
