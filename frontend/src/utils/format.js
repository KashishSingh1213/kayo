import {
  Building2,
  Stethoscope,
  ReceiptText,
  FileCheck2,
  Plane,
  BedDouble,
  CarFront,
  Languages,
  HeartHandshake,
  CalendarCheck,
} from 'lucide-react';

export const ICON_MAP = {
  Building2,
  Stethoscope,
  ReceiptText,
  FileCheck2,
  Plane,
  BedDouble,
  CarFront,
  Languages,
  HeartHandshake,
  CalendarCheck,
};

export function formatCurrency(amount, currency = 'INR') {
  if (currency === 'USD') {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(amount);
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
