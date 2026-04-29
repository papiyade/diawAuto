import { Link, NavLink, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { SITE, waLink } from "@/config/site";
import { Button } from "@/components/ui/button";

const links = [
  { to: "/", label: "Accueil" },
  { to: "/catalogue", label: "Catalogue" },
  { to: "/location", label: "Location" },
  { to: "/services", label: "Services" },
  { to: "/contact", label: "Contact" },
];

const Header = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-smooth ${
        scrolled || open ? "bg-primary/95 backdrop-blur-md shadow-elegant" : "bg-gradient-to-b from-primary/70 to-transparent"
      }`}
    >
      <div className="container flex items-center justify-between h-16 md:h-20">
        <Link to="/" className="flex items-center gap-2 text-primary-foreground">
          <span className="w-9 h-9 rounded-lg bg-gradient-gold flex items-center justify-center font-display font-bold text-primary">DBA</span>
          <span className="font-display text-lg md:text-xl font-bold tracking-wide">
            Diaw<span className="text-gold">Bichri</span>Auto
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                `px-4 py-2 rounded-md text-sm font-medium transition-smooth ${
                  isActive ? "text-gold" : "text-primary-foreground/80 hover:text-gold"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a href={`tel:+${SITE.whatsapp}`} className="flex items-center gap-2 text-primary-foreground/80 hover:text-gold text-sm">
            <Phone className="w-4 h-4" /> {SITE.phoneDisplay}
          </a>
          <Button asChild variant="whatsapp" size="sm">
            <a href={waLink(`Bonjour ${SITE.name}, je souhaite des informations.`)} target="_blank" rel="noopener">
              WhatsApp
            </a>
          </Button>
        </div>

        <button
          className="lg:hidden text-primary-foreground p-2"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-primary border-t border-primary-foreground/10 animate-fade-up">
          <nav className="container flex flex-col py-4 gap-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                className={({ isActive }) =>
                  `px-3 py-3 rounded-md text-base font-medium ${
                    isActive ? "text-gold bg-primary-foreground/5" : "text-primary-foreground/90"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <Button asChild variant="whatsapp" className="mt-3">
              <a href={waLink(`Bonjour ${SITE.name}, je souhaite des informations.`)} target="_blank" rel="noopener">
                Contacter via WhatsApp
              </a>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
