export interface barCodeData {
  packageId: number;
  date: string;
  pickup: number;
  delivery: number;
  client: number;
}
export const generateBarCode = ({
  packageId,
  date,
  pickup,
  delivery,
  client,
}: barCodeData): string => {
  return `${pickup.toString().padStart(2, '0')}${date
    .toString()
    .padStart(4, '0')}${packageId.toString().padStart(3, '0')}${client
    .toString()
    .padStart(3, '0')}${delivery.toString().padStart(2, '0')}`;
};
