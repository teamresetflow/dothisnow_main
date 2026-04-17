// Using: lodash, classnames, uuid
import { debounce, throttle, groupBy, sumBy, meanBy } from 'lodash';
import classNames from 'classnames';
import { v4 as uuidv4 } from 'uuid';

// Generate unique IDs
export const generateId = () => uuidv4();

// Debounce function calls (useful for search inputs)
export const debounceSearch = debounce((callback) => {
  callback();
}, 300);

// Throttle function calls (useful for scroll events)
export const throttleScroll = throttle((callback) => {
  callback();
}, 100);

// Conditional CSS classes
export const cn = (...classes) => {
  return classNames(...classes);
};

// Group array by key
export const groupByKey = (array, key) => {
  return groupBy(array, key);
};

// Calculate sum
export const calculateSum = (array, key) => {
  return sumBy(array, key);
};

// Calculate average
export const calculateAverage = (array, key) => {
  return meanBy(array, key);
};

// Format number with commas
export const formatNumber = (num) => {
  return new Intl.NumberFormat().format(num);
};

// Calculate percentage
export const calculatePercentage = (value, total) => {
  if (total === 0) return 0;
  return Math.round((value / total) * 100);
};

// Sleep utility for async operations
export const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));
