import { Mail, Phone, MapPin, Clock } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const Contact = () => {
  return (
    <section id="contato" className="section-padding bg-muted/30">
      <div className="container-site">
        <ScrollReveal>
          <div className="text-center mb-10 sm:mb-16">
            <span className="text-primary font-semibold text-xs sm:text-sm tracking-wider uppercase">
              Fale conosco
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-foreground mt-2 sm:mt-3">
              Entre em contato
            </h2>
          </div>
        </ScrollReveal>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {[
              {
                icon: Phone,
                title: "Telefone / WhatsApp",
                value: "(21) 96461-7650",
                href: "https://wa.me/5521964617650",
                external: true,
              },
              {
                icon: Mail,
                title: "E-mail",
                value: "amarelaoconstrucao@gmail.com",
                href: "mailto:amarelaoconstrucao@gmail.com",
                external: false,
              },
              {
                icon: MapPin,
                title: "Endereço",
                value: "Trav. Pinto Teles, 17, apto 101 – Campinho, Rio de Janeiro",
                href: undefined,
                external: false,
              },
              {
                icon: Clock,
                title: "Horário de funcionamento",
                value: "Segunda a sábado, das 8h às 20h",
                href: undefined,
                external: false,
              },
            ].map((item, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
              <div
                className="bg-card border border-border rounded-lg p-4 sm:p-6 flex gap-3 sm:gap-4 items-start hover-glow hover-lift group h-full"
              >
                <div className="w-9 h-9 sm:w-11 sm:h-11 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                  <item.icon className="w-4 h-4 sm:w-5 sm:h-5 text-primary group-hover:rotate-12 transition-transform duration-300" strokeWidth={1.5} />
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold text-foreground text-xs sm:text-sm mb-1">{item.title}</h3>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      className="text-muted-foreground text-xs sm:text-sm hover:text-primary transition-colors break-all"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-muted-foreground text-xs sm:text-sm">{item.value}</p>
                  )}
                </div>
              </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-8 sm:mt-10 text-center">
            <a
              href="https://wa.me/5521964617650"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 sm:px-8 py-3 sm:py-4 rounded-md font-semibold text-sm sm:text-base hover:bg-gold-dark transition-colors w-full sm:w-auto justify-center"
            >
              Falar pelo WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
