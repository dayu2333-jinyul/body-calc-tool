/**
 * 体脂率计算 — US Navy 方法
 *
 * 美国海军体脂估算公式，使用身体围度测量。这是除 DEXA/水下称重外
 * 最常用的体脂估算方法之一。
 *
 * @module bodyFat
 */

/**
 * US Navy 体脂率计算
 *
 * 男性参数: heightCm, waistCm, neckCm
 * 女性参数: heightCm, waistCm, neckCm, hipCm
 *
 * @param {'male'|'female'} gender - 性别
 * @param {number} heightCm - 身高（厘米）
 * @param {number} waistCm - 腰围（厘米，肚脐水平）
 * @param {number} neckCm - 颈围（厘米，喉结下方）
 * @param {number} [hipCm] - 臀围（厘米，仅女性需要）
 * @returns {number} 体脂率（百分比，保留一位小数）
 */
function calculateBodyFatNavy(gender, heightCm, waistCm, neckCm, hipCm) {
  if (!['male', 'female'].includes(gender)) {
    throw new Error('gender 必须为 "male" 或 "female"');
  }
  if (heightCm <= 0 || waistCm <= 0 || neckCm <= 0) {
    throw new Error('身高、腰围和颈围必须大于零');
  }
  if (gender === 'female' && (hipCm === undefined || hipCm <= 0)) {
    throw new Error('女性需要提供臀围且必须大于零');
  }

  // US Navy 公式使用英寸，将厘米转为英寸
  const toInch = (cm) => cm / 2.54;
  const h = toInch(heightCm);
  const w = toInch(waistCm);
  const n = toInch(neckCm);

  let bodyFat;
  if (gender === 'male') {
    bodyFat = 86.010 * Math.log10(w - n) - 70.041 * Math.log10(h) + 36.76;
  } else {
    const hp = toInch(hipCm);
    bodyFat = 163.205 * Math.log10(w + hp - n) - 97.684 * Math.log10(h) - 78.387;
  }
  return Math.round(Math.max(0, bodyFat) * 10) / 10;
}

/**
 * 体脂率分类（基于 ACE 指南）
 * @param {'male'|'female'} gender - 性别
 * @param {number} percentage - 体脂率
 * @returns {string} 分类标签
 */
function classifyBodyFat(gender, percentage) {
  if (gender === 'male') {
    if (percentage < 6)  return 'essential fat';
    if (percentage < 14) return 'athletes';
    if (percentage < 18) return 'fitness';
    if (percentage < 25) return 'average';
    return 'obese';
  }
  // female
  if (percentage < 14) return 'essential fat';
  if (percentage < 21) return 'athletes';
  if (percentage < 25) return 'fitness';
  if (percentage < 32) return 'average';
  return 'obese';
}

module.exports = { calculateBodyFatNavy, classifyBodyFat };
