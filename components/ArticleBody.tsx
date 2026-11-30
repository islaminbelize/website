import ReactMarkdown, { type Components } from "react-markdown";
import rehypeRaw from "rehype-raw";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import PositionedImage from "@/components/PositionedImage";

// Turns an article's Markdown into the styled page content.
//
// Two conventions beyond plain Markdown:
//   - A link to YouTube becomes an embedded video player.
//   - An image can be floated by ending its address with #left or #right
//     (default is centered), and its "title" is shown as a caption:
//       ![Alt text](/cms/abc123/photo.jpg#left "Optional caption")

const components: Components = {
  p: ({ node, children }) => {
    const only = node?.children.length === 1 ? node.children[0] : null;
    if (only && only.type === "element" && only.tagName === "img") {
      return <>{children}</>;
    }
    return <p className="mb-6">{children}</p>;
  },
  h1: ({ children }) => (
    <h1 className="text-3xl font-bold mt-10 mb-6">{children}</h1>
  ),
  h2: ({ children }) => (
    <h2 className="text-2xl font-bold mt-8 mb-4">{children}</h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-xl font-bold mt-6 mb-3">{children}</h3>
  ),
  ul: ({ children }) => (
    <ul className="list-disc pl-6 mb-6 spacing-y-2">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="list-decimal pl-6 mb-6 spacing-y-2">{children}</ol>
  ),
  li: ({ children }) => <li className="pl-1">{children}</li>,
  blockquote: ({ children }) => (
    <blockquote className="border-l-4 border-teal-500 pl-4 italic my-6 text-gray-700 bg-gray-50 py-2 rounded-r">
      {children}
    </blockquote>
  ),
  a: ({ href = "", children }) => {
    if (href.includes("youtube.com") || href.includes("youtu.be")) {
      return <YouTubeEmbed url={href} />;
    }
    return (
      <a
        href={href}
        className="text-teal-600 hover:underline font-medium"
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    );
  },
  img: ({ src = "", alt, title }) => {
    const [url, hash] = String(src).split("#");
    const alignment =
      hash === "left" || hash === "right" ? hash : ("center" as const);
    return (
      <PositionedImage
        src={url}
        alt={alt || title || "Article Image"}
        caption={title || undefined}
        alignment={alignment}
      />
    );
  },
};

export default function ArticleBody({ markdown }: { markdown: string }) {
  return (
    <ReactMarkdown rehypePlugins={[rehypeRaw]} components={components}>
      {markdown}
    </ReactMarkdown>
  );
}
