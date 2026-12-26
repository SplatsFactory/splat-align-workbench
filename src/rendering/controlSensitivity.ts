export const DEFAULT_CONTROL_SENSITIVITY = 0.65;
const MIN_CONTROL_SENSITIVITY = 0.15;
const MAX_CONTROL_SENSITIVITY = 2.5;

export const clampControlSensitivity = (value: number): number => Math.min(MAX_CONTROL_SENSITIVITY, Math.max(MIN_CONTROL_SENSITIVITY, value));

export function controlSensitivityLabel(value: number): string {
  return `${clampControlSensitivity(value).toFixed(2)}x`;
}
