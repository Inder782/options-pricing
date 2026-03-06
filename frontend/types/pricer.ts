export const DEFAULT_VALUES = {
  underlyingPrice: "24603",
  strikePrice: "25500",
  timeToExpiry: "0.2247",
  riskFreeRate: "0.04",
  volatility: "0.155",
  optionType: "PE",
};

export type FormValues = typeof DEFAULT_VALUES;

export interface FieldConfig {
  label: string;
  name: keyof Omit<FormValues, "optionType">;
  step?: string;
}

export const FIELDS: FieldConfig[] = [
  { label: "Underlying Price", name: "underlyingPrice", step: "0.01" },
  { label: "Strike Price", name: "strikePrice", step: "0.01" },
  { label: "Time to Expiry (yrs)", name: "timeToExpiry", step: "0.0001" },
  { label: "Risk-Free Rate", name: "riskFreeRate", step: "0.001" },
  { label: "Volatility (σ)", name: "volatility", step: "0.001" },
];
