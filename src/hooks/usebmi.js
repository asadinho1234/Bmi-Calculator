import { useState, useMemo } from "react";
import { UNIT_SYSTEMS } from "../constants/bmi";
import {
  calculateBMIMetric,
  calculateBMIImperial,
  getBMICategory,
  getHealthyWeightRange,
  imperialToMetric,
} from "../utils/bmiCalculations";

export function useBMI() {
  const [unitSystem, setUnitSystem] = useState(UNIT_SYSTEMS.METRIC);

  // Metric inputs
  const [weightKg, setWeightKg] = useState("");
  const [heightCm, setHeightCm] = useState("");

  // Imperial inputs
  const [weightLbs, setWeightLbs] = useState("");
  const [heightFt, setHeightFt] = useState("");
  const [heightIn, setHeightIn] = useState("");

  const isMetric = unitSystem === UNIT_SYSTEMS.METRIC;

  const bmi = useMemo(() => {
    if (isMetric) {
      return calculateBMIMetric(Number(weightKg), Number(heightCm));
    } else {
      return calculateBMIImperial(
        Number(weightLbs),
        Number(heightFt) * 12 + Number(heightIn)
      );
    }
  }, [isMetric, weightKg, heightCm, weightLbs, heightFt, heightIn]);

  const category = useMemo(() => getBMICategory(bmi), [bmi]);

  const healthyRange = useMemo(() => {
    if (isMetric && heightCm) {
      return getHealthyWeightRange(Number(heightCm));
    } else if (!isMetric && (heightFt || heightIn)) {
      const { heightCm: cm } = imperialToMetric(0, Number(heightFt), Number(heightIn));
      const range = getHealthyWeightRange(cm);
      return {
        min: (range.min * 2.20462).toFixed(1),
        max: (range.max * 2.20462).toFixed(1),
      };
    }
    return null;
  }, [isMetric, heightCm, heightFt, heightIn]);

  const reset = () => {
    setWeightKg("");
    setHeightCm("");
    setWeightLbs("");
    setHeightFt("");
    setHeightIn("");
  };

  const switchUnit = (system) => {
    setUnitSystem(system);
    reset();
  };

  return {
    unitSystem,
    isMetric,
    switchUnit,
    weightKg, setWeightKg,
    heightCm, setHeightCm,
    weightLbs, setWeightLbs,
    heightFt, setHeightFt,
    heightIn, setHeightIn,
    bmi,
    category,
    healthyRange,
    reset,
  };
}