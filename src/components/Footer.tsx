import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-secondary py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-10 mb-8 sm:mb-10">
          <div>
            <img src={logo} alt="Amarelão Material de Construção" className="h-8 sm:h-10 brightness-0 invert mb-3 sm:mb-4" />
            <p className="text-secondary-foreground/60 text-xs sm:text-sm leading-relaxed">
              A certeza da entrega, a parceria da confiança. Inteligência em suprimentos e revenda estratégica multimarcas.
            </p>
          </div>

          <div>
            <h3 className="font-display text-lg sm:text-xl text-secondary-foreground mb-3 sm:mb-4">Navegação</h3>
            <ul className="space-y-2">
              {["Início", "Sobre", "Diferenciais", "História"].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")}`}
                    className="text-secondary-foreground/60 text-xs sm:text-sm hover:text-primary transition-colors animated-underline"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg sm:text-xl text-secondary-foreground mb-3 sm:mb-4">Informações</h3>
            <p className="text-secondary-foreground/40 text-xs">
              CNPJ: 23.578.635/0001-76
            </p>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/10 pt-4 sm:pt-6 text-center">
          <p className="text-secondary-foreground/40 text-[10px] sm:text-xs">
            © {new Date().getFullYear()} Amarelão Material de Construção. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
