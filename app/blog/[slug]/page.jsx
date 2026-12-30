import PageGuide from '@/components/PageGuide';
import FaqSection from '@/components/FaqSection';
import { BLOG_FAQS, CONTENT_UPDATED } from '@/src/data/pageFaqs';
import { notFound } from 'next/navigation';
import ArticleBody from '@/components/ArticleBody';
import Link from 'next/link';
import { SITE } from '@/src/config/site';
import { BLOG_POSTS } from '@/src/data/blogPosts';
import { buildMetadata, SITE_URL } from '@/lib/seo';
import { Calendar, User, ArrowLeft, Calendar as CalendarIcon } from 'lucide-react';
import Image from 'next/image';

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return buildMetadata({
      title: 'Article Not Found | The Tattoo House',
      description: 'The requested article could not be found at The Tattoo House.',
      path: `/blog/${slug}/`,
      noIndex: true,
    });
  }

  const description =
    post.excerpt.length > 158 ? `${post.excerpt.slice(0, 155).trim()}...` : post.excerpt;

  return buildMetadata({
    title: post.seoTitle,
    description,
    path: `/blog/${post.slug}/`,
    type: 'article',
  });
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": post.title,
    "description": post.excerpt,
    "image": `${SITE_URL}${post.image}`,
    "author": {
      "@type": post.author === SITE.name ? "Organization" : "Person",
      "name": post.author
    },
    "publisher": {
      "@type": "Organization",
      "name": SITE.name,
      "logo": {
        "@type": "ImageObject",
        "url": `${SITE_URL}${SITE.logo}`
      }
    },
    "datePublished": new Date(`${post.date} UTC`).toISOString().slice(0, 10),
    "dateModified": CONTENT_UPDATED,
    "mainEntityOfPage": `${SITE_URL}/blog/${post.slug}/`
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": `${SITE_URL}/`
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Blog",
        "item": `${SITE_URL}/tattoo-ideas-and-meanings/`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": post.title,
        "item": `${SITE_URL}/blog/${post.slug}/`
      }
    ]
  };

  return (
    <div className="bg-[#0B0C10] text-white min-h-screen py-16 px-4 sm:px-6 lg:px-8 selection:bg-[#F5C542] selection:text-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="max-w-4xl mx-auto space-y-10">
        
        {/* Back Link */}
        <div>
          <Link href="/tattoo-ideas-and-meanings/" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F5C542] hover:underline">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Editorial Blog</span>
          </Link>
        </div>

        {/* Article Header */}
        <div className="space-y-4 border-b border-white/10 pb-8">
          <div className="flex flex-wrap items-center gap-4 text-xs text-[#9CA3AF]">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#F5C542]" />
              {post.date}
            </span>
            <span className="flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-[#F5C542]" />
              {post.author}
            </span>
            <span className="bg-[#F5C542]/10 text-[#F5C542] font-semibold px-2.5 py-1 rounded-md text-[10px]">
              {post.readTime}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black uppercase font-serif tracking-tight text-white leading-tight">
            {post.title}
          </h1>
        </div>

        <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-white/10 bg-black">
          <Image src={post.image} alt={post.imageAlt} fill priority sizes="(max-width: 896px) 100vw, 896px" className="object-cover" />
        </div>
        {post.imageCredit && (
          <p className="!mt-3 text-xs text-zinc-400">Reference photo: {post.imageCredit} / Unsplash</p>
        )}

        {/* Article Body */}
        <div className="bg-[#12141A] border border-white/10 rounded-2xl p-8 sm:p-12 shadow-2xl space-y-6 text-sm sm:text-base text-[#9CA3AF] leading-relaxed">
          <div className="space-y-4">
            <ArticleBody content={post.content} />
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-wrap gap-4">
            <Link 
              href="/tattoo-near-me/" 
              className="bg-black/60 border border-white/10 text-white hover:border-[#F5C542] px-4 py-2 rounded-lg text-xs font-bold uppercase"
            >
              Explore Tattoo Services →
            </Link>
            <Link 
              href="/piercing-studio-near-me/" 
              className="bg-black/60 border border-white/10 text-white hover:border-[#F5C542] px-4 py-2 rounded-lg text-xs font-bold uppercase"
            >
              Explore Piercing Services →
            </Link>
            <Link 
              href="/tattoo-aftercare/" 
              className="bg-black/60 border border-white/10 text-white hover:border-[#F5C542] px-4 py-2 rounded-lg text-xs font-bold uppercase"
            >
              Read Aftercare Guide →
            </Link>
          </div>
        </div>

        {/* Booking CTA Box */}
        <div className="bg-[#12141A] border border-[#F5C542]/30 rounded-2xl p-8 text-center space-y-4 shadow-xl">
          <h2 className="text-xl font-bold uppercase font-serif text-white">Ready to Book Your Session?</h2>
          <p className="text-xs text-[#9CA3AF]">Strictly appointment-only. $300 AUD deposit required to secure your appointment.</p>
          <Link 
            href="/book-tattoo-studio-near-me/"
            className="inline-flex items-center gap-2 bg-[#F5C542] hover:bg-[#e0b238] text-black font-extrabold px-6 py-3 rounded-xl text-xs uppercase tracking-wider transition"
          >
            <CalendarIcon className="w-4 h-4" />
            <span>Book Appointment Now</span>
          </Link>
        </div>

      </div>
      <PageGuide path={`/blog/${post.slug}/`} />
      <FaqSection path={`/blog/${post.slug}/`} title="Your Questions, Answered" items={post.faqs ?? BLOG_FAQS[post.slug]} webPage={false} />
    </div>
  );
}
