"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { portfolioQuotes } from "@/data/quotes";
import { RevealSection } from "@/components/motion-wrappers";

const EASE = [0.22, 1, 0.36, 1] as const;

export function QuoteSection() {
  const [activeQuote, setActiveQuote] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveQuote((current) => (current + 1) % portfolioQuotes.length);
    }, 7000);

    return () => window.clearInterval(interval);
  }, []);

  const quote = portfolioQuotes[activeQuote];

  return (
    <RevealSection className="quote-section section-wrap">
      <figure className="portfolio-quote">
        <span className="quote-mark" aria-hidden="true">“</span>
        <AnimatePresence mode="wait">
          <motion.blockquote
            key={quote.text}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            {quote.text}
          </motion.blockquote>
        </AnimatePresence>
        <AnimatePresence mode="wait">
          <motion.figcaption
            key={quote.author}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <span aria-hidden="true">”</span>
            <cite>— {quote.author}</cite>
          </motion.figcaption>
        </AnimatePresence>
      </figure>
    </RevealSection>
  );
}
