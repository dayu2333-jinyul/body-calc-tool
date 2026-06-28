/**
 * BMI (Body Mass Index) 计算 — WHO 标准公式
 *
 * BMI = 体重(kg) / 身高(m)^2
 *
 * @module bmi
 */

/**
 * 计算 BMI 值
 * @param {number} weightKg - 体重（公斤）
 * @param {number} heightCm - 身高（厘米）
 * @returns {number} BMI 值，保留一位小数
 */
function calculateBMI(weightKg, heightCm) {
  if (weightKg <= 0 || heightCm <= 0) {
    throw new Error('体重和身高必须大于零');
  }
  const heightM = heightCm / 100;
  return Math.round((weightKg / (heightM * heightM)) * 10) / 10;
}

/**
 * BMI 分类（WHO 标准）
 * @param {number} bmi - BMI 值
 * @returns {string} 分类标签
 */
function classifyBMI(bmi) {
  if (bmi < 18.5) return 'underweight';
  if (bmi < 25)   return 'normal';
  if (bmi < 30)   return 'overweight';
  if (bmi < 35)   return 'obese class 1';
  if (bmi < 40)   return 'obese class 2';
  return 'obese class 3';
}

/**
 * 计算健康体重范围（BMI 18.5–24.9）
 * @param {number} heightCm - 身高（厘米）
 * @returns {{ min: number, max: number }} 健康体重范围（公斤）
 */
function calculateHealthyWeightRange(heightCm) {
  const heightM = heightCm / 100;
  const min = Math.round(18.5 * heightM * heightM * 10) / 10;
  const max = Math.round(24.9 * heightM * heightM * 10) / 10;
  return { min, max };
}

module.exports = { calculateBMI, classifyBMI, calculateHealthyWeightRange };
