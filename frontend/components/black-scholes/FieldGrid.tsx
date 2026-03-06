import { FIELDS, FormValues } from "@/types/pricer";

interface Props {
  values: FormValues;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function FieldGrid({ values, onChange }: Props) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {FIELDS.map(({ label, name, step }) => (
        <div
          key={name}
          className="flex flex-col gap-1.5"
          style={{ gridColumn: name === "timeToExpiry" ? "span 2" : undefined }}
        >
          <label
            htmlFor={name}
            className="text-xs font-mono uppercase tracking-widest"
            style={{ color: "rgba(148,163,184,0.6)" }}
          >
            {label}
          </label>
          <input
            id={name}
            name={name}
            type="number"
            step={step}
            required
            value={values[name]}
            onChange={onChange}
            className="w-full text-sm font-mono outline-none transition-all"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(139,92,246,0.2)",
              borderRadius: 10,
              padding: "0.6rem 0.9rem",
              color: "#e2e8f0",
              caretColor: "#a78bfa",
            }}
            onFocus={(e) => {
              e.target.style.border = "1px solid rgba(139,92,246,0.6)";
              e.target.style.boxShadow = "0 0 0 3px rgba(139,92,246,0.1)";
            }}
            onBlur={(e) => {
              e.target.style.border = "1px solid rgba(139,92,246,0.2)";
              e.target.style.boxShadow = "none";
            }}
          />
        </div>
      ))}
    </div>
  );
}
