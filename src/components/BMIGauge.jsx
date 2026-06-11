import { BMI_CATEGORIES } from "../constants/bmi";

const MIN_BMI = 10;
const MAX_BMI = 45;
const TOTAL_ARC = 220; // degrees
const START_ANGLE = -110 + 90; // offset so arc is centered at bottom

function bmiToAngle(bmi) {
  const clamped = Math.min(Math.max(bmi, MIN_BMI), MAX_BMI);
  const ratio = (clamped - MIN_BMI) / (MAX_BMI - MIN_BMI);
  return START_ANGLE + ratio * TOTAL_ARC;
}

function polarToCartesian(cx, cy, r, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function arcPath(cx, cy, r, startDeg, endDeg) {
  const start = polarToCartesian(cx, cy, r, startDeg);
  const end = polarToCartesian(cx, cy, r, endDeg);
  const largeArc = endDeg - startDeg > 180 ? 1 : 0;
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 1 ${end.x} ${end.y}`;
}

export default function BMIGauge({ bmi, category }) {
  const cx = 110, cy = 110, r = 80;
  const totalStart = START_ANGLE;
  const totalEnd = START_ANGLE + TOTAL_ARC;

  // Segment breakpoints mapped to angle
  const segments = BMI_CATEGORIES.map((cat, i) => {
    const segStart = cat.min <= MIN_BMI ? totalStart : bmiToAngle(cat.min);
    const nextCat = BMI_CATEGORIES[i + 1];
    const segEnd = !nextCat ? totalEnd : bmiToAngle(Math.min(nextCat.min, MAX_BMI));
    return { ...cat, segStart, segEnd };
  });

  const needleAngle = bmi ? bmiToAngle(bmi) : null;
  const needleTip = needleAngle !== null
    ? polarToCartesian(cx, cy, r - 8, needleAngle)
    : null;

  return (
    <div style={{ display: "flex", justifyContent: "center", marginBottom: "8px" }}>
      <svg width="220" height="145" viewBox="0 0 220 145">
        {/* Track background */}
        <path
          d={arcPath(cx, cy, r, totalStart, totalEnd)}
          fill="none" stroke="#1e293b" strokeWidth="18" strokeLinecap="round"
        />

        {/* Colored segments */}
        {segments.map((seg) => (
          <path
            key={seg.label}
            d={arcPath(cx, cy, r, seg.segStart, seg.segEnd)}
            fill="none"
            stroke={seg.color}
            strokeWidth="18"
            strokeLinecap="butt"
            opacity="0.7"
          />
        ))}

        {/* Needle */}
        {needleTip && (
          <>
            <line
              x1={cx} y1={cy}
              x2={needleTip.x} y2={needleTip.y}
              stroke="#f8fafc" strokeWidth="2.5" strokeLinecap="round"
            />
            <circle cx={cx} cy={cy} r="5" fill="#f8fafc" />
            <circle cx={needleTip.x} cy={needleTip.y} r="3.5" fill={category?.color || "#f8fafc"} />
          </>
        )}

        {/* Center BMI value */}
        {bmi && (
          <>
            <text x={cx} y={cy + 22} textAnchor="middle" fontSize="28" fontWeight="700"
              fill="#f8fafc" fontFamily="'DM Mono', monospace">
              {bmi.toFixed(1)}
            </text>
            <text x={cx} y={cy + 36} textAnchor="middle" fontSize="10" fill="#64748b"
              fontFamily="sans-serif" fontWeight="600" letterSpacing="2">
              BMI
            </text>
          </>
        )}
      </svg>
    </div>
  );
}