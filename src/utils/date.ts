import { formatInTimeZone, toZonedTime } from 'date-fns-tz';
import { parseISO } from 'date-fns';

type DateFormat =
  | 'yyyy-mm-dd'
  | 'dd-mm-yyyy'
  | 'mm-dd-yyyy'
  | 'dd/mm/yyyy'
  | 'yyyy/mm/dd'
  | 'mm.dd.yyyy';

type DateFormatRegex = {
  'dd/mm/yyyy': RegExp;
  'dd-mm-yyyy': RegExp;
  'yyyy-mm-dd': RegExp;
  'mm-dd-yyyy': RegExp;
};

const dateRegex: DateFormatRegex = {
  'dd/mm/yyyy': /^(\d{2})[\/\-](\d{2})[\/\-](\d{4})$/, // dd/mm/yyyy (com / ou -)
  'dd-mm-yyyy': /^(\d{2})-(\d{2})-(\d{4})$/, // dd-mm-yyyy
  'yyyy-mm-dd': /^(\d{4})-(\d{2})-(\d{2})$/, // yyyy-mm-dd
  'mm-dd-yyyy': /^(\d{2})-(\d{2})-(\d{4})$/, // mm-dd-yyyy
};

export const formatDate = (
  date: Date | string,
  format: DateFormat = 'yyyy-mm-dd',
  timeZone: string = 'UTC',
): string => {
  let parsedDate: Date | null = null;

  if (date instanceof Date) {
    parsedDate = date;
  } else if (typeof date === 'string') {
    if (date.match(/^(\d{4})-(\d{2})-(\d{2})T/)) {
      parsedDate = parseISO(date);
    } else {
      let match: RegExpExecArray | null = null;
      for (let formatKey in dateRegex) {
        match = dateRegex[formatKey as keyof DateFormatRegex].exec(date);
        if (match) {
          const [_, day, month, year] = match;
          parsedDate = new Date(Number(year), Number(month) - 1, Number(day));
          break;
        }
      }
    }
  }

  if (!parsedDate || isNaN(parsedDate.getTime())) {
    return '';
  }

  const zonedDate = toZonedTime(parsedDate, timeZone);

  let dateFormatString: string;
  switch (format) {
    case 'dd-mm-yyyy':
      dateFormatString = 'dd-MM-yyyy';
      break;
    case 'mm-dd-yyyy':
      dateFormatString = 'MM-dd-yyyy';
      break;
    case 'dd/mm/yyyy':
      dateFormatString = 'dd/MM/yyyy';
      break;
    case 'yyyy/mm/dd':
      dateFormatString = 'yyyy/MM/dd';
      break;
    case 'mm.dd.yyyy':
      dateFormatString = 'MM.dd.yyyy';
      break;
    case 'yyyy-mm-dd':
    default:
      dateFormatString = 'yyyy-MM-dd';
  }

  return formatInTimeZone(zonedDate, timeZone, dateFormatString);
};

export function formatDateTime(date: Date): string {
  if (isNaN(date.getTime())) {
    return ''; // Retorna null se a data for inválida
  }

  const year: number = date.getFullYear();
  const day: string = String(date.getDate()).padStart(2, '0'); // Garantir que o dia tenha dois dígitos
  const month: string = String(date.getMonth() + 1).padStart(2, '0'); // Adicionar 1 ao mês e garantir que tenha dois dígitos

  const hours: string = String(date.getHours()).padStart(2, '0'); // Garantir que as horas tenham dois dígitos
  const minutes: string = String(date.getMinutes()).padStart(2, '0'); // Garantir que os minutos tenham dois dígitos
  const seconds: string = String(date.getSeconds()).padStart(2, '0'); // Garantir que os segundos tenham dois dígitos

  return `${year}-${day}-${month} ${hours}:${minutes}:${seconds}`;
}
