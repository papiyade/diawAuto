import { useMemo, useState } from "react";
import { cars } from "@/data/cars";
import CarCard from "@/components/CarCard";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Filter, Search, X } from "lucide-react";

const brands = Array.from(new Set(cars.map((c) => c.brand))).sort();

interface Filters {
  q: string;
  type: string;
  brand: string;
  fuel: string;
  transmission: string;
  minPrice: string;
  maxPrice: string;
  minYear: string;
  maxKm: string;
  sort: string;
}

const initial: Filters = {
  q: "", type: "all", brand: "all", fuel: "all", transmission: "all",
  minPrice: "", maxPrice: "", minYear: "", maxKm: "", sort: "default",
};

const Catalogue = () => {
  const [f, setF] = useState<Filters>(initial);
  const set = (k: keyof Filters, v: string) => setF((s) => ({ ...s, [k]: v }));

  const filtered = useMemo(() => {
    let res = cars.filter((c) => {
      if (f.q && !`${c.brand} ${c.model}`.toLowerCase().includes(f.q.toLowerCase())) return false;
      if (f.type !== "all" && c.type !== f.type) return false;
      if (f.brand !== "all" && c.brand !== f.brand) return false;
      if (f.fuel !== "all" && c.fuel !== f.fuel) return false;
      if (f.transmission !== "all" && c.transmission !== f.transmission) return false;
      if (f.minPrice && c.price < +f.minPrice) return false;
      if (f.maxPrice && c.price > +f.maxPrice) return false;
      if (f.minYear && c.year < +f.minYear) return false;
      if (f.maxKm && c.mileage > +f.maxKm) return false;
      return true;
    });
    if (f.sort === "price-asc") res = [...res].sort((a, b) => a.price - b.price);
    if (f.sort === "price-desc") res = [...res].sort((a, b) => b.price - a.price);
    if (f.sort === "year-desc") res = [...res].sort((a, b) => b.year - a.year);
    return res;
  }, [f]);

  const FilterPanel = (
    <div className="space-y-5">
      <div>
        <Label>Type</Label>
        <Select value={f.type} onValueChange={(v) => set("type", v)}>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tous</SelectItem>
            <SelectItem value="vente">Vente</SelectItem>
            <SelectItem value="location">Location</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label>Marque</Label>
        <Select value={f.brand} onValueChange={(v) => set("brand", v)}>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Toutes</SelectItem>
            {brands.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label>Carburant</Label>
          <Select value={f.fuel} onValueChange={(v) => set("fuel", v)}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous</SelectItem>
              <SelectItem value="essence">Essence</SelectItem>
              <SelectItem value="diesel">Diesel</SelectItem>
              <SelectItem value="hybride">Hybride</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label>Boîte</Label>
          <Select value={f.transmission} onValueChange={(v) => set("transmission", v)}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Toutes</SelectItem>
              <SelectItem value="automatique">Automatique</SelectItem>
              <SelectItem value="manuelle">Manuelle</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div><Label>Prix min</Label><Input type="number" value={f.minPrice} onChange={(e) => set("minPrice", e.target.value)} /></div>
        <div><Label>Prix max</Label><Input type="number" value={f.maxPrice} onChange={(e) => set("maxPrice", e.target.value)} /></div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div><Label>Année min</Label><Input type="number" value={f.minYear} onChange={(e) => set("minYear", e.target.value)} /></div>
        <div><Label>Km max</Label><Input type="number" value={f.maxKm} onChange={(e) => set("maxKm", e.target.value)} /></div>
      </div>
      <Button variant="outline" className="w-full" onClick={() => setF(initial)}>
        <X className="w-4 h-4" /> Réinitialiser
      </Button>
    </div>
  );

  return (
    <>
      <section className="bg-gradient-dark text-primary-foreground pt-32 pb-12">
        <div className="container">
          <h1 className="font-display text-3xl md:text-5xl font-bold">Catalogue de véhicules</h1>
          <p className="text-primary-foreground/75 mt-2">Trouvez le véhicule qui vous correspond.</p>
        </div>
      </section>

      <section className="container py-10">
        <div className="grid lg:grid-cols-[300px_1fr] gap-8">
          <aside className="hidden lg:block bg-card border border-border rounded-xl p-6 h-fit sticky top-24">
            <h3 className="font-display font-bold text-lg mb-4">Filtres</h3>
            {FilterPanel}
          </aside>

          <div>
            <div className="flex flex-wrap gap-3 mb-6 items-center">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input className="pl-9" placeholder="Rechercher une marque ou modèle..." value={f.q} onChange={(e) => set("q", e.target.value)} />
              </div>
              <Select value={f.sort} onValueChange={(v) => set("sort", v)}>
                <SelectTrigger className="w-[180px]"><SelectValue placeholder="Trier" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="default">Pertinence</SelectItem>
                  <SelectItem value="price-asc">Prix croissant</SelectItem>
                  <SelectItem value="price-desc">Prix décroissant</SelectItem>
                  <SelectItem value="year-desc">Plus récents</SelectItem>
                </SelectContent>
              </Select>
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" className="lg:hidden"><Filter className="w-4 h-4" /> Filtres</Button>
                </SheetTrigger>
                <SheetContent side="left" className="overflow-y-auto">
                  <SheetHeader><SheetTitle>Filtres</SheetTitle></SheetHeader>
                  <div className="mt-6">{FilterPanel}</div>
                </SheetContent>
              </Sheet>
            </div>

            <p className="text-sm text-muted-foreground mb-4">{filtered.length} véhicule(s) trouvé(s)</p>

            {filtered.length === 0 ? (
              <div className="text-center py-20 text-muted-foreground">Aucun véhicule ne correspond à vos critères.</div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {filtered.map((c) => <CarCard key={c.id} car={c} />)}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default Catalogue;
