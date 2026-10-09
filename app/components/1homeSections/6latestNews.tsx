"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

type NewsItem = {
  title: string;
  desc: string;
  detail: string;
  imageUrl?: string;
  brochureUrl?: string;
};

export default function LatestNews() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [selectedNews, setSelectedNews] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/news")
      .then((res) => res.json())
      .then((data) => {
        const parsed = data.map((item: any) => {
          try {
            const parsed = JSON.parse(item.detail);
            return {
              ...item,
              detail: parsed.detail || item.detail,
              imageUrl: parsed.imageUrl || null,
              brochureUrl: parsed.brochureUrl || null,
            };
          } catch {
            return { ...item, imageUrl: null, brochureUrl: null };
          }
        });
        setNews(parsed);
      })
      .catch((err) => console.error("Failed to load news:", err));
  }, []);

  return (
    <section id="news" className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-primary mb-14 md:mb-20">
          Latest News &amp; Events
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {news.map((item, idx) => (
            <motion.div
              key={idx}
              className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-gray-100 transition-shadow duration-300 cursor-pointer"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.15,
                ease: [0.2, 0.8, 0.2, 1],
              }}
              viewport={{ once: true, amount: 0.3 }}
              onClick={() => setSelectedNews(idx)}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
                {item.imageUrl ? (
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-300 text-sm">
                    No image
                  </div>
                )}

                {/* Desktop hover overlay */}
                <div className="hidden md:flex absolute inset-0 items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-white text-sm font-medium tracking-wide border border-white/70 rounded-full px-5 py-2">
                    View Details
                  </span>
                </div>

                {/* Mobile always-visible hint */}
                <div className="md:hidden absolute bottom-3 left-1/2 -translate-x-1/2">
                  <span className="bg-black/60 text-white text-xs font-medium tracking-wide rounded-full px-4 py-1.5">
                    View Details
                  </span>
                </div>
              </div>

              <div className="p-6 md:p-7 flex-grow">
                <h3 className="text-lg md:text-xl font-semibold text-primary leading-snug line-clamp-2">
                  {item.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedNews !== null && news[selectedNews] && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedNews(null)}
          >
            <motion.div
              className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full relative max-h-[90vh] overflow-y-auto"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedNews(null)}
                className="absolute top-4 right-4 text-white bg-black/40 hover:bg-black/60 rounded-full w-9 h-9 flex items-center justify-center text-xl font-bold z-10 transition-colors"
                aria-label="Close"
              >
                &times;
              </button>

              {news[selectedNews].imageUrl && (
                <div className="aspect-[16/9] w-full overflow-hidden rounded-t-2xl bg-gray-100">
                  <img
                    src={news[selectedNews].imageUrl}
                    alt={news[selectedNews].title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className="p-6 md:p-10">
                <h3 className="text-2xl md:text-3xl font-semibold text-primary mb-5 leading-snug">
                  {news[selectedNews].title}
                </h3>
                <p className="text-gray-700 text-base md:text-lg leading-relaxed whitespace-pre-line">
                  {news[selectedNews].detail}
                </p>

                {news[selectedNews].brochureUrl && (
                  <a
                    href={news[selectedNews].brochureUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-8 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                    download
                  >
                    📄 Download Brochure
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
