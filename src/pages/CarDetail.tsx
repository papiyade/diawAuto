import { Link, useParams } from "react-router-dom";
import { cars, formatPrice } from "@/data/cars";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { waLink } from "@/config/site";
import { ArrowLeft, Calendar, Check, Fuel, Gauge, Settings2 } from "lucide-react";
import CarCard from "@/components/CarCard";

const CarDetail = () => {
  const { id } = useParams();
  const car = cars.find((c) => c.id === id);

  if (!car) {
    return (
      <div className="container pt-32 pb-20 text-center">
        <h1 className="font-display text-3xl font-bold mb-4">Véhicule introuvable</h1>
        <Button asChild><Link to="/catalogue">Retour au catalogue</Link></Button>
      </div>
    );
  }

  const wa = waLink(
    car.type === "location"
      ? `Bonjour, je souhaite louer le véhicule ${car.brand} ${car.model} ${car.year} du [date] au [date].`
      : `Bonjour, je suis intéressé par le véhicule ${car.brand} ${car.model} ${car.year}. Est-il disponible ?`
  );

  const similar = cars.filter((c) => c.id !== car.id && c.type === car.type).slice(0, 3);

  const specs = [
    { icon: Calendar, label: "Année", value: car.year },
    { icon: Gauge, label: "Kilométrage", value: `${car.mileage.toLocaleString()} km` },
    { icon: Fuel, label: "Carburant", value: car.fuel },
    { icon: Settings2, label: "Transmission", value: car.transmission },
    { icon: Check, label: "État", value: car.condition },
  ];

  return (
    <>
      <section className="pt-28 pb-10 bg-secondary">
        <div className="container">
          <Link to="/catalogue" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-4">
            <ArrowLeft className="w-4 h-4" /> Retour au catalogue
          </Link>
          <div className="grid lg:grid-cols-2 gap-10">
            <div className="rounded-2xl overflow-hidden bg-card shadow-elegant">
              <img src={car.images[0]} alt={`${car.brand} ${car.model}`} width={1280} height={800} className="w-full aspect-[16/10] object-cover" />
            </div>
            <div>
              <div className="flex flex-wrap gap-2 mb-3">
                <Badge variant="secondary" className="capitalize">{car.type}</Badge>
                {car.isNew && <Badge className="bg-gold text-primary">Nouveau</Badge>}
                {car.isPromo && <Badge className="bg-destructive text-destructive-foreground">Promo</Badge>}
                <Badge className={car.available ? "bg-success text-success-foreground" : "bg-muted-foreground/80 text-background"}>
                  {car.available ? "Disponible" : "Vendu"}
                </Badge>
              </div>
              <h1 className="font-display text-3xl md:text-5xl font-bold leading-tight">{car.brand} {car.model}</h1>
              <p className="text-muted-foreground mt-2">{car.year} · {car.condition}</p>

              <div className="my-6">
                <div className="font-display text-4xl font-bold text-primary">
                  {formatPrice(car.price)}
                  {car.type === "location" && <span className="text-base font-normal text-muted-foreground"> / jour</span>}
                </div>
              </div>

              <p className="text-foreground/80 leading-relaxed mb-6">{car.description}</p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
                {specs.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="bg-card border border-border rounded-lg p-3">
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
                      <Icon className="w-3.5 h-3.5 text-accent" />{label}
                    </div>
                    <div className="font-semibold capitalize text-sm">{value}</div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <Button asChild variant="whatsapp" size="lg" className="flex-1 min-w-[200px]">
                  <a href={wa} target="_blank" rel="noopener">Contacter via WhatsApp</a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/catalogue">Autres véhicules</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {similar.length > 0 && (
        <section className="container py-16">
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-8">Voitures similaires</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((c) => <CarCard key={c.id} car={c} />)}
          </div>
        </section>
      )}
    </>
  );
};

export default CarDetail;
