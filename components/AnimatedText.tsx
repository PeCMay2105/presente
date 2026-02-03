"use client";

import { motion } from "framer-motion";

export default function AnimatedText({ text }: { text: string }) {
  const lines = text.split(". ");

  return (
    <div className="space-y-6">
      {lines.map((line, index) => (
        <motion.p
          key={index}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: index * 0.2 }}
          viewport={{ once: true }}
          className="text-lg md:text-xl leading-relaxed"
        >
          {line.trim()}.
        </motion.p>
      ))}
    </div>
  );
}
