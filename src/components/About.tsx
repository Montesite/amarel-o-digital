import { Target, Eye, Heart } from "lucide-react";
import aboutBg from "@/assets/about-bg.jpg";
import ScrollReveal from "./ScrollReveal";

const About = () => {
  return (
    <section
      id="sobre"
      className="section-padding relative"
      style={{
        backgroundImage: `url(${aboutBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <style>{`
        @media (min-width: 768px) {
          #sobre { background-attachment: fixed; }
        }
      `}</style>

      <div className="absolute inset-0 bg-background/90" />

      <div className="container-site relative z-10">
        <ScrollReveal>
          <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-16">
            <span className="text-primary font-semibold text-xs sm:text-sm tracking-wider uppercase">Quem somos</span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-foreground mt-2 sm:mt-3 mb-4 sm:mb-6">
              Amarelão: onde a sua lista de compras vira solução.
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base md:text-lg leading-relaxed">
              O Amarelão é o parceiro que resolve a lista de compras da sua empresa. Atuamos como um braço direito
              para setores de compras e manutenção, cuidando de tudo: desde o material de construção básico até
              equipamentos técnicos e mobiliário. Se a sua operação precisa de um item, nós encontramos o fornecedor,
              negociamos o melhor custo e garantimos a entrega.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="max-w-3xl mx-auto mb-10 sm:mb-16">
            <div className="border-l-4 border-primary rounded-r-lg p-4 sm:p-5 glow-gold bg-[#ffbf00]">
              <p className="text-foreground text-sm sm:text-base md:text-lg leading-relaxed font-semibold italic">
                "O Amarelão nasceu em 2020 como uma loja física de material de construção. No dia a dia, percebemos
                que nossos clientes — como shoppings, escolas e empresas de engenharia — precisavam de algo mais do
                que um balcão de vendas: precisavam de um parceiro que corresse atrás do que fosse necessário para a
                operação não parar."
              </p>
            </div>
            <p className="text-muted-foreground text-sm sm:text-base md:text-lg leading-relaxed mt-4 sm:mt-6 text-center">
              Hoje, evoluímos. Deixamos de ser apenas uma loja para ser o braço direito do seu setor de compras e manutenção.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {[
            {
              icon: Target,
              title: "Missão",
              text: "Simplificar a aquisição de materiais com inteligência, agilidade e confiança, sendo o braço estratégico de nossos parceiros."
            },
            {
              icon: Eye,
              title: "Visão",
              text: "Ser referência em inteligência de suprimentos, reconhecidos pela precisão operacional e excelência no atendimento personalizado."
            },
            {
              icon: Heart,
              title: "Valores",
              text: "Transparência radical nas negociações, rigor com prazos e compromisso com o sucesso operacional do cliente."
            }
          ].map((item, index) => (
            <ScrollReveal key={item.title} delay={index * 0.15} direction={index === 0 ? "left" : index === 2 ? "right" : "up"}>
              <div className="bg-muted/50 backdrop-blur-sm border border-border rounded-lg p-6 sm:p-8 text-center hover-lift group h-full">
                <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 bg-primary/10 rounded-lg mb-4 sm:mb-5 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                  <item.icon className="w-6 h-6 sm:w-7 sm:h-7 text-primary" strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-xl sm:text-2xl text-foreground mb-2 sm:mb-3">{item.title}</h3>
                <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">{item.text}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
