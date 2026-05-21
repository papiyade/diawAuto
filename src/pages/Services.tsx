import { Button } from "@/components/ui/button";
import { waLink } from "@/config/site";
import { Car, KeyRound, RefreshCw, Wrench } from "lucide-react";

const services = [
  {
    icon: Car,
    title: "Vente de véhicules",
    desc: "Voitures neuves et d'occasion soigneusement sélectionnées et inspectées. Toyota, Mercedes, BMW, Hyundai et bien plus.",
    msg: "Bonjour, je souhaite acheter un véhicule.",
  },
  {
    icon: KeyRound,
    title: "Location de voitures",
    desc: "Location courte ou longue durée, avec ou sans chauffeur, pour particuliers et entreprises.",
    msg: "Bonjour, je souhaite louer un véhicule.",
  },
  {
    icon: RefreshCw,
    title: "Reprise de véhicule",
    desc: "Nous reprenons votre ancien véhicule au meilleur prix du marché. Estimation gratuite et rapide.",
    msg: "Bonjour, je souhaite faire reprendre mon véhicule. Voici les détails :",
  },
  {
    icon: Wrench,
    title: "Assistance & SAV",
    desc: "Service après-vente disponible 7j/7. Entretien, dépannage et conseils par nos mécaniciens experts.",
    msg: "Bonjour, j'ai besoin d'assistance pour mon véhicule.",
  },
];

const Services = () => (
  <>
    <section className="bg-gradient-dark text-primary-foreground pt-32 pb-16">
      <div className="container">
        <span className="text-accent text-sm font-semibold uppercase tracking-wider">Services</span>
        <h1 className="font-display text-3xl md:text-5xl font-bold mt-2 mb-3">Une offre complète pour vos projets auto</h1>
        <p className="text-primary-foreground/75 max-w-2xl">
          De l'achat à l'entretien, nous vous accompagnons à chaque étape avec un service premium.
        </p>
      </div>
    </section>

    <section className="container py-14">
      <div className="grid gap-6 md:grid-cols-2">
        {services.map(({ icon: Icon, title, desc, msg }) => (
          <div key={title} className="bg-card border border-border rounded-2xl p-7 hover:shadow-elegant transition-smooth">
            <div className="w-14 h-14 rounded-xl bg-gradient-gold flex items-center justify-center mb-5">
              <Icon className="w-7 h-7 text-primary" />
            </div>
            <h2 className="font-display text-2xl font-bold mb-2">{title}</h2>
            <p className="text-muted-foreground mb-5 leading-relaxed">{desc}</p>
            <Button asChild variant="whatsapp">
              <a href={waLink(msg)} target="_blank" rel="noopener">Contacter via WhatsApp</a>
            </Button>
          </div>
        ))}
      </div>
    </section>
  </>
);

export default Services;
