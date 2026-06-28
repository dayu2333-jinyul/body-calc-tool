/**
 * BMR / TDEE 计算 — Mifflin-St Jeor 公式
 *
 * 这是目前医学界公认最准确的静息代谢率估算公式。
 *
 * @module bmr
 */

/** 活动等级常量 */
const SEDENTARY    = 1.2;   // 久坐不动（几乎不运动）
const LIGHT        = 1.375; // 轻度活动（每周 1–3 天）
const MODERATE     = 1.55;  // 中度活动（每周 3–5 天）
const ACTIVE       = 1.725; // 高度活动（每周 6–7 天）
const VERY_ACTIVE  = 1.9;   // 极高活动（高强度体力劳动/每天两次训练）

/**
 * 计算 BMR（基础代谢率）
 * 使用 Mifflin-St Jeor 公式
 * @param {'male'|'female'} gender - 性别
 * @param {number} weightKg - 体重（公斤）
 * @param {number} heightCm - 身高（厘米）
 * @param {number} age - 年龄
 * @returns {number} BMR（千卡/天）
 */
function calculateBMR(gender, weightKg, heightCm, age) {
  if (!['male', 'female'].includes(gender)) {
    throw new Error('gender 必须为 "male" 或 "female"');
  }
  if (weightKg <= 0 || heightCm <= 0 || age <= 0) {
    throw new Error('体重、身高和年龄必须大于零');
  }
  // Mifflin-St Jeor 公式
  const base = 10 * weightKg + 6.25 * heightCm - 5 * age;
  return Math.round(base + (gender === 'male' ? 5 : -161));
}

/**
 * 计算 TDEE（每日总能量消耗）
 * @param {number} bmr - BMR 值
 * @param {number} activityLevel - 活动系数
 * @returns {number} TDEE（千卡/天）
 */
function calculateTDEE(bmr, activityLevel) {
  return Math.round(bmr * activityLevel);
}

module.exports = {
  calculateBMR,
  calculateTDEE,
  SEDENTARY,
  LIGHT,
  MODERATE,
  ACTIVE,
  VERY_ACTIVE,
};
