import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section
      id="inicio"
      className="relative min-h-[90vh] flex items-center pt-20"
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="absolute inset-0 bg-secondary/80" />

      <div className="relative z-10 container-site section-padding w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-block bg-primary px-4 py-1.5 rounded-sm mb-6"
          >
            <span className="text-primary-foreground text-sm font-semibold tracking-wider uppercase">
              Inteligência em suprimentos
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-secondary-foreground leading-none mb-4"
          >
            <span className="gold-shimmer">Amarelão</span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="font-display text-2xl sm:text-3xl md:text-4xl text-primary leading-tight mb-6"
          >
            Seu braço de confiança em materiais de construção e suprimentos estratégicos
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="text-secondary-foreground/70 text-base md:text-lg max-w-xl mb-10 leading-relaxed"
          >
            A certeza da entrega, a parceria da confiança. Revenda estratégica multimarcas com atendimento exclusivo e personalizado para o seu negócio.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#sobre"
              className="bg-primary text-primary-foreground px-8 py-4 rounded-md font-semibold text-base hover:bg-gold-dark hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 text-center"
            >
              Conheça a empresa
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
