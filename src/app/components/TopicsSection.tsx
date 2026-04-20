import { CalendarDays, Clock3, Coffee, ExternalLink, Link2, MapPin, Mic2, Presentation, Users } from "lucide-react";
import posterArtwork from "../../../Ponentes/Cartel Taller ML&AI.jpeg";
import { linkifySpeakerContent, renderSpeakerLink } from "./speakerLinks";

const posterPageUrl = "https://sites.google.com/site/alfonsorojas/talleria";
const entryNotice =
  "Importante: el registro para ingresar pudiera tardar varios minutos. Se recomienda hacerlo a las 8:30 am. De la entrada principal de Cinvestav al auditorio del Departamento de Computación, son 5 minutos caminando.";
const cinvestavAddress =
  "Av. Instituto Politécnico Nacional No. 2508, Col. San Pedro Zacatenco, C.P. 07360, Ciudad de México";
const cinvestavMapsUrl = "https://maps.app.goo.gl/hHdnAtL52t6ptKWSA?g_st=aw";
const cicAddress =
  "Av. Luis Enrique Erro S/N, Unidad Profesional Adolfo López Mateos, Zacatenco, Alcaldía Gustavo A. Madero, C.P. 07738, Ciudad de México";
const cicMapsUrl =
  "https://www.google.com/maps/search/?api=1&query=Av.%20Luis%20Enrique%20Erro%20S%2FN%2C%20Unidad%20Profesional%20Adolfo%20L%C3%B3pez%20Mateos%2C%20Zacatenco%2C%20Alcald%C3%ADa%20Gustavo%20A.%20Madero%2C%20C.P.%2007738%2C%20Ciudad%20de%20M%C3%A9xico";

type AgendaItem = {
  time: string;
  title?: string;
  speaker?: string;
  institution?: string;
  description?: string;
  articleUrl?: string;
  articleLabel?: string;
  location?: string;
  coordinator?: string;
  type: "session" | "talk" | "poster" | "coffee" | "meal" | "roundtable" | "closing";
  accent: string;
};

type ProgramDay = {
  dayLabel: string;
  heading: string;
  locationName: string;
  coordinator: string;
  accent: string;
  items: AgendaItem[];
};

const talkSummaryTargets: Record<string, string> = {
  "Reconocimiento de retinopatía leucémica usando el conocimiento de retinopatía diabética.":
    "#ponencia-leopoldo-altamirano",
  "Predicción de respuesta a la inmunoterapia en cáncer de mama con scRNA-seq y aprendizaje automático.":
    "#ponencia-irving-martinez",
  "Computación al rescate: predicción de complejos proteicos en infección viral, el caso FUT8–LC–VP1 en calicivirus felino.":
    "#ponencia-ana-lorena",
  "Sesión de posters": "#posters",
  "Sesión de Posters": "#posters",
  "Posters - Café": "#posters",
};

const programDays: ProgramDay[] = [
  {
    dayLabel: "Día 1",
    heading: "20 de abril · Auditorio Jorge Suárez Díaz, Depto. de Computación - CINVESTAV",
    locationName: "Auditorio Jorge Suárez Díaz, Departamento de Computación - CINVESTAV",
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
          "Presentación del Taller de IA y Aprendizaje Automático para la Medicina de Precisión y de Sistemas.",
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
        institution: "Departamento de Farmacología, Cinvestav.",
        articleUrl: "/ResumenJoseVazquez.pdf",
        articleLabel: "Ver resumen de la conferencia",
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
        title: "Reconocimiento de retinopatía leucémica usando el conocimiento de retinopatía diabética.",
        speaker: "Dr. Leopoldo Altamirano Robles",
        description:
          "En la conferencia se presentará una visión general del estado actual de la inteligencia artificial en el diagnóstico de retinopatía leucemia (RL). Se expondrá la situación predominante en esta área y como usando el conocimiento que se tiene sobre retinopatía diabética se han solucionado problemas relacionados con RL usando entre otras herramientas transferencia de aprendizaje. La charla concluirá con una perspectiva sobre las proyecciones futuras de este tipo de aprendizaje.",
        articleUrl: "https://link.springer.com/chapter/10.1007/978-3-031-62836-8_23",
        articleLabel: "Recognition of Leukemic Retinopathy Using Knowledge of Diabetic Retinopathy",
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
        title:
          "Respuesta inmune de la Tierra y mitigación del calentamiento global: Medicina, biología, y aprendizaje automático en acción",
        articleUrl: "/RespInmuneTierraMesaRedonda.pdf",
        articleLabel: "Ver documento de la Mesa Redonda",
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
    locationName: "Auditorio Adolfo Guzmán Arenas, CIC-IPN",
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
        speaker: "Dra. Ana Lorena Gutiérrez Escolano",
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
          <span key={name}>{renderSpeakerLink(name, { color: "#0f172a", textDecoration: "underline", textUnderlineOffset: "0.12em" })}</span>
        ))}
      </span>
    );
  }

  return (
    <span>
      {renderSpeakerLink(item.speaker, {
        color: "#0f172a",
        textDecoration: "underline",
        textUnderlineOffset: "0.12em",
      })}
    </span>
  );
}

