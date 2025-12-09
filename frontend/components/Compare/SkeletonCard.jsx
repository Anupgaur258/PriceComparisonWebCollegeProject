export default function SkeletonCard() {
  return (
    <div className="glass-card rounded-2xl overflow-hidden animate-pulse">
      <div className="h-3 bg-gray-700" />
      <div className="p-6">
        {/* Image */}
        <div className="aspect-square rounded-xl bg-gray-700 mb-6" />

        {/* Title */}
        <div className="h-6 bg-gray-700 rounded mb-4" />
        <div className="h-4 bg-gray-700 rounded mb-6 w-3/4" />

        {/* Rating */}
        <div className="flex items-center gap-2 mb-4">
          <div className="w-20 h-6 bg-gray-700 rounded" />
        </div>

        {/* Price */}
        <div className="h-10 bg-gray-700 rounded mb-6" />

        {/* Stock */}
        <div className="flex items-center gap-2 mb-6">
          <div className="w-2 h-2 bg-gray-700 rounded-full" />
          <div className="w-16 h-4 bg-gray-700 rounded" />
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <div className="flex-1 h-12 bg-gray-700 rounded-lg" />
          <div className="w-12 h-12 bg-gray-700 rounded-lg" />
        </div>
      </div>
    </div>
  );
}