import { Layers, ShieldCheck, Users, Truck } from "lucide-react";
import differentialsBg from "@/assets/differentials-bg.jpg";
import materialsImg from "@/assets/materials.jpg";
import ScrollReveal from "./ScrollReveal";

const differentials = [
  {
    icon: Layers,
    title: "Versatilidade estratégica",
    description:
      "Atendemos desde material de construção e elétrica até mobiliário e eletrodomésticos. Resolvemos a demanda focando na solução, independente da categoria do produto.",
  },
  {
    icon: ShieldCheck,
    title: 'Confiabilidade "erro zero"',
    description:
      "Fomos moldados pela precisão operacional. Nossa cultura permite que o gestor delegue a compra com a certeza da entrega, focando apenas em sua atividade principal.",
  },
  {
    icon: Users,
    title: "Atendimento private",
    description:
      "Oferecemos um relacionamento próximo e humanizado, com feedback em tempo real e agilidade que grandes distribuidores não conseguem praticar.",
  },
  {
    icon: Truck,
    title: "Agilidade logística",
    description:
      "Possuímos um fluxo operacional otimizado que reduz etapas burocráticas, garantindo que o material chegue ao destino com rapidez e em condições comerciais competitivas.",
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
          <div className="text-center mb-10 sm:mb-16">
            <span className="text-primary font-semibold text-xs sm:text-sm tracking-wider uppercase">
              Por que nos escolher
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-secondary-foreground mt-2 sm:mt-3">
              Nossos diferenciais
            </h2>
          </div>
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

        {/* Materials showcase image */}
        <ScrollReveal delay={0.3}>
          <div className="mt-10 sm:mt-14 grid sm:grid-cols-2 gap-4 sm:gap-6 items-center">
            <div className="overflow-hidden rounded-lg shadow-xl">
              <img
                src={materialsImg}
                alt="Materiais de construção diversos"
                className="w-full h-48 sm:h-56 md:h-64 object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="flex flex-col justify-center">
              <h3 className="font-display text-2xl sm:text-3xl text-secondary-foreground mb-3">
                Variedade que resolve
              </h3>
              <p className="text-secondary-foreground/60 text-sm sm:text-base leading-relaxed">
                De materiais básicos a itens técnicos especializados, nossa curadoria garante que você
                encontre exatamente o que precisa, sem complicação.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Differentials;
