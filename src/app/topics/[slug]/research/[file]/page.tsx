import fs from "fs";
import path from "path";
import Link from "next/link";
import Markdown from "react-markdown";

interface PageProps {
  params: Promise<{ slug: string; file: string }>;
}

export default async function ResearchFilePage({ params }: PageProps) {
  const { slug, file } = await params;
  const filePath = path.join(
    process.cwd(),
    "content",
    "topics",
    slug,
    "research",
    `${file}.md`
  );

  const topicName = slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  const fileName = file
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());

  let content = "";
  if (fs.existsSync(filePath)) {
    content = fs.readFileSync(filePath, "utf-8");
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <Link
          href={`/topics/${slug}`}
          className="text-sm text-gray-500 hover:text-gray-300 mb-2 inline-block"
        >
          &larr; Back to {topicName}
        </Link>
        <h1 className="text-3xl font-bold text-white">{fileName}</h1>
      </div>

      <article className="prose prose-invert prose-gray max-w-none prose-headings:text-white prose-p:text-gray-300 prose-a:text-blue-400 prose-strong:text-white prose-li:text-gray-300">
        <Markdown>{content}</Markdown>
      </article>
    </div>
  );
}
