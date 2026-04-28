import { Link } from "react-router-dom";
import { Mail, MapPin, Phone, Facebook, Instagram } from "lucide-react";
import { SITE, waLink } from "@/config/site";

const Footer = () => (
  <footer className="bg-gradient-dark text-primary-foreground mt-20">
    <div className="container py-14 grid gap-10 md:grid-cols-4">
      <div>
        <div className="flex items-center gap-2 mb-4">
          <span className="w-9 h-9 rounded-lg bg-gradient-gold flex items-center justify-center font-display font-bold text-primary">S</span>
          <span className="font-display text-xl font-bold">sen<span className="text-gold">Loc</span>Auto</span>
        </div>
        <p className="text-primary-foreground/70 text-sm leading-relaxed">
          Votre concessionnaire premium à Dakar. Vente, location et reprise de véhicules de qualité.
        </p>
      </div>

      <div>
        <h4 className="text-gold font-semibold mb-4">Navigation</h4>
        <ul className="space-y-2 text-sm">
          {[
            ["/", "Accueil"],
            ["/catalogue", "Catalogue"],
            ["/location", "Location"],
            ["/services", "Services"],
            ["/contact", "Contact"],
          ].map(([to, l]) => (
            <li key={to}><Link to={to} className="text-primary-foreground/70 hover:text-gold transition-smooth">{l}</Link></li>
          ))}
        </ul>
      </div>

      <div>
        <h4 className="text-gold font-semibold mb-4">Contact</h4>
        <ul className="space-y-3 text-sm text-primary-foreground/80">
          <li className="flex items-start gap-2"><MapPin className="w-4 h-4 mt-0.5 text-gold" /> {SITE.address}</li>
          <li className="flex items-start gap-2"><Phone className="w-4 h-4 mt-0.5 text-gold" /> <a href={`tel:+${SITE.whatsapp}`}>{SITE.phoneDisplay}</a></li>
          <li className="flex items-start gap-2"><Mail className="w-4 h-4 mt-0.5 text-gold" /> <a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
        </ul>
      </div>

      <div>
        <h4 className="text-gold font-semibold mb-4">Suivez-nous</h4>
        <div className="flex gap-3">
          <a href="#" className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-gold hover:text-primary flex items-center justify-center transition-smooth"><Facebook className="w-4 h-4" /></a>
          <a href="#" className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-gold hover:text-primary flex items-center justify-center transition-smooth"><Instagram className="w-4 h-4" /></a>
          <a href={waLink("Bonjour")} target="_blank" rel="noopener" className="w-10 h-10 rounded-full bg-whatsapp hover:opacity-90 flex items-center justify-center transition-smooth">
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.555-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24z"/></svg>
          </a>
        </div>
      </div>
    </div>

    <div className="border-t border-primary-foreground/10">
      <div className="container py-5 text-center text-xs text-primary-foreground/60">
        © {new Date().getFullYear()} {SITE.name}. Tous droits réservés.
      </div>
    </div>
  </footer>
);

export default Footer;
