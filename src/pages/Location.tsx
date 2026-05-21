import CarCard from "@/components/CarCard";
import { Button } from "@/components/ui/button";
import { cars } from "@/data/cars";
import { waLink } from "@/config/site";
import { Calendar, Car, ShieldCheck } from "lucide-react";

const Location = () => {
  const rentals = cars.filter((c) => c.type === "location");
  return (
    <>
      <section className="bg-gradient-dark text-primary-foreground pt-32 pb-16">
        <div className="container">
          <span className="text-accent text-sm font-semibold uppercase tracking-wider">Location</span>
          <h1 className="font-display text-3xl md:text-5xl font-bold mt-2 mb-3">Louez la voiture qu'il vous faut</h1>
          <p className="text-primary-foreground/75 max-w-2xl">
            Courte ou longue durée, avec ou sans chauffeur. Réservation simple et rapide via WhatsApp.
          </p>
        </div>
      </section>

      <section className="container py-12">
        <div className="grid md:grid-cols-3 gap-5 mb-12">
          {[
            { icon: Calendar, t: "Réservation flexible", d: "À la journée, semaine ou au mois." },
            { icon: ShieldCheck, t: "Assurance incluse", d: "Tous nos véhicules sont assurés tous risques." },
            { icon: Car, t: "Véhicules récents", d: "Flotte entretenue et régulièrement renouvelée." },
          ].map(({ icon: Icon, t, d }) => (
            <div key={t} className="bg-card border border-border rounded-xl p-5 flex items-start gap-4">
              <div className="w-11 h-11 rounded-lg bg-gradient-gold flex items-center justify-center shrink-0"><Icon className="w-5 h-5 text-primary" /></div>
              <div>
                <h3 className="font-semibold mb-1">{t}</h3>
                <p className="text-sm text-muted-foreground">{d}</p>
              </div>
            </div>
          ))}
        </div>

        <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">Disponibles à la location</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rentals.map((c) => <CarCard key={c.id} car={c} />)}
        </div>

        <div className="mt-14 rounded-2xl bg-gradient-dark text-primary-foreground p-8 md:p-12 text-center">
          <h3 className="font-display text-2xl md:text-3xl font-bold mb-2">Besoin d'un véhicule particulier ?</h3>
          <p className="text-primary-foreground/75 mb-6">Dites-nous vos besoins, nous vous proposons la meilleure option.</p>
          <Button asChild variant="whatsapp" size="lg">
            <a href={waLink("Bonjour, je souhaite louer une voiture. Voici mes besoins :")} target="_blank" rel="noopener">
              Demander une réservation
            </a>
          </Button>
        </div>
      </section>
    </>
  );
};

export default Location;
