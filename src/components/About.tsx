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
        backgroundAttachment: "fixed"
      }}
    >
      <div className="absolute inset-0 bg-background/90" />

      <div className="container-site relative z-10">
        <ScrollReveal>
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-primary font-semibold text-sm tracking-wider uppercase">Quem somos</span>
            <h2 className="font-display text-4xl md:text-5xl text-foreground mt-3 mb-6">
              Sobre o Amarelão
            </h2>
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
              O Amarelão é uma empresa de inteligência em suprimentos e revenda estratégica multimarcas.
              Atuamos como um braço de confiança para departamentos de compras e manutenção, simplificando
              a aquisição de materiais — do operacional básico ao item técnico de difícil acesso.
            </p>
            <div className="mt-6 border-l-4 border-primary rounded-r-lg p-5 bg-primary/10 glow-gold">
              <p className="text-foreground text-base md:text-lg leading-relaxed font-semibold italic">
                "Nosso modelo é baseado em um ecossistema de confiança, atendendo exclusivamente clientes
                da base e novas parcerias via indicação."
              </p>
            </div>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8">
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
              <div className="bg-muted/50 backdrop-blur-sm border border-border rounded-lg p-8 text-center hover-lift group h-full">
                <div className="inline-flex items-center justify-center w-14 h-14 bg-primary/10 rounded-lg mb-5 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                  <item.icon className="w-7 h-7 text-primary" strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-2xl text-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.text}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
