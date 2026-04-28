import { Link } from "react-router-dom";
import { Car, formatPrice } from "@/data/cars";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { waLink } from "@/config/site";
import { Calendar, Fuel, Gauge, Settings2 } from "lucide-react";

interface Props { car: Car }

const CarCard = ({ car }: Props) => {
  const wa = waLink(
    car.type === "location"
      ? `Bonjour, je souhaite louer le véhicule ${car.brand} ${car.model} ${car.year}.`
      : `Bonjour, je suis intéressé par le véhicule ${car.brand} ${car.model} ${car.year}. Est-il disponible ?`
  );

  return (
    <article className="group bg-card rounded-xl overflow-hidden shadow-card hover:shadow-elegant transition-smooth flex flex-col border border-border/60">
      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
        <img
          src={car.images[0]}
          alt={`${car.brand} ${car.model} ${car.year}`}
          loading="lazy"
          width={1280}
          height={800}
          className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
        />
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {car.isNew && <Badge className="bg-gold text-primary border-0">Nouveau</Badge>}
          {car.isPromo && <Badge className="bg-destructive text-destructive-foreground border-0">Promo</Badge>}
          <Badge variant="secondary" className="capitalize">{car.type}</Badge>
        </div>
        <div className="absolute top-3 right-3">
          <Badge className={car.available ? "bg-success text-success-foreground border-0" : "bg-muted-foreground/80 text-background border-0"}>
            {car.available ? "Disponible" : "Vendu"}
          </Badge>
        </div>
      </div>

      <div className="p-5 flex flex-col gap-3 flex-1">
        <div>
          <h3 className="font-display text-lg font-bold leading-tight">
            {car.brand} {car.model}
          </h3>
          <p className="text-sm text-muted-foreground">{car.year} · {car.condition}</p>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5"><Gauge className="w-3.5 h-3.5 text-gold" />{car.mileage.toLocaleString()} km</span>
          <span className="flex items-center gap-1.5 capitalize"><Fuel className="w-3.5 h-3.5 text-gold" />{car.fuel}</span>
          <span className="flex items-center gap-1.5 capitalize"><Settings2 className="w-3.5 h-3.5 text-gold" />{car.transmission}</span>
          <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-gold" />{car.year}</span>
        </div>

        <div className="mt-auto pt-3 border-t border-border">
          <div className="flex items-baseline justify-between mb-3">
            <span className="font-display text-xl font-bold text-primary">
              {formatPrice(car.price)}
            </span>
            {car.type === "location" && <span className="text-xs text-muted-foreground">/ jour</span>}
          </div>
          <div className="flex gap-2">
            <Button asChild variant="outline" size="sm" className="flex-1">
              <Link to={`/voiture/${car.id}`}>Voir détails</Link>
            </Button>
            <Button asChild variant="whatsapp" size="sm">
              <a href={wa} target="_blank" rel="noopener" aria-label="WhatsApp">
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.555-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24z"/></svg>
              </a>
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
};

export default CarCard;
