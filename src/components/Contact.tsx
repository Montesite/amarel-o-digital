import { Mail, Phone, MapPin, Clock } from "lucide-react";

const Contact = () => {
  return (
    <section id="contato" className="section-padding bg-muted/30">
      <div className="container-site">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm tracking-wider uppercase">
            Fale conosco
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-foreground mt-3">
            Entre em contato
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid sm:grid-cols-2 gap-6">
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
              <div
                key={index}
                className="bg-card border border-border rounded-lg p-6 flex gap-4 items-start"
              >
                <div className="w-11 h-11 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-5 h-5 text-primary" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-sm mb-1">{item.title}</h3>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      className="text-muted-foreground text-sm hover:text-primary transition-colors"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-muted-foreground text-sm">{item.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <a
              href="https://wa.me/5521964617650"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-md font-semibold text-base hover:bg-gold-dark transition-colors"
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
