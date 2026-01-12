import { IsString, IsNotEmpty, IsEnum } from 'class-validator';

export enum PropertyType {
  RESIDENTIAL = 'residential',
  COMMERCIAL = 'commercial',
}

export class SearchDto {
  @IsString()
  @IsNotEmpty({ message: 'City is required' })
  city: string;

  @IsEnum(PropertyType, { message: 'Property type must be residential or commercial' })
  @IsNotEmpty({ message: 'Property type is required' })
  propertyType: PropertyType;
}

export class PropertyResult {
  url: string;
  title?: string;
  price?: string;
  area?: string;
  address?: string;
}

export class SearchResponse {
  results: PropertyResult[];
  count: number;
  query: {
    city: string;
    propertyType: PropertyType;
  };
}
