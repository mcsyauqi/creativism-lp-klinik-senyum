import { useState, useEffect } from "react";
import { brand } from "../../data/content";
import Container from "../ui/Container";
import Button from "../ui/Button";
import Icon from "../ui/Icons";

const navLinks = [
  { label: "Layanan", href: "#layanan" },
  { label: "Teknologi", href: "#teknologi" },
  { label: "Dokter", href: "#dokter" },
  { label: "Testimoni", href: "#testimoni" },
  { label: "Promo", href: "#promo" },
  { label: "FAQ", href: "#faq" },
];

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-md py-3"
            : "bg-transparent py-5"
        }`}
      >
        <Container>
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <Icon name="tooth" className="w-6 h-6 text-white" />
              </div>
              <div className="hidden sm:block">
                <span className="block text-lg font-bold text-secondary leading-tight">
                  {brand.name}
                </span>
                <span className="block text-xs text-primary">{brand.tagline}</span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-secondary hover:text-primary transition-colors font-medium"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* CTA Buttons */}
            <div className="hidden md:flex items-center gap-4">
              <a
                href={`tel:${brand.phone}`}
                className="flex items-center gap-2 text-secondary hover:text-primary transition-colors"
              >
                <Icon name="phone" className="w-5 h-5" />
                <span className="font-medium">{brand.phone}</span>
              </a>
              <Button variant="primary" size="sm">
                Booking
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <Icon name="menu" className="w-6 h-6 text-secondary" />
            </button>
          </div>
        </Container>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-50 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 right-0 bottom-0 w-80 max-w-full bg-white z-50 transform transition-transform duration-300 lg:hidden ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-4 border-b">
            <span className="font-bold text-lg text-secondary">{brand.name}</span>
            <button
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-label="Close menu"
            >
              <Icon name="close" className="w-6 h-6 text-secondary" />
            </button>
          </div>

          <nav className="flex-1 p-4">
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="block px-4 py-3 rounded-xl text-secondary hover:bg-primary/10 hover:text-primary transition-colors font-medium"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="p-4 border-t space-y-3">
            <a
              href={`tel:${brand.phone}`}
              className="flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-primary text-primary font-semibold hover:bg-primary hover:text-white transition-colors"
            >
              <Icon name="phone" className="w-5 h-5" />
              {brand.phone}
            </a>
            <a
              href={`https://wa.me/${brand.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-3 rounded-xl bg-[#25D366] text-white font-semibold hover:bg-[#128C7E] transition-colors"
            >
              <Icon name="whatsapp" className="w-5 h-5" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
