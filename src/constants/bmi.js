export const BMI_CATEGORIES = [
  { label: "Underweight",     min: 0,    max: 18.5, color: "#60a5fa", emoji: "🌱" },
  { label: "Normal weight",   min: 18.5, max: 25,   color: "#34d399", emoji: "✅" },
  { label: "Overweight",      min: 25,   max: 30,   color: "#fbbf24", emoji: "⚠️" },
  { label: "Obese Class I",   min: 30,   max: 35,   color: "#f97316", emoji: "🔶" },
  { label: "Obese Class II",  min: 35,   max: 40,   color: "#ef4444", emoji: "🔴" },
  { label: "Obese Class III", min: 40,   max: Infinity, color: "#991b1b", emoji: "🚨" },
];

export const UNIT_SYSTEMS = {
  METRIC:   "metric",
  IMPERIAL: "imperial",
};