'use client';

import { SearchResponse, PropertyType } from '@/lib/types';

interface SearchResultsProps {
  results: SearchResponse | null;
  onNewSearch: () => void;
}

export default function SearchResults({ results, onNewSearch }: SearchResultsProps) {
  if (!results) return null;

  const propertyTypeLabel = results.query.propertyType === PropertyType.RESIDENTIAL
    ? 'Residential Properties'
    : 'Commercial Properties';

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Results Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Search Results
          </h2>
          <p className="text-gray-600">
            Found <span className="font-semibold">{results.count}</span> {propertyTypeLabel.toLowerCase()} in{' '}
            <span className="font-semibold">{results.query.city}</span>
          </p>
        </div>
        <button
          onClick={onNewSearch}
          className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
        >
          ← New Search
        </button>
      </div>

      {/* No Results Message */}
      {results.count === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <div className="text-4xl mb-4">🏚️</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No properties found
          </h3>
          <p className="text-gray-600 max-w-md mx-auto">
            No properties found matching your criteria. Try selecting a different city or property type.
          </p>
        </div>
      ) : (
        /* Results List */
        <div className="space-y-4">
          {results.results.map((property, index) => (
            <a
              key={property.url + index}
              href={property.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block p-4 bg-white border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-md transition-all group"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-gray-900 group-hover:text-blue-600 truncate">
                    {property.title || `Property ${index + 1}`}
                  </h3>

                  {property.address && (
                    <p className="text-sm text-gray-600 mt-1 truncate">
                      📍 {property.address}
                    </p>
                  )}

                  <div className="flex flex-wrap gap-3 mt-2">
                    {property.price && (
                      <span className="text-sm font-medium text-green-700 bg-green-50 px-2 py-1 rounded">
                        💰 {property.price}
                      </span>
                    )}
                    {property.area && (
                      <span className="text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded">
                        📐 {property.area}
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-gray-400 mt-2 truncate">
                    {property.url}
                  </p>
                </div>

                <span className="text-blue-500 group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </div>
            </a>
          ))}
        </div>
      )}

      {/* Results Summary Footer */}
      {results.count > 0 && (
        <div className="mt-6 p-4 bg-blue-50 rounded-lg text-center">
          <p className="text-sm text-blue-800">
            Click on any property to view full details on ImmobilienScout24
          </p>
        </div>
      )}
    </div>
  );
}
