import Link from "next/link";
import fs from "fs";
import path from "path";

function getTopicData() {
  const topicsDir = path.join(process.cwd(), "content", "topics");
  const topics = fs.readdirSync(topicsDir).filter((dir) => {
    return fs.statSync(path.join(topicsDir, dir)).isDirectory();
  });

  return topics.map((slug) => {
    const researchDir = path.join(topicsDir, slug, "research");
    const articlesDir = path.join(topicsDir, slug, "articles");
    const researchFiles = fs.existsSync(researchDir)
      ? fs.readdirSync(researchDir).filter((f) => f.endsWith(".md"))
      : [];
    const articleFiles = fs.existsSync(articlesDir)
      ? fs.readdirSync(articlesDir).filter((f) => f.endsWith(".md"))
      : [];

    return {
      slug,
      name: slug
        .split("-")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" "),
      researchCount: researchFiles.length,
      articleCount: articleFiles.length,
    };
  });
}

export default function TopicsPage() {
  const topics = getTopicData();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Topics</h1>
        <p className="text-gray-400">
          Browse research and articles by topic. Each topic has its own research library and articles.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {topics.map((topic) => (
          <Link
            key={topic.slug}
            href={`/topics/${topic.slug}`}
            className="block p-6 rounded-xl border border-gray-700 bg-gray-900 hover:border-blue-500 hover:bg-gray-800 transition-all"
          >
            <h2 className="text-lg font-semibold text-white mb-2">{topic.name}</h2>
            <div className="flex gap-4 text-sm text-gray-400">
              <span>{topic.researchCount} research files</span>
              <span>{topic.articleCount} articles</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
