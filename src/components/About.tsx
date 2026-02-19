import { Target, Eye, Heart } from "lucide-react";
import aboutBg from "@/assets/about-bg.jpg";
import partnershipImg from "@/assets/partnership.jpg";
import warehouseImg from "@/assets/warehouse.jpg";
import ScrollReveal from "./ScrollReveal";
import { motion } from "framer-motion";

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
        {/* Top: Text + Image side by side */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-center mb-12 sm:mb-16">
          <ScrollReveal direction="left">
            <div>
              <span className="text-primary font-semibold text-xs sm:text-sm tracking-wider uppercase">Quem somos</span>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-foreground mt-2 sm:mt-3 mb-4 sm:mb-6">
                Sobre o Amarelão
              </h2>
              <p className="text-muted-foreground text-sm sm:text-base md:text-lg leading-relaxed mb-4 sm:mb-6">
                O Amarelão é uma empresa de inteligência em suprimentos e revenda estratégica multimarcas.
                Atuamos como um braço de confiança para departamentos de compras e manutenção, simplificando
                a aquisição de materiais — do operacional básico ao item técnico de difícil acesso.
              </p>
              <div className="border-l-4 border-primary rounded-r-lg p-4 sm:p-5 glow-gold bg-primary/10">
                <p className="text-foreground text-sm sm:text-base leading-relaxed font-semibold italic">
                  "Nosso modelo é baseado em um ecossistema de confiança, atendendo exclusivamente clientes
                  da base e novas parcerias via indicação."
                </p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.2}>
            <div className="relative group">
              <div className="overflow-hidden rounded-lg shadow-xl">
                <motion.img
                  src={partnershipImg}
                  alt="Parceria e confiança no Amarelão"
                  className="w-full h-64 sm:h-72 md:h-80 lg:h-96 object-cover group-hover:scale-105 transition-transform duration-700"
                  whileHover={{ scale: 1.03 }}
                />
              </div>
              <div className="absolute -bottom-3 -right-3 sm:-bottom-4 sm:-right-4 w-20 h-20 sm:w-24 sm:h-24 bg-primary rounded-lg flex items-center justify-center shadow-lg">
                <span className="font-display text-2xl sm:text-3xl text-primary-foreground">5+</span>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Warehouse image banner */}
        <ScrollReveal delay={0.1}>
          <div className="relative overflow-hidden rounded-lg mb-12 sm:mb-16 shadow-xl">
            <img
              src={warehouseImg}
              alt="Armazém com materiais organizados"
              className="w-full h-40 sm:h-48 md:h-56 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-secondary/80 via-secondary/40 to-transparent flex items-center">
              <div className="p-6 sm:p-8 md:p-10">
                <h3 className="font-display text-xl sm:text-2xl md:text-3xl text-secondary-foreground mb-1 sm:mb-2">
                  Estrutura operacional
                </h3>
                <p className="text-secondary-foreground/70 text-xs sm:text-sm max-w-md">
                  Logística organizada e eficiente para atender suas demandas com agilidade.
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Mission/Vision/Values cards */}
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
