import format from 'date-fns/format';

export const dateFormat = (data: string, formatDate?: string): string => {
  return format(new Date(Number(data)), formatDate || 'MM/dd/yyyy');
};
