import fs from "fs";
import path from "path";
import Link from "next/link";

interface PageProps {
  params: Promise<{ slug: string }>;
}

function getTopicFiles(slug: string) {
  const topicDir = path.join(process.cwd(), "content", "topics", slug);
  const researchDir = path.join(topicDir, "research");
  const articlesDir = path.join(topicDir, "articles");

  const researchFiles = fs.existsSync(researchDir)
    ? fs.readdirSync(researchDir).filter((f) => f.endsWith(".md"))
    : [];

  const articleFiles = fs.existsSync(articlesDir)
    ? fs.readdirSync(articlesDir).filter((f) => f.endsWith(".md"))
    : [];

  return { researchFiles, articleFiles };
}

export default async function TopicPage({ params }: PageProps) {
  const { slug } = await params;
  const { researchFiles, articleFiles } = getTopicFiles(slug);

  const topicName = slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  return (
    <div className="space-y-8">
      <div>
        <Link href="/topics" className="text-sm text-gray-500 hover:text-gray-300 mb-2 inline-block">
          &larr; Back to Topics
        </Link>
        <h1 className="text-3xl font-bold text-white">{topicName}</h1>
      </div>

      {/* Research Section */}
      <section>
        <h2 className="text-xl font-semibold text-white mb-4">
          Research ({researchFiles.length})
        </h2>
        {researchFiles.length > 0 ? (
          <div className="space-y-3">
            {researchFiles.map((file) => (
              <Link
                key={file}
                href={`/topics/${slug}/research/${file.replace(".md", "")}`}
                className="block p-4 rounded-lg border border-gray-800 bg-gray-900 hover:border-blue-500 hover:bg-gray-800 transition-all"
              >
                <h3 className="font-medium text-white">
                  {file
                    .replace(".md", "")
                    .replace(/[-_]/g, " ")
                    .replace(/\b\w/g, (c) => c.toUpperCase())}
                </h3>
                <p className="text-xs text-gray-500 mt-1">{file}</p>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No research files yet.</p>
        )}
      </section>

      {/* Articles Section */}
      <section>
        <h2 className="text-xl font-semibold text-white mb-4">
          Articles ({articleFiles.length})
        </h2>
        {articleFiles.length > 0 ? (
          <div className="space-y-3">
            {articleFiles.map((file) => (
              <Link
                key={file}
                href={`/topics/${slug}/articles/${file.replace(".md", "")}`}
                className="block p-4 rounded-lg border border-gray-800 bg-gray-900 hover:border-blue-500 hover:bg-gray-800 transition-all"
              >
                <h3 className="font-medium text-white">
                  {file
                    .replace(".md", "")
                    .replace(/[-_]/g, " ")
                    .replace(/\b\w/g, (c) => c.toUpperCase())}
                </h3>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No articles yet.</p>
        )}
      </section>
    </div>
  );
}
