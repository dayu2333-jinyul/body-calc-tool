# BodyCalc Tool

BMI Calculator. Free online tool — no registration required.

## Website

**[bodycalctool.com](https://bodycalctool.com)**

## Features

- BMI Calculator
- BMR / TDEE Calculator
- Body Fat Percentage Calculator ([skinfold caliper method](https://bodycalctool.com/skinfold-body-fat-calculator))
- Ideal Weight Calculator
- 22 health & fitness guides

---

## For Developers: JavaScript Health Calculator Library

This repository also provides a standalone JavaScript library of health calculation functions.
All formulas are medically recognized standards (WHO BMI categories, Mifflin-St Jeor for BMR, US Navy method for body fat).

### Install

```bash
npm install body-calc-tool
```

### Usage

```js
const {
  calculateBMI, classifyBMI, calculateHealthyWeightRange,
  calculateBMR, calculateTDEE,
  SEDENTARY, LIGHT, MODERATE, ACTIVE, VERY_ACTIVE,
  calculateBodyFatNavy, classifyBodyFat,
} = require('body-calc-tool');

// BMI
const bmi = calculateBMI(70, 175);           // 22.9
const category = classifyBMI(bmi);           // 'normal'
const range = calculateHealthyWeightRange(175); // { min: 56.7, max: 76.3 }

// BMR (Mifflin-St Jeor) & TDEE
const bmr = calculateBMR('male', 70, 175, 25); // 1674 kcal/day
const tdee = calculateTDEE(bmr, MODERATE);      // 2595 kcal/day

// Body Fat (US Navy)
const bf = calculateBodyFatNavy('male', 175, 85, 38); // 17.0%
const bfClass = classifyBodyFat('male', bf);           // 'fitness'
```

### API Reference

#### BMI (`src/bmi.js`)

| Function | Parameters | Returns |
|---|---|---|
| `calculateBMI` | `weightKg, heightCm` | BMI value (rounded to 1 decimal) |
| `classifyBMI` | `bmi` | `'underweight'` / `'normal'` / `'overweight'` / `'obese class 1'` / `'obese class 2'` / `'obese class 3'` |
| `calculateHealthyWeightRange` | `heightCm` | `{ min, max }` in kg |

#### BMR / TDEE (`src/bmr.js`)

| Function | Parameters | Returns |
|---|---|---|
| `calculateBMR` | `gender, weightKg, heightCm, age` | BMR in kcal/day (Mifflin-St Jeor) |
| `calculateTDEE` | `bmr, activityLevel` | TDEE in kcal/day |

**Activity level constants:**
`SEDENTARY` (1.2), `LIGHT` (1.375), `MODERATE` (1.55), `ACTIVE` (1.725), `VERY_ACTIVE` (1.9)

#### Body Fat (`src/bodyFat.js`)

| Function | Parameters | Returns |
|---|---|---|
| `calculateBodyFatNavy` | `gender, heightCm, waistCm, neckCm[, hipCm]` | Body fat percentage (US Navy) |
| `classifyBodyFat` | `gender, percentage` | `'essential fat'` / `'athletes'` / `'fitness'` / `'average'` / `'obese'` |

### Testing

```bash
npm test
```

---

*Free online tool — no registration required*
