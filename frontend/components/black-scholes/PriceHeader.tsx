export default function PricerHeader() {
  return (
    <div className="mb-8">
      <div
        className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono mb-4"
        style={{
          background: "rgba(139,92,246,0.1)",
          border: "1px solid rgba(139,92,246,0.3)",
          color: "#a78bfa",
        }}
      >
        <span
          style={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            background: "#a78bfa",
            display: "inline-block",
            boxShadow: "0 0 6px #a78bfa",
          }}
        />
        OPTIONS PRICER
      </div>
      <h1
        className="text-3xl font-bold mb-1"
        style={{
          background:
            "linear-gradient(135deg, #e2e8f0 0%, #a78bfa 50%, #67e8f9 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        Black-Scholes Model
      </h1>
      <p className="text-sm" style={{ color: "rgba(148,163,184,0.7)" }}>
        Real-time options pricing via closed-form solution
      </p>
    </div>
  );
}
