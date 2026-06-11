import InputField from "./InputField";

export default function ImperialForm({
  weightLbs, setWeightLbs,
  heightFt, setHeightFt,
  heightIn, setHeightIn,
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <InputField
        label="Weight"
        value={weightLbs}
        onChange={setWeightLbs}
        unit="lbs"
        placeholder="155"
        min={1}
        max={1100}
      />
      <div style={{ display: "flex", gap: "12px" }}>
        <InputField
          label="Height (ft)"
          value={heightFt}
          onChange={setHeightFt}
          unit="ft"
          placeholder="5"
          min={0}
          max={9}
        />
        <InputField
          label="Height (in)"
          value={heightIn}
          onChange={setHeightIn}
          unit="in"
          placeholder="8"
          min={0}
          max={11}
        />
      </div>
    </div>
  );
}