"use client";

interface ErrorProps {
  error: string;
}

export default function ErrorBoundary({ error }: ErrorProps) {
  return (
    <div className="flex  items-center justify-center p-4">
      <div className="w-full max-w-lg rounded-xl bg-white px-8 py-10 text-center shadow-xl justify-center">
        <h2 className="text-xl font-bold text-gray-900">Error</h2>

        <p className="mt-3 text-sm text-gray-400">
          {error ||
            "Oops, something went wrong. Please try again later."}
        </p>
      </div>
    </div>
  );
}
