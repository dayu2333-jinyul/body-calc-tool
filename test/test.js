/**
 * 基础测试 — 使用 Node 原生 assert
 */
const assert = require('assert');
const {
  calculateBMI, classifyBMI, calculateHealthyWeightRange,
  calculateBMR, calculateTDEE, SEDENTARY, MODERATE, VERY_ACTIVE,
  calculateBodyFatNavy, classifyBodyFat,
} = require('../index');

// ── BMI ──────────────────────────────────────────────
// 70kg / 175cm → 22.9
assert.strictEqual(calculateBMI(70, 175), 22.9);

// 分类
assert.strictEqual(classifyBMI(17), 'underweight');
assert.strictEqual(classifyBMI(22), 'normal');
assert.strictEqual(classifyBMI(27), 'overweight');
assert.strictEqual(classifyBMI(32), 'obese class 1');
assert.strictEqual(classifyBMI(37), 'obese class 2');
assert.strictEqual(classifyBMI(42), 'obese class 3');

// 健康体重范围
const range = calculateHealthyWeightRange(175);
assert.ok(range.min > 50 && range.min < 60, 'min 应在 56–57 范围');
assert.ok(range.max > 70 && range.max < 80, 'max 应在 75–76 范围');

// ── BMR / TDEE ───────────────────────────────────────
// 男性 25岁 70kg 175cm → 10*70 + 6.25*175 − 5*25 + 5 = 1674
const maleBMR = calculateBMR('male', 70, 175, 25);
assert.strictEqual(maleBMR, 1674);

// 女性 25岁 60kg 165cm → 10*60 + 6.25*165 − 5*25 − 161 = 1345
const femaleBMR = calculateBMR('female', 60, 165, 25);
assert.strictEqual(femaleBMR, 1345);

// TDEE
assert.strictEqual(calculateTDEE(maleBMR, SEDENTARY),   2009);
assert.strictEqual(calculateTDEE(maleBMR, MODERATE),    2595);
assert.strictEqual(calculateTDEE(maleBMR, VERY_ACTIVE), 3181);

// ── 体脂率 ──────────────────────────────────────────
// 男性: 175cm 85cm腰 38cm颈 → ~17.0%
const maleBF = calculateBodyFatNavy('male', 175, 85, 38);
assert.ok(maleBF > 16 && maleBF < 18, `maleBF 应在 17 左右，实际: ${maleBF}`);

// 女性: 165cm 70cm腰 33cm颈 95cm臀 → ~24.6%
const femaleBF = calculateBodyFatNavy('female', 165, 70, 33, 95);
assert.ok(femaleBF > 23 && femaleBF < 26, `femaleBF 应在 24–25 范围，实际: ${femaleBF}`);

// 分类
assert.strictEqual(classifyBodyFat('male', 10), 'athletes');
assert.strictEqual(classifyBodyFat('male', 20), 'average');
assert.strictEqual(classifyBodyFat('male', 30), 'obese');
assert.strictEqual(classifyBodyFat('female', 18), 'athletes');
assert.strictEqual(classifyBodyFat('female', 28), 'average');
assert.strictEqual(classifyBodyFat('female', 35), 'obese');

console.log('全部测试通过 ✓');
