import { motion } from "motion/react";

import { revealChild, revealParent, VIEWPORT } from "@/lib/motion";

export function SectionHeading({
  eyebrow,
  heading,
  intro,
  id,
}: {
  eyebrow: string;
  heading: string;
  intro?: string;
  id: string;
}) {
  return (
    <motion.div initial="hidden" whileInView="show" viewport={VIEWPORT} variants={revealParent} className="max-w-3xl">
      <motion.p variants={revealChild} className="eyebrow">
        {eyebrow}
      </motion.p>
      <motion.h2 variants={revealChild} id={id} className="text-h2 mt-4">
        {heading}
      </motion.h2>
      {intro ? (
        <motion.p variants={revealChild} className="mt-5 text-lg text-muted-foreground">
          {intro}
        </motion.p>
      ) : null}
    </motion.div>
  );
}
