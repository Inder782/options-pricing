import FieldGrid from "./FieldGrid";
import OptionTypeToggle from "./OptionTypeToggle";
import { FormValues } from "@/types/pricer";

interface Props {
  values: FormValues;
  loading: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export default function PricerForm({
  values,
  loading,
  onChange,
  onSubmit,
}: Props) {
  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <FieldGrid values={values} onChange={onChange} />
      <OptionTypeToggle value={values.optionType} onChange={onChange} />

      <button
        type="submit"
        disabled={loading}
        className="relative mt-1 py-3 rounded-xl text-sm font-semibold font-mono tracking-wide transition-all"
        style={{
          background: loading
            ? "rgba(139,92,246,0.3)"
            : "linear-gradient(135deg, #7c3aed, #6366f1)",
          color: "#fff",
          border: "1px solid rgba(139,92,246,0.5)",
          boxShadow: loading ? "none" : "0 0 24px rgba(139,92,246,0.35)",
          cursor: loading ? "not-allowed" : "pointer",
          opacity: loading ? 0.7 : 1,
        }}
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <svg
              className="animate-spin"
              width={14}
              height={14}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path d="M21 12a9 9 0 1 1-6.219-8.56" />
            </svg>
            Computing…
          </span>
        ) : (
          "Calculate Price →"
        )}
      </button>
    </form>
  );
}
