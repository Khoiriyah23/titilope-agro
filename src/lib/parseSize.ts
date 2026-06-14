// Parses "5kg" -> 5, "100kg" -> 100
export const sizeToKg = (size: string): number => {
  const match = size.match(/(\d+(\.\d+)?)/);
  return match ? parseFloat(match[1]) : 0;
};