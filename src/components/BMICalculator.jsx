import { useBMI } from "../hooks/useBMI";
import UnitToggle from "./UnitToggle";
import MetricForm from "./MetricForm";
import ImperialForm from "./ImperialForm";
import BMIResult from "./BMIResult";

export default function BMICalculator() {
  const {
    unitSystem, isMetric, switchUnit,
    weightKg, setWeightKg, heightCm, setHeightCm,
    weightLbs, setWeightLbs, heightFt, setHeightFt, heightIn, setHeightIn,
    bmi, category, healthyRange, reset,
  } = useBMI();

  return (
    <div style={styles.card}>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.iconWrapper}>⚖️</div>
        <h1 style={styles.title}>BMI Calculator</h1>
        <p style={styles.subtitle}>Body Mass Index · Know Your Numbers</p>
      </div>

      {/* Unit toggle */}
      <UnitToggle unitSystem={unitSystem} onSwitch={switchUnit} />

      {/* Input forms */}
      <div style={styles.section}>
        {isMetric ? (
          <MetricForm
            weightKg={weightKg} setWeightKg={setWeightKg}
            heightCm={heightCm} setHeightCm={setHeightCm}
          />
        ) : (
          <ImperialForm
            weightLbs={weightLbs} setWeightLbs={setWeightLbs}
            heightFt={heightFt} setHeightFt={setHeightFt}
            heightIn={heightIn} setHeightIn={setHeightIn}
          />
        )}
      </div>

      {/* Divider */}
      <div style={styles.divider} />

      {/* Result */}
      <BMIResult bmi={bmi} category={category} healthyRange={healthyRange} isMetric={isMetric} />

      {/* Reset */}
      {bmi && (
        <button onClick={reset} style={styles.resetBtn}>
          Reset
        </button>
      )}

      <p style={styles.disclaimer}>
        BMI is a screening tool, not a diagnostic measure. Consult a healthcare provider for a full evaluation.
      </p>
    </div>
  );
}

const styles = {
  card: {
    background: "linear-gradient(160deg, #0f172a 0%, #0f1f35 100%)",
    borderRadius: "28px",
    padding: "36px 32px",
    maxWidth: "420px",
    width: "100%",
    boxSizing: "border-box",
    overflow: "hidden",      // ← clamps any child that tries to escape
    border: "1px solid #1e293b",
    boxShadow: "0 25px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.03)",
    fontFamily: "'DM Sans', sans-serif",
  },
  header: { textAlign: "center", marginBottom: "28px" },
  iconWrapper: { fontSize: "2.5rem", marginBottom: "8px" },
  title: {
    margin: "0 0 6px",
    fontSize: "1.8rem",
    fontWeight: 800,
    color: "#f1f5f9",
    letterSpacing: "-0.02em",
  },
  subtitle: {
    margin: 0,
    fontSize: "0.75rem",
    color: "#475569",
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    fontWeight: 600,
  },
  section: { marginBottom: "24px" },
  divider: {
    height: "1px",
    background: "linear-gradient(90deg, transparent, #334155, transparent)",
    marginBottom: "24px",
  },
  resetBtn: {
    display: "block",
    margin: "20px auto 0",
    padding: "10px 32px",
    background: "transparent",
    border: "1px solid #334155",
    borderRadius: "999px",
    color: "#64748b",
    fontSize: "0.85rem",
    fontWeight: 600,
    cursor: "pointer",
    fontFamily: "inherit",
    letterSpacing: "0.05em",
    transition: "all 0.2s",
  },
  disclaimer: {
    marginTop: "20px",
    fontSize: "0.7rem",
    color: "#334155",
    textAlign: "center",
    lineHeight: 1.5,
  },
};