function ProgramTitle({ item }: { item: AgendaItem }) {
  if (!item.title) {
    return null;
  }

  const target = talkSummaryTargets[item.title];

  if (!target) {
    return <>{item.title}</>;
  }

  return (
    <a
      href={target}
      className="underline decoration-slate-300 underline-offset-4 transition-colors duration-300 hover:text-sky-700"
      style={{ color: "inherit" }}
    >
      {item.title}
    </a>
  );
}

function getLocationMeta(location: string) {
  if (location.includes("CIC-IPN")) {
    return {
      address: cicAddress,
      mapsUrl: cicMapsUrl,
      buttonLabel: "Ver ubicación en Google Maps",
    };
  }

  return {
    address: cinvestavAddress,
    mapsUrl: cinvestavMapsUrl,
    buttonLabel: "Ver ubicación del Departamento de Computación",
  };
}

function LocationDetails({
  location,
  accent,
  notice,
}: {
  location: string;
  accent: string;
  notice?: string;
}) {
  const { address, mapsUrl, buttonLabel } = getLocationMeta(location);

  return (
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
          color: accent,
          letterSpacing: "0.08em",
        }}
      >
        UBICACIÓN
      </p>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-2xl">
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "0.93rem",
              lineHeight: 1.6,
              color: "#0f172a",
              fontWeight: 700,
            }}
          >
            <MapPin size={13} style={{ color: accent, display: "inline", marginRight: 6 }} />
            {location}
          </p>
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "0.88rem",
              lineHeight: 1.65,
              color: "rgba(51, 65, 85, 0.92)",
              marginTop: "0.35rem",
            }}
          >
            {address}
          </p>
        </div>

        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[42px] shrink-0 items-center justify-center rounded-full px-4 py-2 transition-all duration-300 hover:scale-[1.02]"
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "0.88rem",
            fontWeight: 700,
            color: "#0f172a",
            background: `${accent}14`,
            border: `1px solid ${accent}30`,
          }}
        >
          {buttonLabel}
        </a>
      </div>

      {notice && (
        <div
          className="mt-4 rounded-2xl px-4 py-3"
          style={{
            background: "#fef3c7",
            border: "1px solid rgba(234, 179, 8, 0.35)",
          }}
        >
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "0.9rem",
              lineHeight: 1.7,
              color: "#111827",
            }}
          >
            <strong>Importante:</strong> el registro para ingresar pudiera tardar varios minutos. Se recomienda
            hacerlo a las 8:30 am. De la entrada principal de Cinvestav al auditorio del Departamento de
            Computación, son 5 minutos caminando.
          </p>
        </div>
      )}
    </div>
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
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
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
                        fontWeight: 800,
                        fontSize: "clamp(1.55rem, 2.4vw, 2.1rem)",
                        color: "#14213d",
                        lineHeight: 1.18,
                      }}
                    >
                      <span
                        style={{
                          display: "inline-block",
                          padding: "0.18rem 0.7rem",
                          borderRadius: "999px",
                          background: `linear-gradient(135deg, ${day.accent}18, rgba(56,189,248,0.12))`,
                          border: `1px solid ${day.accent}30`,
                          color: dayIndex === 0 ? "#be185d" : "#1d4ed8",
                          boxShadow: `0 12px 24px ${day.accent}14`,
                        }}
                      >
                        {day.heading.split(" · ")[0]}
                      </span>
                    </h3>
                  </div>

                  <div className="flex w-full max-w-xl flex-col gap-3">
                    <LocationDetails
                      location={day.locationName}
                      accent={day.accent}
                      notice={day.dayLabel === "Día 1" ? entryNotice : undefined}
                    />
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
                            Coordinador:{" "}
                            {renderSpeakerLink("Dr. José Matías Alvarado Mentado", {
                              color: "#0f172a",
                              textDecoration: "underline",
                              textUnderlineOffset: "0.12em",
                            })}
                            , CINVESTAV
                          </>
                        ) : (
                          linkifySpeakerContent(day.coordinator, {
                            color: "#0f172a",
                            textDecoration: "underline",
                            textUnderlineOffset: "0.12em",
                          })
                        )}
                      </p>
                    </div>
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
                                  <ProgramTitle item={item} />
                                </h4>
                              )}

                              {item.speaker &&
                                (item.title === "Inauguración" ||
                                item.title ===
                                  "Presentación del Taller de IA y Aprendizaje Automático para la Medicina de Precisión y de Sistemas." ? (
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

                              {item.institution && (
                                <p
                                  style={{
                                    fontFamily: "Inter, sans-serif",
                                    fontSize: "0.88rem",
                                    color: "#475569",
                                    lineHeight: 1.7,
                                  }}
                                >
                                  {item.institution}
                                </p>
                              )}

                              {item.type === "roundtable" && item.coordinator && (
                                <p
                                  style={{
                                    fontFamily: "Inter, sans-serif",
                                    fontSize: "0.92rem",
                                    color: "rgba(51, 65, 85, 0.92)",
                                    lineHeight: 1.7,
                                  }}
                                >
                                  Coordina:{" "}
                                  {renderSpeakerLink("Matías Alvarado", {
                                    color: "#0f172a",
                                    textDecoration: "underline",
                                    textUnderlineOffset: "0.12em",
                                  })}
                                </p>
                              )}

                              {item.description && (
                                <div
                                  className="rounded-[1.25rem] px-4 py-4"
                                  style={{
                                    background: "rgba(248,250,252,0.92)",
                                    border: "1px solid rgba(148,163,184,0.16)",
                                  }}
                                >
                                  <p
                                    style={{
                                      fontFamily: "Inter, sans-serif",
                                      fontSize: "0.92rem",
                                      color: "#475569",
                                      lineHeight: 1.75,
                                    }}
                                  >
                                    {linkifySpeakerContent(item.description, {
                                      color: "#0f172a",
                                      textDecoration: "underline",
                                      textUnderlineOffset: "0.12em",
                                    })}
                                  </p>
                                </div>
                              )}

                              {item.articleUrl && item.articleLabel && (
                                <a
                                  href={item.articleUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex max-w-full items-center rounded-full px-4 py-2.5 transition-all duration-300 hover:-translate-y-0.5"
                                  style={{
                                    fontFamily: "Inter, sans-serif",
                                    fontSize: "0.88rem",
                                    fontWeight: 600,
                                    color: "#0f172a",
                                    background: "rgba(255,255,255,0.96)",
                                    border: `1px solid ${item.accent}30`,
                                    boxShadow: "0 10px 24px rgba(148,163,184,0.12)",
                                    lineHeight: 1.5,
                                  }}
                                >
                                  {item.articleLabel}
                                </a>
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
            id="posters"
            className="overflow-hidden rounded-[2rem]"
            style={{
              background: "linear-gradient(180deg, rgba(255,255,255,0.98), rgba(243,248,255,0.95))",
              border: "1px solid rgba(56,189,248,0.24)",
              boxShadow: "0 24px 80px rgba(148, 163, 184, 0.16)",
              backdropFilter: "blur(18px)",
              scrollMarginTop: "7rem",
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
                  rel="noopener noreferrer"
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
