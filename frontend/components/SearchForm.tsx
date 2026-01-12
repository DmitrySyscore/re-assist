'use client';

import { useState, useEffect } from 'react';
import { PropertyType } from '@/lib/types';
import { fetchCities } from '@/lib/api';

interface SearchFormProps {
  onSearch: (city: string, propertyType: PropertyType) => void;
  isLoading: boolean;
}

export default function SearchForm({ onSearch, isLoading }: SearchFormProps) {
  const [city, setCity] = useState<string>('');
  const [propertyType, setPropertyType] = useState<PropertyType | ''>('');
  const [cities, setCities] = useState<string[]>([]);
  const [filteredCities, setFilteredCities] = useState<string[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [errors, setErrors] = useState<{ city?: string; propertyType?: string }>({});
  const [loadingCities, setLoadingCities] = useState(true);

  useEffect(() => {
    const loadCities = async () => {
      try {
        const citiesList = await fetchCities();
        setCities(citiesList);
        setFilteredCities(citiesList);
      } catch (error) {
        console.error('Failed to load cities:', error);
        // Fallback to a default list
        const defaultCities = [
          'Berlin', 'Hamburg', 'München', 'Köln', 'Frankfurt am Main',
          'Stuttgart', 'Düsseldorf', 'Leipzig', 'Dortmund', 'Essen'
        ];
        setCities(defaultCities);
        setFilteredCities(defaultCities);
      } finally {
        setLoadingCities(false);
      }
    };

    loadCities();
  }, []);

  const handleCityInput = (value: string) => {
    setCity(value);
    const filtered = cities.filter(c =>
      c.toLowerCase().includes(value.toLowerCase())
    );
    setFilteredCities(filtered);
    setShowDropdown(true);
    if (errors.city) {
      setErrors(prev => ({ ...prev, city: undefined }));
    }
  };

  const selectCity = (selectedCity: string) => {
    setCity(selectedCity);
    setShowDropdown(false);
    if (errors.city) {
      setErrors(prev => ({ ...prev, city: undefined }));
    }
  };

  const handlePropertyTypeChange = (type: PropertyType) => {
    setPropertyType(type);
    if (errors.propertyType) {
      setErrors(prev => ({ ...prev, propertyType: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: { city?: string; propertyType?: string } = {};

    if (!city.trim()) {
      newErrors.city = 'Please select a city';
    } else if (!cities.includes(city)) {
      newErrors.city = 'Please select a valid city from the list';
    }

    if (!propertyType) {
      newErrors.propertyType = 'Please select a property type';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm() && propertyType) {
      onSearch(city, propertyType);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto space-y-6">
      {/* City Selection */}
      <div className="relative">
        <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-2">
          City (Stadt)
        </label>
        <input
          id="city"
          type="text"
          value={city}
          onChange={(e) => handleCityInput(e.target.value)}
          onFocus={() => setShowDropdown(true)}
          onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
          placeholder={loadingCities ? 'Loading cities...' : 'Select or type a city'}
          disabled={loadingCities}
          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all ${
            errors.city ? 'border-red-500' : 'border-gray-300'
          } ${loadingCities ? 'bg-gray-100' : 'bg-white'}`}
        />
        {showDropdown && filteredCities.length > 0 && (
          <ul className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-auto">
            {filteredCities.map((c) => (
              <li
                key={c}
                onMouseDown={() => selectCity(c)}
                className="px-4 py-2 hover:bg-blue-50 cursor-pointer"
              >
                {c}
              </li>
            ))}
          </ul>
        )}
        {errors.city && (
          <p className="mt-1 text-sm text-red-600">{errors.city}</p>
        )}
      </div>

      {/* Property Type Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Property Type (Immobilientyp)
        </label>
        <div className="flex gap-4">
          <button
            type="button"
            onClick={() => handlePropertyTypeChange(PropertyType.RESIDENTIAL)}
            className={`flex-1 px-4 py-3 rounded-lg border-2 transition-all ${
              propertyType === PropertyType.RESIDENTIAL
                ? 'border-blue-500 bg-blue-50 text-blue-700'
                : 'border-gray-300 hover:border-gray-400'
            }`}
          >
            <span className="block text-lg mb-1">🏠</span>
            Residential
            <span className="block text-xs text-gray-500">Wohnimmobilie</span>
          </button>
          <button
            type="button"
            onClick={() => handlePropertyTypeChange(PropertyType.COMMERCIAL)}
            className={`flex-1 px-4 py-3 rounded-lg border-2 transition-all ${
              propertyType === PropertyType.COMMERCIAL
                ? 'border-blue-500 bg-blue-50 text-blue-700'
                : 'border-gray-300 hover:border-gray-400'
            }`}
          >
            <span className="block text-lg mb-1">🏢</span>
            Commercial
            <span className="block text-xs text-gray-500">Gewerbeimmobilie</span>
          </button>
        </div>
        {errors.propertyType && (
          <p className="mt-1 text-sm text-red-600">{errors.propertyType}</p>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isLoading}
        className={`w-full py-3 px-4 rounded-lg text-white font-medium transition-all ${
          isLoading
            ? 'bg-gray-400 cursor-not-allowed'
            : 'bg-blue-600 hover:bg-blue-700 active:bg-blue-800'
        }`}
      >
        {isLoading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
                fill="none"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            Searching...
          </span>
        ) : (
          'Search Properties'
        )}
      </button>
    </form>
  );
}
