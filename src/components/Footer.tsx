import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-secondary py-12 px-4 sm:px-6 lg:px-8">
      <div className="container-site">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          <div>
            <img src={logo} alt="Amarelão Material de Construção" className="h-10 brightness-0 invert mb-4" />
            <p className="text-secondary-foreground/60 text-sm leading-relaxed">
              A certeza da entrega, a parceria da confiança. Inteligência em suprimentos e revenda estratégica multimarcas.
            </p>
          </div>

          <div>
            <h3 className="font-display text-xl text-secondary-foreground mb-4">Navegação</h3>
            <ul className="space-y-2">
              {["Início", "Sobre", "Diferenciais", "História", "Contato"].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")}`}
                    className="text-secondary-foreground/60 text-sm hover:text-primary transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xl text-secondary-foreground mb-4">Contato</h3>
            <ul className="space-y-2 text-secondary-foreground/60 text-sm">
              <li>
                <a href="https://wa.me/5521964617650" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                  (21) 96461-7650
                </a>
              </li>
              <li>
                <a href="mailto:amarelaoconstrucao@gmail.com" className="hover:text-primary transition-colors">
                  amarelaoconstrucao@gmail.com
                </a>
              </li>
              <li>Campinho, Rio de Janeiro – RJ</li>
            </ul>
            <p className="text-secondary-foreground/40 text-xs mt-4">
              CNPJ: 23.578.635/0001-76
            </p>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/10 pt-6 text-center">
          <p className="text-secondary-foreground/40 text-xs">
            © {new Date().getFullYear()} Amarelão Material de Construção. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
