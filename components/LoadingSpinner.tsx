// components/LoadingSpinner.tsx
import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col justify-center items-center my-8" aria-live="polite" aria-busy="true">
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-sky-500 mb-4"></div>
      <p className="text-sky-400 text-lg">Generating your masterpiece...</p>
    </div>
  );
};

export default LoadingSpinner;