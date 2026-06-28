/**
 * body-calc-tool — 健康计算器 JavaScript 函数集
 *
 * 提供 BMI、BMR/TDEE、体脂率等常用健康指标的计算函数。
 * 所有公式均基于医学上公认的标准。
 *
 * @example
 * const { calculateBMI, calculateBMR, calculateTDEE, SEDENTARY } = require('body-calc-tool');
 */

const bmi     = require('./src/bmi');
const bmr     = require('./src/bmr');
const bodyFat = require('./src/bodyFat');

module.exports = {
  // BMI
  calculateBMI:               bmi.calculateBMI,
  classifyBMI:                bmi.classifyBMI,
  calculateHealthyWeightRange: bmi.calculateHealthyWeightRange,

  // BMR / TDEE
  calculateBMR:  bmr.calculateBMR,
  calculateTDEE: bmr.calculateTDEE,

  // 活动等级
  SEDENTARY:    bmr.SEDENTARY,
  LIGHT:        bmr.LIGHT,
  MODERATE:     bmr.MODERATE,
  ACTIVE:       bmr.ACTIVE,
  VERY_ACTIVE:  bmr.VERY_ACTIVE,

  // 体脂率
  calculateBodyFatNavy: bodyFat.calculateBodyFatNavy,
  classifyBodyFat:      bodyFat.classifyBodyFat,
};
