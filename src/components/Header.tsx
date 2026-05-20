import { Link, NavLink, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { SITE, waLink } from "@/config/site";
import { Button } from "@/components/ui/button";
import Logo from "../assets/logodiaw.jpeg";
import { MessageCircle } from "lucide-react";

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
        scrolled || open
          ? "bg-background/95 backdrop-blur-md shadow-card"
          : "bg-gradient-to-b from-background/70 to-transparent"
      }`}
    >
      <div className="container flex items-center justify-between h-16 md:h-20">
        <Link to="/" className="flex items-center gap-2 text-foreground">
          <img
            src={Logo}
            alt="Logo DiawBichriAuto"
            className="w-10 h-8 rounded-lg"
          />
          {/* <span className="w-9 h-9 rounded-lg bg-gradient-gold flex items-center justify-center font-display font-bold text-primary">D  </span> */}
          <span className="font-display text-lg md:text-xl font-bold tracking-wide">
            Diaw<span className="text-accent">Bichri</span>Auto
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
                  isActive
                    ? " bg-muted"
                    : "text-foreground/70 hover:text-accent"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={`tel:+${SITE.whatsapp}`}
            className={`flex items-center gap-2 text-sm transition-smooth ${
              scrolled
                ? "text-foreground/70 hover:text-accent"
                : "text-white/85 hover:text-accent"
            }`}
          >
            <Phone className="w-4 h-4" /> {SITE.phoneDisplay}
          </a>
<Button asChild size="sm" className="bg-accent hover:bg-accent/90 text-white font-semibold shadow-sm hover:shadow-md transition-all">
  <a
    href={waLink(`Bonjour ${SITE.name}, je souhaite des informations.`)}
    target="_blank"
    rel="noopener"
    className="flex items-center gap-2"
  >
    <MessageCircle className="w-4 h-4" />
    WhatsApp
  </a>
</Button>
        </div>

        <button
          className={`lg:hidden p-2 transition-smooth ${
            scrolled || open ? "text-foreground" : "text-white"
          }`}
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
<div className="lg:hidden bg-background border-t border-border animate-fade-up">
  <nav className="container flex flex-col py-4 gap-1">
    {links.map((l) => (
      <NavLink
        key={l.to}
        to={l.to}
        end={l.to === "/"}
        className={({ isActive }) =>
          `px-3 py-3 rounded-md text-base font-medium transition-smooth ${
            isActive
              ? "text-accent bg-muted"
              : "text-foreground/80 hover:text-accent"
          }`
        }
      >
        {l.label}
      </NavLink>
    ))}

    <Button asChild variant="whatsapp" className="mt-3">
      <a
        href={waLink(`Bonjour ${SITE.name}, je souhaite des informations.`)}
        target="_blank"
        rel="noopener"
      >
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
