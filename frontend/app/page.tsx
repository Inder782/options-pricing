"use client";

import { useState } from "react";
import GlowBackground from "@/components/black-scholes/GlowBackground";
import PricerHeader from "@/components/black-scholes/PriceHeader";
import PricerForm from "@/components/black-scholes/PricerForm";
import ResultPanel from "@/components/black-scholes/ResultPanel";
import ErrorPanel from "@/components/black-scholes/ErrorPanel";
import { DEFAULT_VALUES, FormValues } from "@/types/pricer";

export default function Home() {
  const [form, setForm] = useState<FormValues>({ ...DEFAULT_VALUES });
  const [result, setResult] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResult(null);
    setLoading(true);

    const payload = {
      underlyingPrice: parseFloat(form.underlyingPrice),
      strikePrice: parseFloat(form.strikePrice),
      timeToExpiry: parseFloat(form.timeToExpiry),
      riskFreeRate: parseFloat(form.riskFreeRate),
      volatility: parseFloat(form.volatility),
      optionType: form.optionType,
    };

    try {
      const res = await fetch("http://localhost:8080/black-scholes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok)
        throw new Error(`Server error ${res.status}: ${await res.text()}`);
      setResult(await res.json());
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6"
      style={{
        background: "#060610",
        backgroundImage: `
          linear-gradient(rgba(139,92,246,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(139,92,246,0.04) 1px, transparent 1px)
        `,
        backgroundSize: "40px 40px",
      }}
    >
      <GlowBackground />

      <div
        className="w-full max-w-lg relative"
        style={{
          background: "rgba(255,255,255,0.03)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(139,92,246,0.25)",
          borderRadius: 20,
          padding: "2.5rem",
          boxShadow:
            "0 0 0 1px rgba(139,92,246,0.1), 0 32px 64px rgba(0,0,0,0.6)",
        }}
      >
        <PricerHeader />
        <PricerForm
          values={form}
          loading={loading}
          onChange={handleChange}
          onSubmit={handleSubmit}
        />
        {result !== null && <ResultPanel value={result} />}
        {error && <ErrorPanel message={error} />}
      </div>
    </div>
  );
}
