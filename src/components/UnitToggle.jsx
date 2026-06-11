import { UNIT_SYSTEMS } from "../constants/bmi";

export default function UnitToggle({ unitSystem, onSwitch }) {
  const isMetric = unitSystem === UNIT_SYSTEMS.METRIC;

  return (
    <div style={styles.wrapper}>
      <button
        style={{ ...styles.btn, ...(isMetric ? styles.active : styles.inactive) }}
        onClick={() => onSwitch(UNIT_SYSTEMS.METRIC)}
      >
        Metric
      </button>
      <button
        style={{ ...styles.btn, ...(!isMetric ? styles.active : styles.inactive) }}
        onClick={() => onSwitch(UNIT_SYSTEMS.IMPERIAL)}
      >
        Imperial
      </button>
    </div>
  );
}

const styles = {
  wrapper: {
    display: "flex",
    background: "#1e293b",
    borderRadius: "999px",
    padding: "4px",
    gap: "4px",
    width: "fit-content",
    margin: "0 auto 32px",
  },
  btn: {
    padding: "8px 28px",
    borderRadius: "999px",
    border: "none",
    cursor: "pointer",
    fontFamily: "inherit",
    fontSize: "0.875rem",
    fontWeight: 600,
    letterSpacing: "0.05em",
    transition: "all 0.2s ease",
  },
  active: {
    background: "linear-gradient(135deg, #6ee7b7, #3b82f6)",
    color: "#0f172a",
    boxShadow: "0 2px 12px rgba(110,231,183,0.3)",
  },
  inactive: {
    background: "transparent",
    color: "#64748b",
  },
};