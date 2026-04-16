import { NeuralCanvas } from "./NeuralCanvas";

interface SectionGapParticlesProps {
  className?: string;
  nodeCount?: number;
  opacity?: number;
}

export function SectionGapParticles({
  className = "",
  nodeCount = 18,
  opacity = 0.16,
}: SectionGapParticlesProps) {
  return (
    <div
      className={`absolute pointer-events-none overflow-hidden ${className}`}
      style={{ opacity }}
      aria-hidden="true"
    >
      <NeuralCanvas nodeCount={nodeCount} dark={false} />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.12) 35%, rgba(248,251,255,0.14) 65%, rgba(255,255,255,0.48) 100%)",
        }}
      />
    </div>
  );
}
