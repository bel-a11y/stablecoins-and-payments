export default function BlogPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Blog</h1>
        <p className="text-gray-400">
          Articles, insights, and analysis across all crypto topics. Coming in Phase 4.
        </p>
      </div>

      <div className="p-8 rounded-xl border border-dashed border-gray-700 text-center">
        <p className="text-gray-500">
          Write markdown articles in any topic&apos;s /articles folder and they&apos;ll appear here.
        </p>
      </div>
    </div>
  );
}
