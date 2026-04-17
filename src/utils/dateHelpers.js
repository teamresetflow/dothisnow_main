// Using: date-fns for date manipulation
import { 
  format, 
  startOfWeek, 
  endOfWeek, 
  subDays,
  differenceInDays,
  isToday,
  isSameDay
} from 'date-fns';

export const formatDate = (date, formatStr = 'yyyy-MM-dd') => {
  return format(new Date(date), formatStr);
};

export const formatDateTime = (date) => {
  return format(new Date(date), 'MMM dd, yyyy HH:mm');
};

export const getWeekRange = (date = new Date()) => {
  return {
    start: formatDate(startOfWeek(date)),
    end: formatDate(endOfWeek(date))
  };
};

export const getLast7Days = () => {
  const today = new Date();
  return Array.from({ length: 7 }, (_, i) => {
    const date = subDays(today, 6 - i);
    return {
      date: formatDate(date),
      label: format(date, 'EEE'),
      isToday: isToday(date)
    };
  });
};

export const getLast30Days = () => {
  const today = new Date();
  return Array.from({ length: 30 }, (_, i) => {
    const date = subDays(today, 29 - i);
    return formatDate(date);
  });
};

export const getDaysBetween = (startDate, endDate) => {
  return differenceInDays(new Date(endDate), new Date(startDate));
};

export const isDateToday = (date) => {
  return isToday(new Date(date));
};

export const areDatesEqual = (date1, date2) => {
  return isSameDay(new Date(date1), new Date(date2));
};
