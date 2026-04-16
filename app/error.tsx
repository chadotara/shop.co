// app/error.tsx
'use client';

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
      <h2 className="text-3xl font-black mb-4">Oops! Something went wrong.</h2>
      <p className="text-gray-500 mb-8">We are having trouble loading this page right now.</p>
      <button 
        onClick={() => reset()} 
        className="bg-black text-white px-8 py-3 rounded-full font-medium hover:bg-gray-800 transition"
      >
        Try Again
      </button>
    </div>
  );
}