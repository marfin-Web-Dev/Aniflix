export default function AnimeSkeleton() {
  return (
    <div className="min-h-screen bg-zinc-900 text-white p-4 md:p-8 animate-pulse">
      <div className="h-[50vh] md:h-[70vh] bg-gray-800 rounded-lg mb-8"></div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-gray-800 rounded-lg h-[450px]"></div>
        <div className="md:col-span-2 space-y-4">
          <div className="h-8 bg-gray-700 rounded w-1/3"></div>
          <div className="h-4 bg-gray-700 rounded w-2/3"></div>
          <div className="h-4 bg-gray-700 rounded w-1/2"></div>
          <div className="h-32 bg-gray-700 rounded"></div>
        </div>
      </div>
    </div>
  );
}
