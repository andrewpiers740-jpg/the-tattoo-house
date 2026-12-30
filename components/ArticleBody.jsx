import Link from 'next/link';
import Image from 'next/image';

const FIGURE = /^!\[([^\]]*)\]\((\/images\/[^\s)]+) "([^"]*)"\)$/;
const INLINE = /\*\*([^*]+)\*\*|\[([^\]]+)\]\((\/[^)]*|https:\/\/[^)]*)\)/g;

function renderInline(text) {
  const parts = [];
  let last = 0;
  for (const match of text.matchAll(INLINE)) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    parts.push(
      match[1] ? (
        <strong key={match.index} className="text-white font-semibold">{match[1]}</strong>
      ) : match[3].startsWith('https://') ? (
        <a key={match.index} href={match[3]} target="_blank" rel="noopener noreferrer" className="text-[#F5C542] underline hover:text-white transition">{match[2]}</a>
      ) : (
        <Link key={match.index} href={match[3]} className="text-[#F5C542] underline hover:text-white transition">{match[2]}</Link>
      )
    );
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

/** Renders the small Markdown subset used by blog posts: ### and #### headings, "- " and "1. " lists, **bold**, captioned images, and links. */
export default function ArticleBody({ content }) {
  return content.trim().split(/\n{2,}/).map((block, index) => {
    const figure = block.match(FIGURE);
    if (figure) {
      const [, alt, src, caption] = figure;
      // Client tattoo photos are portrait. Credited reference photos are landscape.
      const isPortrait = !caption?.includes('/ Unsplash');
      return (
        <figure key={index} className={`py-4 ${isPortrait ? 'max-w-md mx-auto' : ''}`}>
          <div className={`relative overflow-hidden rounded-xl bg-black ${isPortrait ? 'aspect-[4/5]' : 'aspect-[16/9]'}`}>
            <Image src={src} alt={alt} fill sizes={isPortrait ? '448px' : '(max-width: 896px) 100vw, 800px'} className="object-cover" />
          </div>
          <figcaption className="pt-2 text-xs text-zinc-400">{caption}</figcaption>
        </figure>
      );
    }
    if (block.startsWith('### ')) {
      return (
        <h2 key={index} className="text-xl sm:text-2xl font-bold font-serif text-white pt-4">{block.slice(4)}</h2>
      );
    }
    if (block.startsWith('#### ')) {
      return (
        <h3 key={index} className="text-base sm:text-lg font-bold text-white pt-2">{block.slice(5)}</h3>
      );
    }
    if (block.startsWith('1. ')) {
      return (
        <ol key={index} className="list-decimal pl-5 space-y-2">
          {block.split('\n').map((item) => (
            <li key={item}>{renderInline(item.replace(/^\d+\. /, ''))}</li>
          ))}
        </ol>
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
