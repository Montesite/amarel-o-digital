import { Search, Zap, Truck, Handshake } from "lucide-react";
import differentialsBg from "@/assets/differentials-bg.jpg";
import ScrollReveal from "./ScrollReveal";

const differentials = [
  {
    icon: Search,
    title: "Busca especializada",
    description:
      "Você nos passa a demanda e nós acionamos nossa rede de fornecedores para encontrar exatamente o que você precisa.",
  },
  {
    icon: Zap,
    title: "Agilidade em emergências",
    description:
      'Somos conhecidos por "não falhar". Se um fornecedor te deixou na mão ou surgiu uma urgência na manutenção, nós entramos para resolver.',
  },
  {
    icon: Truck,
    title: "Logística eficiente",
    description:
      "Cuidamos para que o material chegue no prazo combinado, direto na sua obra ou empresa.",
  },
  {
    icon: Handshake,
    title: "Parceria e preço justo",
    description:
      "Trabalhamos com margens claras e flexibilidade no pagamento, buscando sempre cobrir orçamentos para viabilizar o seu negócio sem abrir mão da qualidade.",
  },
];

const Differentials = () => {
  return (
    <section
      id="diferenciais"
      className="section-padding relative"
      style={{
        backgroundImage: `url(${differentialsBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <style>{`
        @media (min-width: 768px) {
          #diferenciais { background-attachment: fixed; }
        }
      `}</style>

      <div className="absolute inset-0 bg-secondary/90" />

      <div className="container-site relative z-10">
        <ScrollReveal>
          <div className="text-center mb-4 sm:mb-6">
            <span className="text-primary font-semibold text-xs sm:text-sm tracking-wider uppercase">
              O que nós fazemos
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-secondary-foreground mt-2 sm:mt-3">
              Nós não focamos em um único tipo de produto, mas na sua necessidade.
            </h2>
          </div>
          <p className="text-secondary-foreground/70 text-sm sm:text-base md:text-lg text-center max-w-3xl mx-auto mb-10 sm:mb-16 leading-relaxed">
            Se você precisa de material bruto de construção, elétrica, hidráulica, móveis de escritório ou
            eletrodomésticos, nós cuidamos de tudo.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {differentials.map((item, index) => (
            <ScrollReveal key={index} delay={index * 0.1}>
              <div className="bg-navy-light/50 backdrop-blur-sm border border-secondary-foreground/10 rounded-lg p-5 sm:p-6 hover-lift hover:border-primary/40 transition-all group h-full">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 sm:mb-5 group-hover:bg-primary/20 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  <item.icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-lg sm:text-xl text-secondary-foreground mb-2 sm:mb-3">
                  {item.title}
                </h3>
                <p className="text-secondary-foreground/60 text-xs sm:text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Differentials;
