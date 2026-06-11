import { BMI_CATEGORIES } from "../constants/bmi";

/**
 * Calculate BMI using metric units
 * @param {number} weightKg
 * @param {number} heightCm
 * @returns {number|null}
 */
export function calculateBMIMetric(weightKg, heightCm) {
  if (!weightKg || !heightCm || heightCm <= 0) return null;
  const heightM = heightCm / 100;
  return weightKg / (heightM * heightM);
}

/**
 * Calculate BMI using imperial units
 * @param {number} weightLbs
 * @param {number} heightInches
 * @returns {number|null}
 */
export function calculateBMIImperial(weightLbs, heightInches) {
  if (!weightLbs || !heightInches || heightInches <= 0) return null;
  return (703 * weightLbs) / (heightInches * heightInches);
}

/**
 * Get BMI category object for a given BMI value
 * @param {number} bmi
 * @returns {object|null}
 */
export function getBMICategory(bmi) {
  if (bmi == null || isNaN(bmi)) return null;
  return BMI_CATEGORIES.find((cat) => bmi >= cat.min && bmi < cat.max) || null;
}

/**
 * Calculate healthy weight range for a given height
 * @param {number} heightCm
 * @returns {{ min: number, max: number }}
 */
export function getHealthyWeightRange(heightCm) {
  const heightM = heightCm / 100;
  return {
    min: (18.5 * heightM * heightM).toFixed(1),
    max: (24.9 * heightM * heightM).toFixed(1),
  };
}

/**
 * Convert lbs + ft/in to kg and cm for unified logic
 */
export function imperialToMetric(weightLbs, feet, inches) {
  const totalInches = feet * 12 + inches;
  const weightKg = weightLbs * 0.453592;
  const heightCm = totalInches * 2.54;
  return { weightKg, heightCm };
}