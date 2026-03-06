interface Props {
  message: string;
}

export default function ErrorPanel({ message }: Props) {
  return (
    <div
      className="mt-4 rounded-xl px-4 py-3 text-sm font-mono"
      style={{
        background: "rgba(244,63,94,0.07)",
        border: "1px solid rgba(244,63,94,0.25)",
        color: "#fb7185",
      }}
    >
      ⚠ {message}
    </div>
  );
}
