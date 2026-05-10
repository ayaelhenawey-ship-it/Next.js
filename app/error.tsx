'use client';

import { useEffect } from 'react';

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="p-10 text-center">
      <h2 className="text-red-600 text-2xl font-bold mb-2">Oops, something went wrong!</h2>
      <p className="text-gray-700 mb-6">{error.message}</p>
      <button 
        onClick={() => reset()} 
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Try again
      </button>
    </div>
  );
}