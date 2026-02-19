import historyBg from "@/assets/history-bg.jpg";
import deliveryImg from "@/assets/delivery.jpg";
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
                Nossa trajetória
              </span>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-foreground mt-2 sm:mt-3 mb-6 sm:mb-8">
                Nossa história
              </h2>
            </ScrollReveal>

            <ScrollReveal direction="left" delay={0.2}>
              <div className="space-y-4 sm:space-y-5 text-muted-foreground text-sm sm:text-base leading-relaxed">
                <p>
                  O Amarelão nasceu em 2020, em um dos cenários mais desafiadores das últimas décadas.
                  Fundado por três amigos com o desejo de empreender no setor de construção, o negócio
                  iniciou suas atividades com uma unidade física.
                </p>
                <p>
                  No entanto, o convívio diário com as necessidades reais de nossos clientes revelou uma
                  oportunidade maior. Percebemos que nossos parceiros mais estratégicos não buscavam apenas
                  um balcão de vendas; eles precisavam de uma curadoria técnica, agilidade logística e um
                  parceiro que resolvesse demandas complexas de ponta a ponta.
                </p>
                <p>
                  Com base nessa percepção, evoluímos. Deixamos o modelo de varejo tradicional para nos
                  tornarmos uma operação focada em <strong className="text-foreground">Inteligência de Suprimentos</strong>.
                  Hoje, o Amarelão é o resultado dessa evolução: uma estrutura enxuta, eficiente e
                  totalmente voltada para o sucesso de nossos parceiros.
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

          <div className="space-y-8 lg:space-y-10">
            {/* Delivery image */}
            <ScrollReveal direction="right" delay={0.2}>
              <div className="relative overflow-hidden rounded-lg shadow-xl group">
                <img
                  src={deliveryImg}
                  alt="Entrega de materiais de construção"
                  className="w-full h-48 sm:h-56 md:h-64 object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/70 to-transparent" />
                <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6">
                  <span className="bg-primary text-primary-foreground px-3 py-1 rounded-sm text-xs sm:text-sm font-semibold">
                    Logística ágil
                  </span>
                </div>
              </div>
            </ScrollReveal>

            {/* Timeline */}
            <ScrollReveal direction="right" delay={0.3}>
              <div className="bg-secondary/80 backdrop-blur-sm rounded-lg p-6 sm:p-8 md:p-10 glow-gold">
                <div className="space-y-6 sm:space-y-8">
                  {[
                    { year: "2020", text: "Fundação da empresa durante a pandemia" },
                    { year: "2021", text: "Expansão da base de clientes e parceiros" },
                    { year: "2022", text: "Transição para inteligência em suprimentos" },
                    { year: "Hoje", text: "Referência em revenda estratégica multimarcas" },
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
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default History;
