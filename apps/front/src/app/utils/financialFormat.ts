export const financial = (x: string | number) => {
  return Number.parseFloat(String(x)).toFixed(3);
};
