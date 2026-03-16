import historyBg from "@/assets/history-bg.jpg";
import ScrollReveal from "./ScrollReveal";
import AnimatedCounter from "./AnimatedCounter";

const History = () => {
  return (
    <section
      id="historia"
      className="section-padding relative"
      style={{
        backgroundImage: `url(${historyBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <style>{`
        @media (min-width: 768px) {
          #historia { background-attachment: fixed; }
        }
      `}</style>

      <div className="absolute inset-0 bg-background/90" />

      <div className="container-site relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 xl:gap-20 items-center">
          <div>
            <ScrollReveal direction="left">
              <span className="text-primary font-semibold text-xs sm:text-sm tracking-wider uppercase">
                Como trabalhamos
              </span>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-foreground mt-2 sm:mt-3 mb-6 sm:mb-8">
                Atendimento focado em quem é parceiro
              </h2>
            </ScrollReveal>

            <ScrollReveal direction="left" delay={0.2}>
              <div className="space-y-4 sm:space-y-5 text-muted-foreground text-sm sm:text-base leading-relaxed">
                <p>
                  Para manter esse nível de dedicação e rapidez, nosso atendimento é focado em quem já é
                  parceiro da casa e em novos clientes que chegam por indicação.
                </p>
                <p>
                  Se você foi indicado ao Amarelão, sabe que aqui o contato é direto, sem burocracia e com
                  feedback constante. Se você tem uma lista de materiais na mão e precisa de alguém que
                  resolva, você está no lugar certo.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.4}>
              <div className="grid grid-cols-3 gap-3 sm:gap-6 mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-border">
                <div className="text-center">
                  <div className="font-display text-2xl sm:text-3xl md:text-4xl text-primary">
                    <AnimatedCounter target={5} suffix="+" />
                  </div>
                  <p className="text-muted-foreground text-[10px] sm:text-xs mt-1">Anos de mercado</p>
                </div>
                <div className="text-center">
                  <div className="font-display text-2xl sm:text-3xl md:text-4xl text-primary">
                    <AnimatedCounter target={100} suffix="+" />
                  </div>
                  <p className="text-muted-foreground text-[10px] sm:text-xs mt-1">Parceiros atendidos</p>
                </div>
                <div className="text-center">
                  <div className="font-display text-2xl sm:text-3xl md:text-4xl text-primary">
                    <AnimatedCounter target={1000} suffix="+" />
                  </div>
                  <p className="text-muted-foreground text-[10px] sm:text-xs mt-1">Pedidos entregues</p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal direction="right" delay={0.3}>
            <div className="relative">
              <div className="bg-secondary/80 backdrop-blur-sm rounded-lg p-6 sm:p-8 md:p-10 lg:p-14 glow-gold">
                <div className="space-y-6 sm:space-y-8">
                  {[
                    { year: "2020", text: "Fundação como loja física de material de construção" },
                    { year: "2021", text: "Expansão da base de clientes e parceiros estratégicos" },
                    { year: "2022", text: "Evolução para braço direito de setores de compras" },
                    { year: "Hoje", text: "Referência em solução completa de suprimentos" },
                  ].map((item, index) => (
                    <ScrollReveal key={index} delay={index * 0.15} direction="right">
                      <div className="flex gap-3 sm:gap-5 group hover:translate-x-1 sm:hover:translate-x-2 transition-transform duration-300 relative">
                        <div className="flex-shrink-0">
                          <div className="w-3 h-3 rounded-full bg-primary pulse-glow absolute -left-1.5 top-2" />
                          <span className="font-display text-xl sm:text-2xl text-primary ml-4">{item.year}</span>
                        </div>
                        <div className="pt-1">
                          <div className="w-6 sm:w-8 h-px bg-primary/40 mb-2 sm:mb-3 group-hover:w-10 sm:group-hover:w-12 group-hover:bg-primary transition-all duration-300" />
                          <p className="text-secondary-foreground/70 text-xs sm:text-sm">{item.text}</p>
                        </div>
                      </div>
                    </ScrollReveal>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default History;
