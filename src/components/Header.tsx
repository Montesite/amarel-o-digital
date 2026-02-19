import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.png";

const navLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Diferenciais", href: "#diferenciais" },
  { label: "História", href: "#historia" },
  { label: "Contato", href: "#contato" },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-secondary shadow-lg"
          : "bg-secondary/95"
      }`}
    >
      <div className="container-site flex items-center justify-between h-16 md:h-20 px-4 sm:px-6 lg:px-8">
        <a href="#inicio" className="flex items-center gap-3">
          <img src={logo} alt="Amarelão Material de Construção" className="h-10 md:h-12 brightness-0 invert" />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Navegação principal">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-secondary-foreground/80 hover:text-primary transition-colors text-sm font-medium tracking-wide uppercase"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://wa.me/5521964617650"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary text-primary-foreground px-5 py-2.5 rounded-md text-sm font-semibold hover:bg-gold-dark transition-colors"
          >
            Fale conosco
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-secondary-foreground p-2"
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <nav className="md:hidden bg-secondary border-t border-secondary-foreground/10 px-4 pb-6" aria-label="Navegação móvel">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block py-3 text-secondary-foreground/80 hover:text-primary transition-colors text-sm font-medium uppercase"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://wa.me/5521964617650"
            target="_blank"
            rel="noopener noreferrer"
            className="block mt-3 bg-primary text-primary-foreground px-5 py-3 rounded-md text-sm font-semibold hover:bg-gold-dark transition-colors text-center"
          >
            Fale conosco
          </a>
        </nav>
      )}
    </header>
  );
};

export default Header;
