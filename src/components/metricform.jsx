import InputField from "./InputField";

export default function MetricForm({ weightKg, setWeightKg, heightCm, setHeightCm }) {
  return (
    <div style={{ display: "flex", gap: "16px" }}>
      <InputField
        label="Weight"
        value={weightKg}
        onChange={setWeightKg}
        unit="kg"
        placeholder="70"
        min={1}
        max={500}
      />
      <InputField
        label="Height"
        value={heightCm}
        onChange={setHeightCm}
        unit="cm"
        placeholder="170"
        min={50}
        max={300}
      />
    </div>
  );
}