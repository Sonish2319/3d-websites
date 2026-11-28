import React from "react";
import Image from "next/image";
import Link from "next/link";
import { BookOpen, Calendar, ArrowRight } from "lucide-react";

export const metadata = {
  title: "The Himalayan Journal | MUSTANG Nepal Himalaya",
  description: "Dispatches, harvest notes, and viticultural chronicles from the Mustang valley in Nepal.",
};

const ARTICLES = [
  {
    title: "The 2023 Alpine Harvest: Concentrated Sunlight and Arid Winds",
    date: "October 2023",
    category: "Vintage Report",
    readTime: "4 min read",
    excerpt:
      "A dry, pristine autumn in Kagbeni yielded exceptional cluster concentration. Review the climatic conditions that shaped this year's signature reserve.",
    image: "/images/hero/mustang-lifestyle.jpg",
  },
  {
    title: "Understanding the Rain Shadow: Why Grapes Thrive Behind the Annapurnas",
    date: "July 2023",
    category: "Terroir Study",
    readTime: "6 min read",
    excerpt:
      "How eight-thousand-meter mountains block the monsoon rains, creating an unexpected high-altitude viticultural haven in trans-Himalayan Nepal.",
    image: "/images/hero/poster.webp",
  },
  {
    title: "French Oak Meets Himalayan Stone: The Aging of Mustang Wine",
    date: "March 2023",
    category: "Cellar Diary",
    readTime: "5 min read",
    excerpt:
      "Inside the subterranean cellars of Marpha, where ancient river limestone creates a naturally climate-controlled sanctuary for barrique maturation.",
    image: "/images/hero/mustang-lifestyle.jpg",
  },
];

export default function JournalPage() {
  return (
    <div className="w-full bg-mustang-950 text-mustang-cream-100 pt-36 pb-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-mustang-gold font-medium mb-3">
            <BookOpen size={14} />
            <span>Estate Chronicles</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl text-mustang-cream-50 font-normal tracking-wide">
            The Journal
          </h1>
          <p className="mt-6 text-sm sm:text-base text-mustang-cream-200/80 leading-relaxed font-light">
            Reflections, seasonal harvest notes, and photographic dispatches from our mountain vineyards
            and cellar in the high Himalayas.
          </p>
        </div>

        {/* Article Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ARTICLES.map((article, i) => (
            <article
              key={i}
              className="bg-mustang-900/60 border border-mustang-gold/20 rounded-2xl overflow-hidden shadow-xl flex flex-col justify-between group hover:border-mustang-gold/50 transition-colors"
            >
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-mustang-950">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-mustang-950 via-transparent to-transparent pointer-events-none" />
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between text-[10px] tracking-widest uppercase text-mustang-gold mb-3 font-mono">
                    <span>{article.category}</span>
                    <span>{article.date}</span>
                  </div>

                  <h2 className="font-serif text-xl text-mustang-cream-50 font-medium mb-3 group-hover:text-mustang-gold transition-colors">
                    {article.title}
                  </h2>

                  <p className="text-xs text-mustang-cream-300 leading-relaxed font-light">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0">
                <span className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-mustang-gold font-medium group-hover:translate-x-1 transition-transform">
                  <span>Read Dispatch</span>
                  <ArrowRight size={14} />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
