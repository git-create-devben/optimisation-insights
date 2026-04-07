/**
 * TypeScript Type Definitions for Cloud Optimization Data
 */

// Raw API response from DummyJSON
export interface DummyProduct {
  id: number;
  title: string;
  price: number;
  discountPercentage: number;
  category: string;
  description?: string;
  thumbnail?: string;
}

export interface DummyProductsResponse {
  products: DummyProduct[];
  total: number;
  skip: number;
  limit: number;
}

// Transformed data for our dashboard
export interface CloudInsight {
  id: string;
  title: string;
  currentSpend: number;
  potentialSavings: number;
  savingsPercentage: number;
  category: string;
  description?: string;
}

export interface SavingsData {
  insights: CloudInsight[];
  totalMonthlySavings: number;
  totalCurrentSpend: number;
}

// Utility type for currency formatting
export interface CurrencyFormatOptions {
  locale?: string;
  currency?: string;
  minimumFractionDigits?: number;
  maximumFractionDigits?: number;
}
