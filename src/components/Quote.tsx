import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

import { quote } from "@/lib/content";

const words = quote.text.split(" ");

export function Quote() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [48, -48]);

  return (
    <section ref={ref} aria-label="Quote" className="relative overflow-hidden bg-ink py-28 text-surface sm:py-40">
      <div className="container-page relative">
        <motion.span
          aria-hidden="true"
          className="absolute -top-16 left-[clamp(1.25rem,4vw,3rem)] select-none font-serif text-[14rem] leading-none text-brand will-change-transform sm:-top-24 sm:text-[20rem]"
          style={{ y }}
        >
          “
        </motion.span>
        <figure className="relative mx-auto max-w-5xl pt-20 sm:pt-28">
          <motion.blockquote
            aria-label={quote.text}
            className="text-[clamp(2rem,5.5vw,4.5rem)] font-semibold leading-[1.08] tracking-tight"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.5 }}
            variants={{ show: { transition: { staggerChildren: 0.03 } } }}
          >
            {words.map((word, i) => (
              <motion.span
                key={i}
                aria-hidden="true"
                className="inline-block"
                variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.6 } } }}
              >
                {word}&nbsp;
              </motion.span>
            ))}
          </motion.blockquote>
          <figcaption className="mt-8 text-sm uppercase tracking-[0.15em] text-surface/70">— {quote.author}</figcaption>
        </figure>
      </div>
    </section>
  );
}
