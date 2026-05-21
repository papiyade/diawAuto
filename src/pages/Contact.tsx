import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { SITE, waLink } from "@/config/site";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useState } from "react";

const Contact = () => {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });

  const sendWa = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Bonjour, je suis ${form.name} (${form.phone}). ${form.message}`;
    window.open(waLink(msg), "_blank");
  };

  return (
    <>
      <section className="bg-gradient-dark text-primary-foreground pt-32 pb-16">
        <div className="container">
          <span className="text-accent text-sm font-semibold uppercase tracking-wider">Contact</span>
          <h1 className="font-display text-3xl md:text-5xl font-bold mt-2">Parlons de votre projet</h1>
          <p className="text-primary-foreground/75 mt-2 max-w-xl">Notre équipe est disponible pour répondre à toutes vos questions.</p>
        </div>
      </section>

      <section className="container py-14 grid lg:grid-cols-2 gap-10">
        <div className="space-y-5">
          <a href={`tel:+${SITE.whatsapp}`} className="flex items-start gap-4 p-5 bg-card border border-border rounded-xl hover:shadow-card transition-smooth">
            <div className="w-12 h-12 rounded-lg bg-gradient-gold flex items-center justify-center"><Phone className="w-5 h-5 text-primary" /></div>
            <div><div className="text-sm text-muted-foreground">Téléphone</div><div className="font-semibold">{SITE.phoneDisplay}</div></div>
          </a>
          <a href={waLink("Bonjour")} target="_blank" rel="noopener" className="flex items-start gap-4 p-5 bg-card border border-border rounded-xl hover:shadow-card transition-smooth">
            <div className="w-12 h-12 rounded-lg bg-whatsapp text-whatsapp-foreground flex items-center justify-center"><MessageCircle className="w-5 h-5" /></div>
            <div><div className="text-sm text-muted-foreground">WhatsApp</div><div className="font-semibold">{SITE.phoneDisplay}</div></div>
          </a>
          <a href={`mailto:${SITE.email}`} className="flex items-start gap-4 p-5 bg-card border border-border rounded-xl hover:shadow-card transition-smooth">
            <div className="w-12 h-12 rounded-lg bg-gradient-gold flex items-center justify-center"><Mail className="w-5 h-5 text-primary" /></div>
            <div><div className="text-sm text-muted-foreground">Email</div><div className="font-semibold">{SITE.email}</div></div>
          </a>
          <div className="flex items-start gap-4 p-5 bg-card border border-border rounded-xl">
            <div className="w-12 h-12 rounded-lg bg-gradient-gold flex items-center justify-center"><MapPin className="w-5 h-5 text-primary" /></div>
            <div><div className="text-sm text-muted-foreground">Adresse</div><div className="font-semibold">{SITE.address}</div></div>
          </div>

          <div className="rounded-xl overflow-hidden border border-border aspect-video">
            <iframe
              title="Localisation"
              src={`https://www.google.com/maps?q=${SITE.mapsQuery}&output=embed`}
              className="w-full h-full"
              loading="lazy"
            />
          </div>
        </div>

        <form onSubmit={sendWa} className="bg-card border border-border rounded-2xl p-7 shadow-card h-fit">
          <h2 className="font-display text-2xl font-bold mb-2">Envoyez-nous un message</h2>
          <p className="text-sm text-muted-foreground mb-6">Le formulaire ouvre directement WhatsApp avec votre demande.</p>
          <div className="space-y-4">
            <div>
              <Label htmlFor="name">Nom complet</Label>
              <Input id="name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div>
              <Label htmlFor="phone">Téléphone</Label>
              <Input id="phone" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </div>
            <div>
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" rows={5} required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
            </div>
            <Button type="submit" variant="whatsapp" size="lg" className="w-full">Envoyer via WhatsApp</Button>
          </div>
        </form>
      </section>
    </>
  );
};

export default Contact;
