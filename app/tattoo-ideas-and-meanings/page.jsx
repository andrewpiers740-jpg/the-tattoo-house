import PageGuide from '@/components/PageGuide';
import FaqSection from '@/components/FaqSection';
import { PAGE_FAQS } from '@/src/data/pageFaqs';
import Link from 'next/link';
import { SITE } from '@/src/config/site';
import { BLOG_POSTS } from '@/src/data/blogPosts';
import { buildMetadata } from '@/lib/seo';
import { BookOpen, Calendar, User, ArrowRight } from 'lucide-react';
import PageBackdrop from '@/components/PageBackdrop';
import Image from 'next/image';

export const metadata = buildMetadata({
  title: 'Tattoo Ideas and Meanings | The Tattoo House Blog',
  description:
    'Explore tattoo ideas and meanings, first tattoo advice, aftercare and style guides from the artists at The Tattoo House. Save ideas, then book.',
  path: '/tattoo-ideas-and-meanings/',
});

export default function BlogIndexPage() {
  return (
    <div className="relative isolate bg-[#0B0C10] text-white min-h-screen py-16 px-4 sm:px-6 lg:px-8 selection:bg-[#F5C542] selection:text-black">
      <PageBackdrop src="/images/tattoo-ideas-and-meanings-open-book.webp" alt="Open book, for a library of tattoo ideas and meanings" />
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#F5C542]/10 border border-[#F5C542]/30 px-3.5 py-1.5 rounded-full text-[#F5C542] text-xs font-bold uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5" />
            <span>STUDIO EDITORIAL & GUIDES</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black uppercase font-serif tracking-tight text-white">
            Tattoo Ideas and Meanings: The Tattoo House Blog
          </h1>
          <p className="text-[#9CA3AF] text-sm sm:text-base leading-relaxed">Find tattoo ideas and meanings, first tattoo advice, aftercare timelines and style comparisons, written with the artists at {SITE.name}.</p>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {BLOG_POSTS.map((post) => (
            <article key={post.slug} className="bg-[#12141A] border border-white/10 rounded-2xl p-8 overflow-hidden flex flex-col shadow-xl hover:border-[#F5C542]/50 transition duration-300">
              <Link href={`/blog/${post.slug}/`} tabIndex={-1} aria-hidden="true" className="relative block aspect-[16/9] -mx-8 -mt-8 mb-6 bg-black">
                <Image src={post.image} alt="" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
              </Link>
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

              <div className="pt-8 mt-auto">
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
      <PageGuide path="/tattoo-ideas-and-meanings/" />
      <FaqSection breadcrumb="Blog" path="/tattoo-ideas-and-meanings/" {...PAGE_FAQS['/tattoo-ideas-and-meanings/']} />
    </div>
  );
}
