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
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-secondary/80" />

      <div className="relative z-10 container-site section-padding w-full">
        <div className="max-w-3xl">
          <div className="inline-block bg-primary px-4 py-1.5 rounded-sm mb-6">
            <span className="text-primary-foreground text-sm font-semibold tracking-wider uppercase">
              Inteligência em suprimentos
            </span>
          </div>

          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-secondary-foreground leading-none mb-4">
            Amarelão
          </h1>

          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-primary leading-tight mb-6">
            Seu braço de confiança em materiais de construção e suprimentos estratégicos
          </h2>

          <p className="text-secondary-foreground/70 text-base md:text-lg max-w-xl mb-10 leading-relaxed">
            A certeza da entrega, a parceria da confiança. Revenda estratégica multimarcas com atendimento exclusivo e personalizado para o seu negócio.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="https://wa.me/5521964617650"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-primary-foreground px-8 py-4 rounded-md font-semibold text-base hover:bg-gold-dark transition-colors text-center"
            >
              Solicitar orçamento
            </a>
            <a
              href="#sobre"
              className="border-2 border-secondary-foreground/30 text-secondary-foreground px-8 py-4 rounded-md font-semibold text-base hover:bg-secondary-foreground/10 transition-colors text-center"
            >
              Conheça a empresa
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
