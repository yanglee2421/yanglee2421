export const numberIs = (value: unknown): value is number => {
  if (typeof value !== "number") {
    return false;
  }

  return !Number.isNaN(value);
};
