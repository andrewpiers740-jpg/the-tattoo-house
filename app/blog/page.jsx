import Link from 'next/link';
import { BLOG_POSTS, SITE } from '@/src/config/site';
import { buildMetadata } from '@/lib/seo';
import { BookOpen, Calendar, User, ArrowRight } from 'lucide-react';

export const metadata = buildMetadata({
  title: 'Tattoo & Piercing Journal & Guides | The Tattoo House',
  description:
    'Read expert tattoo preparation guides, aftercare timelines, style comparisons & mobile touring insights from The Tattoo House Bundaberg artists.',
  path: '/blog/',
});

export default function BlogIndexPage() {
  return (
    <div className="bg-[#0B0C10] text-white min-h-screen py-16 px-4 sm:px-6 lg:px-8 selection:bg-[#F5C542] selection:text-black">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#F5C542]/10 border border-[#F5C542]/30 px-3.5 py-1.5 rounded-full text-[#F5C542] text-xs font-bold uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5" />
            <span>STUDIO EDITORIAL & GUIDES</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black uppercase font-serif tracking-tight text-white">
            THE TATTOO HOUSE BLOG
          </h1>
          <p className="text-[#9CA3AF] text-sm sm:text-base leading-relaxed">
            Expert insights on tattoo preparation, mobile artist travel, aftercare timelines, and style comparisons from the master artists at {SITE.name}.
          </p>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {BLOG_POSTS.map((post) => (
            <article key={post.slug} className="bg-[#12141A] border border-white/10 rounded-2xl p-8 flex flex-col justify-between shadow-xl hover:border-[#F5C542]/50 transition duration-300">
              <div className="space-y-4">
                <div className="flex justify-between items-center text-xs text-[#9CA3AF]">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#F5C542]" />
                    {post.date}
                  </span>
                  <span className="bg-[#F5C542]/10 text-[#F5C542] font-semibold px-2.5 py-1 rounded-md text-[10px]">
                    {post.readTime}
                  </span>
                </div>

                <h2 className="text-2xl font-bold text-white font-serif tracking-wide hover:text-[#F5C542] transition">
                  <Link href={`/blog/${post.slug}/`}>{post.title}</Link>
                </h2>

                <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">{post.excerpt}</p>

                <div className="flex items-center gap-2 text-xs text-zinc-300 pt-2">
                  <User className="w-3.5 h-3.5 text-[#F5C542]" />
                  <span>By {post.author}</span>
                </div>
              </div>

              <div className="pt-8">
                <Link 
                  href={`/blog/${post.slug}/`}
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F5C542] hover:underline"
                >
                  <span>Read Full Article</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>

      </div>
    </div>
  );
}
