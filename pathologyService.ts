import { TestParameter } from '../types';

export interface FlagResult {
  flag: 'NORMAL' | 'LOW' | 'HIGH' | 'CRITICAL';
  isAbnormal: boolean;
  message?: string;
}

export function evaluateAbnormalValue(
  parameter: TestParameter,
  valStr: string,
  gender: 'Male' | 'Female' | 'Other' = 'Female'
): FlagResult {
  if (!valStr || parameter.isHeader) {
    return { flag: 'NORMAL', isAbnormal: false };
  }

  const num = parseFloat(valStr);
  if (isNaN(num)) {
    return { flag: 'NORMAL', isAbnormal: false };
  }

  let min = gender === 'Male' ? parameter.maleMin : parameter.femaleMin;
  let max = gender === 'Male' ? parameter.maleMax : parameter.femaleMax;

  // Fallback to whichever is defined if one gender is missing
  if (min === undefined) min = parameter.femaleMin ?? parameter.maleMin;
  if (max === undefined) max = parameter.femaleMax ?? parameter.maleMax;

  if (min !== undefined && num < min) {
    const dev = (min - num) / min;
    if (dev > 0.4) {
      return { flag: 'CRITICAL', isAbnormal: true, message: `Critical Low Value! Min: ${min}` };
    }
    return { flag: 'LOW', isAbnormal: true, message: `Below Min Ref Range (${min})` };
  }

  if (max !== undefined && num > max) {
    const dev = (num - max) / max;
    if (dev > 0.5) {
      return { flag: 'CRITICAL', isAbnormal: true, message: `Critical High Value! Max: ${max}` };
    }
    return { flag: 'HIGH', isAbnormal: true, message: `Above Max Ref Range (${max})` };
  }

  return { flag: 'NORMAL', isAbnormal: false };
}
