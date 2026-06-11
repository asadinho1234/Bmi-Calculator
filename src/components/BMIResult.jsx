import BMIGauge from "./BMIGauge";
import { BMI_CATEGORIES } from "../constants/bmi";

export default function BMIResult({ bmi, category, healthyRange, isMetric }) {
  if (!bmi) return (
    <div style={styles.placeholder}>
      <div style={styles.placeholderIcon}>⚖️</div>
      <p style={styles.placeholderText}>Enter your measurements to see your BMI</p>
    </div>
  );

  const weightUnit = isMetric ? "kg" : "lbs";

  return (
    <div style={styles.wrapper}>
      <BMIGauge bmi={bmi} category={category} />

      {/* Category badge */}
      {category && (
        <div style={{ ...styles.badge, background: category.color + "22", borderColor: category.color + "55" }}>
          <span style={styles.emoji}>{category.emoji}</span>
          <span style={{ ...styles.categoryLabel, color: category.color }}>{category.label}</span>
        </div>
      )}

      {/* Healthy range */}
      {healthyRange && (
        <p style={styles.rangeText}>
          Healthy weight for your height:&nbsp;
          <strong style={{ color: "#34d399" }}>{healthyRange.min} – {healthyRange.max} {weightUnit}</strong>
        </p>
      )}

      {/* Scale legend */}
      <div style={styles.legend}>
        {BMI_CATEGORIES.map((cat) => (
          <div key={cat.label} style={styles.legendItem}>
            <div style={{ ...styles.dot, background: cat.color }} />
            <span style={styles.legendLabel}>{cat.label}</span>
            <span style={styles.legendRange}>
              {cat.max === Infinity ? `≥ ${cat.min}` : `${cat.min}–${cat.max}`}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  wrapper: { display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" },
  placeholder: {
    display: "flex", flexDirection: "column", alignItems: "center",
    justifyContent: "center", gap: "12px", padding: "40px 0", color: "#475569",
  },
  placeholderIcon: { fontSize: "2.5rem", opacity: 0.4 },
  placeholderText: { margin: 0, fontSize: "0.9rem", fontStyle: "italic" },
  badge: {
    display: "flex", alignItems: "center", gap: "10px",
    padding: "10px 24px", borderRadius: "999px", border: "1px solid",
  },
  emoji: { fontSize: "1.2rem" },
  categoryLabel: { fontWeight: 700, fontSize: "1rem", letterSpacing: "0.03em" },
  rangeText: { margin: 0, fontSize: "0.85rem", color: "#94a3b8", textAlign: "center" },
  legend: {
    width: "100%", display: "flex", flexDirection: "column", gap: "6px",
    padding: "16px", background: "#1e293b", borderRadius: "14px",
  },
  legendItem: { display: "flex", alignItems: "center", gap: "10px" },
  dot: { width: "8px", height: "8px", borderRadius: "50%", flexShrink: 0 },
  legendLabel: { flex: 1, fontSize: "0.8rem", color: "#94a3b8" },
  legendRange: { fontSize: "0.75rem", color: "#475569", fontFamily: "'DM Mono', monospace" },
};