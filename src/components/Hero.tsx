import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section
      id="inicio"
      className="relative min-h-[80vh] sm:min-h-[85vh] md:min-h-[90vh] flex items-center pt-16 md:pt-20"
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <style>{`
        @media (min-width: 768px) {
          #inicio { background-attachment: fixed; }
        }
      `}</style>

      <div className="absolute inset-0 bg-secondary/80" />

      <div className="relative z-10 container-site section-padding w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-block bg-primary px-3 sm:px-4 py-1 sm:py-1.5 rounded-sm mb-4 sm:mb-6"
          >
            <span className="text-primary-foreground text-xs sm:text-sm font-semibold tracking-wider uppercase">
              Seu parceiro estratégico
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-secondary-foreground leading-none mb-3 sm:mb-4"
          >
            <span className="gold-shimmer">Amarelão</span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="font-display text-xl sm:text-2xl md:text-3xl lg:text-4xl text-primary leading-tight mb-4 sm:mb-6"
          >
            Materiais de construção, eletro, móveis e tudo o que sua operação precisar.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="text-secondary-foreground/80 text-sm sm:text-base md:text-lg max-w-xl mb-3 sm:mb-4 leading-relaxed font-medium"
          >
            O parceiro que resolve sua lista de compras, da emergência ao planejado.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="text-secondary-foreground/70 text-sm sm:text-base md:text-lg max-w-xl mb-8 sm:mb-10 leading-relaxed"
          >
            A certeza da entrega, a parceria da confiança. Compre com atendimento exclusivo e personalizado para o seu negócio.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8 }}
          >
            <a
              href="#sobre"
              className="inline-block bg-primary text-primary-foreground px-6 sm:px-8 py-3 sm:py-4 rounded-md font-semibold text-sm sm:text-base hover:bg-gold-dark hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 text-center w-full sm:w-auto"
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
