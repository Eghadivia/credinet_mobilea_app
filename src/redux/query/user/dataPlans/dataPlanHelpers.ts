import type { DataPlan, DataPlansResponse } from "./types";

/**
 * Returns true when the data-plans response includes a usable list.
 */
export const isSuccessfulDataPlansResponse = (
  response: DataPlansResponse,
): boolean => Array.isArray(response?.data);

/**
 * Flattens a plan description field into searchable text.
 */
const getDescriptionText = (description: unknown): string => {
  if (typeof description === "string") {
    return description;
  }

  if (description && typeof description === "object") {
    return JSON.stringify(description);
  }

  return "";
};

/**
 * Extracts a data volume label (e.g. "60.0GB") from plan fields.
 */
export const getDataPlanVolume = (plan: DataPlan): string => {
  const source = `${plan.name} ${getDescriptionText(plan.description)}`;
  const match = source.match(/(\d+(?:\.\d+)?\s*GB)/i);

  return match?.[1]?.replace(/\s+/g, "") ?? "";
};

/**
 * Extracts a validity day count from plan fields (e.g. "30").
 */
export const getDataPlanValidityDays = (plan: DataPlan): string => {
  const source = `${plan.name} ${getDescriptionText(plan.description)}`;
  const match = source.match(/(\d+)\s*days?/i);

  return match?.[1] ?? "";
};

/**
 * Resolves tariff type id preferring the correctly spelled field.
 */
export const getDataPlanTariffTypeId = (plan: DataPlan): string =>
  plan.tariffTypeId || plan.tarrifTypeId || "";
