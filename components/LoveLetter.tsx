"use client";

import { motion } from "framer-motion";

const paragraphs = [
  "Hoje faz um mês que vi de perto a pessoa mais incrível do mundo.",
  "Faz 1 mês que encostei nos lábios da mulher mais linda, inteligente e gentil que eu já conheci e desde então não há 1 minuto sequer sem que você, amor, apareça na minha mente.",
  "Você é o amor da minha vida e faz eu me apaixonar cada vez mais todos os dias.",
  "Muito obrigado, princesa, por cada beijo, cada risada e cada segundo que passamos juntos e que eles sejam só o começo da nossa vida juntos, seja só o começo da história que vamos contar quando estivermos velhinhos e nos perguntarem como nos conhecemos.",
  "Eu te amo mil milhões, hoje, amanhã e sempre."
];

export default function LoveLetter() {
  return (
    <div className="relative bg-yellowPastel rounded-[40px] shadow-2xl p-8 md:p-14 space-y-10">
      {paragraphs.map((text, i) => (
        <motion.p
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-lg md:text-xl leading-relaxed"
        >
          {text}
        </motion.p>
      ))}

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-right text-pinkSoft font-semibold text-xl"
      >
        — Pedro 💕
      </motion.p>
    </div>
  );
}
