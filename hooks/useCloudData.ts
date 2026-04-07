/**
 * Cloud Optimization Data Hook
 * Fetches and transforms DummyJSON product data into cloud cost insights
 * Uses TanStack Query for caching and state management
 */

'use client';

import { useQuery } from '@tanstack/react-query';
import type { DummyProductsResponse, CloudInsight, SavingsData } from '@/types/cloud';

const API_URL = 'https://dummyjson.com/products';
const INSIGHT_TITLES = [
  'Right-size your cluster nodes',
  'Remedy abandoned workloads',
  'Optimize storage allocation',
  'Reduce idle compute resources',
];

/**
 * Transform DummyJSON product data to cloud optimization insights
 */
function transformToCloudInsights(data: DummyProductsResponse): SavingsData {
  const insights: CloudInsight[] = data.products.slice(0, 4).map((product, index) => {
    const currentSpend = product.price * 100; // Amplify for realistic cloud costs
    const savingsPercentage = product.discountPercentage;
    const potentialSavings = (currentSpend * savingsPercentage) / 100;

    return {
      id: `insight-${product.id}`,
      title: INSIGHT_TITLES[index] || product.title,
      currentSpend,
      potentialSavings,
      savingsPercentage,
      category: product.category,
      description: product.description,
    };
  });

  const totalMonthlySavings = insights.reduce(
    (sum, insight) => sum + insight.potentialSavings,
    0
  );

  const totalCurrentSpend = insights.reduce(
    (sum, insight) => sum + insight.currentSpend,
    0
  );

  return {
    insights,
    totalMonthlySavings,
    totalCurrentSpend,
  };
}

/**
 * Fetch cloud optimization data
 */
async function fetchCloudData(): Promise<SavingsData> {
  const response = await fetch(API_URL);
  
  if (!response.ok) {
    throw new Error(`Failed to fetch data: ${response.statusText}`);
  }
  
  const data: DummyProductsResponse = await response.json();
  return transformToCloudInsights(data);
}

/**
 * Hook to access cloud optimization data with caching
 */
export function useCloudData() {
  return useQuery({
    queryKey: ['cloud-insights'],
    queryFn: fetchCloudData,
  });
}
