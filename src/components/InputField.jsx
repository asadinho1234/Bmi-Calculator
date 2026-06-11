export default function InputField({ label, value, onChange, unit, placeholder, min = 0, max }) {
  return (
    <div style={styles.wrapper}>
      <label style={styles.label}>{label}</label>
      <div style={styles.inputRow}>
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder || "0"}
          min={min}
          max={max}
          style={styles.input}
        />
        {unit && <span style={styles.unit}>{unit}</span>}
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    flex: 1,
    minWidth: 0,       // ← prevents flex children from overflowing
  },
  label: {
    fontSize: "0.75rem",
    fontWeight: 700,
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    color: "#64748b",
  },
  inputRow: {
    display: "flex",
    alignItems: "center",
    background: "#1e293b",
    borderRadius: "12px",
    border: "1px solid #334155",
    overflow: "hidden",
    transition: "border-color 0.2s",
    width: "100%",
  },
  input: {
    flex: 1,
    minWidth: 0,       // ← critical: lets input shrink inside flex
    background: "transparent",
    border: "none",
    outline: "none",
    padding: "14px 12px",
    fontSize: "1rem",
    fontWeight: 500,
    color: "#e2e8f0",
    fontFamily: "'DM Mono', monospace",
    MozAppearance: "textfield",
    width: "100%",
  },
  unit: {
    padding: "0 10px",
    color: "#475569",
    fontSize: "0.8rem",
    fontWeight: 600,
    borderLeft: "1px solid #334155",
    whiteSpace: "nowrap",
    flexShrink: 0,     // ← unit label never shrinks or wraps
    textAlign: "center",
  },
};
