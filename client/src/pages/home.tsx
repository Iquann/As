import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { Services } from "@/components/home/Services";
import { Stats } from "@/components/home/Stats";
import { Trust } from "@/components/home/Trust";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Trust />
        <Services />
        <Stats />
        
        {/* CTA Section */}
        <section className="py-24 bg-background border-t border-border">
          <div className="container mx-auto px-4 text-center max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Ready to optimize your supply chain?</h2>
            <p className="text-lg text-muted-foreground mb-10">
              Get a competitive quote in minutes or speak with our logistics experts to design a custom solution for your business.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/quote">
                <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold px-8 text-lg">
                  Request a Rate
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="text-lg px-8">
                Talk to an Expert
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
