import { SearchRequest, SearchResponse, ApiError } from './types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

export async function fetchCities(): Promise<string[]> {
  const response = await fetch(`${API_BASE_URL}/api/cities`);

  if (!response.ok) {
    throw new Error('Failed to fetch cities');
  }

  return response.json();
}

export async function searchProperties(request: SearchRequest): Promise<SearchResponse> {
  const response = await fetch(`${API_BASE_URL}/api/search`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    const errorData: ApiError = await response.json().catch(() => ({
      message: 'An error occurred while searching',
      statusCode: response.status,
    }));

    throw new Error(errorData.message || 'Search failed');
  }

  return response.json();
}
