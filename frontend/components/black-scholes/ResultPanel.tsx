interface Props {
  value: number;
}

export default function ResultPanel({ value }: Props) {
  return (
    <div
      className="mt-6 rounded-xl p-5"
      style={{
        background: "rgba(6,182,212,0.05)",
        border: "1px solid rgba(6,182,212,0.2)",
        boxShadow: "0 0 30px rgba(6,182,212,0.07)",
      }}
    >
      <div className="flex items-center gap-2 mb-4">
        <div
          style={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            background: "#06b6d4",
            boxShadow: "0 0 8px #06b6d4",
          }}
        />
        <span
          className="text-xs font-mono uppercase tracking-widest"
          style={{ color: "#67e8f9" }}
        >
          Output
        </span>
      </div>
      <div className="flex justify-between items-center">
        <span
          className="font-mono text-xs uppercase tracking-wide"
          style={{ color: "rgba(148,163,184,0.6)" }}
        >
          Option Price
        </span>
        <span
          className="font-mono font-bold text-2xl"
          style={{ color: "#67e8f9" }}
        >
          {value.toFixed(4)}
        </span>
      </div>
    </div>
  );
}
