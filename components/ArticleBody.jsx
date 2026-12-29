import Link from 'next/link';

const INLINE = /\*\*([^*]+)\*\*|\[([^\]]+)\]\((\/[^)]*)\)/g;

function renderInline(text) {
  const parts = [];
  let last = 0;
  for (const match of text.matchAll(INLINE)) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    parts.push(
      match[1] ? (
        <strong key={match.index} className="text-white font-semibold">{match[1]}</strong>
      ) : (
        <Link key={match.index} href={match[3]} className="text-[#F5C542] underline hover:text-white transition">{match[2]}</Link>
      )
    );
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

/** Renders the small Markdown subset used by blog posts: ### headings, "- " lists, **bold**, and internal links. */
export default function ArticleBody({ content }) {
  return content.trim().split(/\n{2,}/).map((block, index) => {
    if (block.startsWith('### ')) {
      return (
        <h2 key={index} className="text-xl sm:text-2xl font-bold font-serif text-white pt-4">{block.slice(4)}</h2>
      );
    }
    if (block.startsWith('- ')) {
      return (
        <ul key={index} className="list-disc pl-5 space-y-2">
          {block.split('\n').map((item) => (
            <li key={item}>{renderInline(item.replace(/^- /, ''))}</li>
          ))}
        </ul>
      );
    }
    return <p key={index}>{renderInline(block)}</p>;
  });
}
