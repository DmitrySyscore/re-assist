'use client';

import { useState } from 'react';
import SearchForm from '@/components/SearchForm';
import SearchResults from '@/components/SearchResults';
import LoadingSpinner from '@/components/LoadingSpinner';
import { PropertyType, SearchResponse } from '@/lib/types';
import { searchProperties } from '@/lib/api';

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<SearchResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showResults, setShowResults] = useState(false);

  const handleSearch = async (city: string, propertyType: PropertyType) => {
    setIsLoading(true);
    setError(null);

    try {
      const searchResults = await searchProperties({ city, propertyType });
      setResults(searchResults);
      setShowResults(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while searching. Please try again.');
      setResults(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewSearch = () => {
    setShowResults(false);
    setResults(null);
    setError(null);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            Real Estate Search Germany
          </h1>
          <p className="text-gray-600 mt-1">
            Find residential and commercial properties on ImmobilienScout24
          </p>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {isLoading ? (
          <div className="bg-white rounded-xl shadow-lg p-8">
            <LoadingSpinner />
          </div>
        ) : showResults && results ? (
          <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
            <SearchResults results={results} onNewSearch={handleNewSearch} />
          </div>
        ) : (
          <div className="max-w-lg mx-auto">
            <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
              <div className="text-center mb-8">
                <h2 className="text-xl font-semibold text-gray-900">
                  Search for Properties
                </h2>
                <p className="text-gray-600 mt-2">
                  Select a city and property type to find available listings
                </p>
              </div>

              {/* Error Message */}
              {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                  <div className="flex items-start gap-3">
                    <span className="text-red-500 text-xl">!</span>
                    <div>
                      <p className="font-medium text-red-800">Search Error</p>
                      <p className="text-sm text-red-600 mt-1">{error}</p>
                    </div>
                  </div>
                </div>
              )}

              <SearchForm onSearch={handleSearch} isLoading={isLoading} />
            </div>

            {/* Info Card */}
            <div className="mt-6 bg-white/50 rounded-lg p-4 text-center">
              <p className="text-sm text-gray-600">
                Data sourced from{' '}
                <a
                  href="https://www.immobilienscout24.de"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  ImmobilienScout24.de
                </a>
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-white border-t mt-auto">
        <div className="max-w-7xl mx-auto px-4 py-4 text-center text-sm text-gray-500">
          Real Estate Search Application - For educational purposes
        </div>
      </footer>
    </main>
  );
}
