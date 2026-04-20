export function AboutSection() {
  return (
    <section
      id="about"
      className="biomed-bg-section section-sheen relative overflow-hidden py-8"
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
        <div className="max-w-3xl">
            <p
              className="mb-4"
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "1.02rem",
                lineHeight: 1.72,
                color: "rgba(51, 65, 85, 0.88)",
              }}
            >
              El 2º TIAAA-MPS 2026 reúne ponencias sobre análisis computacional, modelado
              estructural, aprendizaje automático aplicados a procesos biomédicos complejos
            </p>
            <p
              className="mb-0"
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "1.02rem",
                lineHeight: 1.72,
                color: "rgba(71, 85, 105, 0.82)",
              }}
            >
              El programa articula discusión científica sobre medicina y biología de sistemas y
              análisis de sus datos reales.
            </p>
        </div>
      </div>
    </section>
  );
}
