export enum PropertyType {
  RESIDENTIAL = 'residential',
  COMMERCIAL = 'commercial',
}

export interface PropertyResult {
  url: string;
  title?: string;
  price?: string;
  area?: string;
  address?: string;
}

export interface SearchResponse {
  results: PropertyResult[];
  count: number;
  query: {
    city: string;
    propertyType: PropertyType;
  };
}

export interface SearchRequest {
  city: string;
  propertyType: PropertyType;
}

export interface ApiError {
  message: string;
  statusCode: number;
}
