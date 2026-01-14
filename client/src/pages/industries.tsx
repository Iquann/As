import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Cpu, Factory, Pill, ShoppingBag, Wrench, Shirt, Car, Home } from "lucide-react";

export default function IndustriesPage() {
  const industries = [
    {
      icon: Cpu,
      title: "Technology & Electronics",
      description: "Secure transport for high-value electronics with temperature control and anti-static packaging.",
      challenges: ["Fragile components", "Time-sensitive delivery", "High value protection"]
    },
    {
      icon: Factory,
      title: "Manufacturing",
      description: "Just-in-time delivery and supply chain optimization for production facilities worldwide.",
      challenges: ["Bulk shipments", "Production deadlines", "Multi-vendor coordination"]
    },
    {
      icon: Pill,
      title: "Healthcare & Pharmaceuticals",
      description: "GDP-compliant cold chain logistics for medicines, vaccines, and medical equipment.",
      challenges: ["Temperature control", "Regulatory compliance", "Sterile handling"]
    },
    {
      icon: ShoppingBag,
      title: "Retail & E-Commerce",
      description: "Fast fulfillment and distribution solutions for online and brick-and-mortar retailers.",
      challenges: ["Seasonal peaks", "Last-mile delivery", "Returns management"]
    },
    {
      icon: Wrench,
      title: "Construction & Industrial",
      description: "Heavy lift and project cargo handling for construction materials and machinery.",
      challenges: ["Oversized items", "Site delivery", "Equipment coordination"]
    },
    {
      icon: Shirt,
      title: "Fashion & Apparel",
      description: "Garment-on-hanger (GOH) and rapid fashion logistics for time-sensitive collections.",
      challenges: ["Seasonal collections", "Quality preservation", "Quick turnaround"]
    },
    {
      icon: Car,
      title: "Automotive",
      description: "Parts distribution and vehicle shipping with specialized handling and tracking.",
      challenges: ["Parts cataloging", "Dealer networks", "JIT delivery"]
    },
    {
      icon: Home,
      title: "Consumer Goods",
      description: "Mass distribution and warehousing for FMCG products and household items.",
      challenges: ["Volume handling", "Shelf-life management", "Regional distribution"]
    }
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24 pb-16 px-4">
        {/* Header */}
        <div className="container mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Industries We Serve
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Specialized logistics expertise across diverse industries, understanding unique challenges and delivering tailored solutions.
          </p>
        </div>

        {/* Industries Grid */}
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {industries.map((industry, index) => {
            const Icon = industry.icon;
            return (
              <Card key={index} className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-border/50" data-testid={`card-industry-${index}`}>
                <CardHeader>
                  <div className="w-14 h-14 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-3">
                    <Icon className="h-7 w-7" />
                  </div>
                  <CardTitle className="text-lg">{industry.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">{industry.description}</p>
                  <div className="space-y-1">
                    {industry.challenges.map((challenge, idx) => (
                      <div key={idx} className="text-xs text-muted-foreground flex items-center">
                        <div className="w-1 h-1 rounded-full bg-accent mr-2" />
                        {challenge}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Stats Section */}
        <div className="container mx-auto bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-12 border border-border mb-16">
          <h2 className="text-3xl font-display font-bold text-center mb-12">
            Proven Track Record
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-display font-bold text-primary mb-2">500+</div>
              <div className="text-sm text-muted-foreground">Active Clients</div>
            </div>
            <div>
              <div className="text-4xl font-display font-bold text-secondary mb-2">50K+</div>
              <div className="text-sm text-muted-foreground">Monthly Shipments</div>
            </div>
            <div>
              <div className="text-4xl font-display font-bold text-primary mb-2">180+</div>
              <div className="text-sm text-muted-foreground">Countries Served</div>
            </div>
            <div>
              <div className="text-4xl font-display font-bold text-secondary mb-2">99.8%</div>
              <div className="text-sm text-muted-foreground">On-Time Delivery</div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
