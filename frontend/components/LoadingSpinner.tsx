'use client';

export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-blue-200 rounded-full animate-spin border-t-blue-600"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl">🏠</span>
        </div>
      </div>
      <p className="mt-4 text-gray-600 animate-pulse">
        Searching for properties...
      </p>
      <p className="mt-2 text-sm text-gray-400">
        This may take a few moments
      </p>
    </div>
  );
}
