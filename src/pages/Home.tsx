import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck, Sparkles, Wrench, Star, MapPin } from "lucide-react";
import hero from "@/assets/hero-car.jpg";
import CarCard from "@/components/CarCard";
import { cars } from "@/data/cars";
import { SITE, waLink } from "@/config/site";

const Home = () => {
  const featured = cars.filter((c) => c.isNew || c.isPromo).slice(0, 3);
  const sale = cars.filter((c) => c.type === "vente").slice(0, 6);

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[90vh] flex items-center text-primary-foreground overflow-hidden">
        <img src={hero} alt="Voiture premium à Dakar" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="container relative z-10 py-32 md:py-40">
          <div className="max-w-2xl animate-fade-up">
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent text-xs font-semibold tracking-wider uppercase mb-5">
              Concessionnaire premium · Dakar
            </span>
            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.05] mb-5">
              {SITE.name} <br />
              <span className="text-accent">L'excellence</span> automobile.
            </h1>
            <p className="text-lg text-primary-foreground/85 mb-8 max-w-xl">
              Vente, location et reprise de véhicules au Sénégal. Toyota, Mercedes, BMW, Hyundai et plus — au meilleur prix, avec un service VIP.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="hero" size="xl">
                <Link to="/catalogue">Voir le catalogue <ArrowRight className="ml-1" /></Link>
              </Button>
              <Button asChild variant="whatsapp" size="xl">
                <a href={waLink(`Bonjour ${SITE.name}, je souhaite des informations.`)} target="_blank" rel="noopener">
                  Contacter via WhatsApp
                </a>
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-4 md:gap-8 mt-12 max-w-md">
              {[
                ["+150", "Véhicules vendus"],
                ["12+", "Marques premium"],
                ["98%", "Clients satisfaits"],
              ].map(([n, l]) => (
                <div key={l}>
                  <div className="font-display text-2xl md:text-3xl font-bold text-accent">{n}</div>
                  <div className="text-xs md:text-sm text-primary-foreground/70">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED */}
      <section className="container py-20">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <div>
            <span className="text-accent text-sm font-semibold uppercase tracking-wider">En vedette</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold mt-2">Véhicules sélectionnés pour vous</h2>
          </div>
          <Button asChild variant="outline">
            <Link to="/catalogue">Tout voir <ArrowRight /></Link>
          </Button>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((c) => <CarCard key={c.id} car={c} />)}
        </div>
      </section>

      {/* WHY US */}
      <section className="bg-secondary py-20">
        <div className="container">
          <div className="text-center mb-12">
            <span className="text-accent text-sm font-semibold uppercase tracking-wider">Pourquoi nous choisir</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold mt-2">Une expérience d'achat unique</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { icon: ShieldCheck, title: "Véhicules contrôlés", desc: "Chaque voiture est inspectée par nos experts avant la mise en vente." },
              { icon: Sparkles, title: "Service premium", desc: "Accompagnement personnalisé, livraison à domicile et conseil sur mesure." },
              { icon: Wrench, title: "Garantie & SAV", desc: "Garantie mécanique et service après-vente disponible 7j/7 à Dakar." },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-card p-7 rounded-xl shadow-card hover:shadow-elegant transition-smooth">
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display text-xl font-bold mb-2">{title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATALOG TEASER */}
      <section className="container py-20">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <div>
            <span className="text-accent text-sm font-semibold uppercase tracking-wider">À la vente</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold mt-2">Notre catalogue</h2>
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sale.map((c) => <CarCard key={c.id} car={c} />)}
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="container">
          <div className="text-center mb-12">
            <span className="text-accent text-sm font-semibold uppercase tracking-wider">Nos services</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold mt-2">Tout ce dont vous avez besoin</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              ["Vente", "Véhicules neufs et d'occasion certifiés.", "/services"],
              ["Location", "Courte ou longue durée, avec ou sans chauffeur.", "/location"],
              ["Reprise", "Reprise de votre ancien véhicule au meilleur prix.", "/services"],
            ].map(([t, d, link]) => (
              <Link key={t} to={link} className="group p-7 rounded-xl border border-primary-foreground/15 hover:border-accent transition-smooth">
                <h3 className="font-display text-2xl font-bold text-accent mb-2">{t}</h3>
                <p className="text-primary-foreground/75 text-sm">{d}</p>
                <span className="inline-flex items-center gap-1 mt-4 text-sm font-medium group-hover:text-accent transition-smooth">
                  En savoir plus <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="container py-20">
        <div className="text-center mb-12">
          <span className="text-accent text-sm font-semibold uppercase tracking-wider">Témoignages</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-2">Ils nous font confiance</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { n: "Mamadou D.", t: "Achat d'un Prado en 2 jours, équipe sérieuse et à l'écoute. Je recommande !" },
            { n: "Aïssatou F.", t: "Service de location parfait pour mon mariage. Voiture impeccable." },
            { n: "Cheikh N.", t: "Ils ont repris mon ancienne voiture à un prix juste. Très professionnel." },
          ].map((x) => (
            <div key={x.n} className="bg-card border border-border rounded-xl p-6 shadow-card">
              <div className="flex gap-1 mb-3 text-accent">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-muted-foreground italic mb-4">"{x.t}"</p>
              <div className="font-semibold flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-accent" />{x.n} — Dakar</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
<section className="container pb-20">
  <div className="rounded-2xl bg-gradient-dark text-white p-10 md:p-14 text-center shadow-card border border-white/10">

    <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">
      Prêt à trouver votre prochaine voiture ?
    </h2>

    <p className="text-white/70 mb-7 max-w-xl mx-auto">
      Contactez-nous via WhatsApp pour une réponse immédiate.
    </p>

    <Button asChild size="xl" className="bg-accent hover:bg-accent/90 text-white font-semibold shadow-md">
      <a
        href={waLink(`Bonjour ${SITE.name}, je souhaite des informations.`)}
        target="_blank"
        rel="noopener"
        className="flex items-center gap-2"
      >
        Discuter sur WhatsApp
      </a>
    </Button>

  </div>
</section>
    </>
  );
};

export default Home;
