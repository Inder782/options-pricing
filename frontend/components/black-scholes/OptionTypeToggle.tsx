const OPTIONS = [
  {
    value: "CE",
    label: "CE — Call",
    activeColor: "#10b981",
    activeBg: "rgba(16,185,129,0.15)",
    activeBorder: "rgba(16,185,129,0.4)",
    glow: "rgba(16,185,129,0.2)",
  },
  {
    value: "PE",
    label: "PE — Put",
    activeColor: "#f43f5e",
    activeBg: "rgba(244,63,94,0.15)",
    activeBorder: "rgba(244,63,94,0.4)",
    glow: "rgba(244,63,94,0.2)",
  },
];

interface Props {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function OptionTypeToggle({ value, onChange }: Props) {
  return (
    <div className="flex flex-col gap-1.5">
      <span
        className="text-xs font-mono uppercase tracking-widest"
        style={{ color: "rgba(148,163,184,0.6)" }}
      >
        Option Type
      </span>
      <div
        className="flex"
        style={{
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(139,92,246,0.2)",
          borderRadius: 10,
          padding: 4,
          gap: 4,
        }}
      >
        {OPTIONS.map(
          ({
            value: opt,
            label,
            activeColor,
            activeBg,
            activeBorder,
            glow,
          }) => {
            const active = value === opt;
            return (
              <label
                key={opt}
                className="flex-1 flex items-center justify-center py-2 text-sm font-semibold font-mono cursor-pointer transition-all"
                style={{
                  borderRadius: 7,
                  color: active ? activeColor : "rgba(148,163,184,0.5)",
                  background: active ? activeBg : "transparent",
                  border: active
                    ? `1px solid ${activeBorder}`
                    : "1px solid transparent",
                  boxShadow: active ? `0 0 12px ${glow}` : "none",
                }}
              >
                <input
                  type="radio"
                  name="optionType"
                  value={opt}
                  checked={active}
                  onChange={onChange}
                  className="sr-only"
                />
                {label}
              </label>
            );
          },
        )}
      </div>
    </div>
  );
}
