
const partners = [
  "Global Industries", "TechCorp", "Constructo", "PharmaCare", "AutoMotive", "RetailGiant"
];

export function Trust() {
  return (
    <section className="py-12 border-y border-border/60 bg-muted/30">
      <div className="container mx-auto px-4">
        <p className="text-center text-sm font-medium text-muted-foreground mb-8">TRUSTED BY INDUSTRY LEADERS WORLDWIDE</p>
        <div className="flex flex-wrap justify-center gap-12 md:gap-20 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
           {/* Placeholder text logos for now, mimicking corporate logos */}
           {partners.map((partner, i) => (
             <span key={i} className="text-xl md:text-2xl font-display font-bold text-foreground/80 hover:text-primary transition-colors cursor-default">
               {partner}
             </span>
           ))}
        </div>
      </div>
    </section>
  );
}
