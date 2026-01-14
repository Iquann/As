import { Link } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Ship, Plane, Truck, Package2, Globe, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ServicesPage() {
  const services = [
    {
      icon: Ship,
      title: "Ocean Freight",
      description: "Global ocean shipping solutions with FCL and LCL options for all container sizes.",
      features: [
        "Full Container Load (FCL) & Less than Container Load (LCL)",
        "Worldwide port-to-port delivery",
        "Door-to-door services available",
        "Refrigerated & specialized containers"
      ]
    },
    {
      icon: Plane,
      title: "Air Freight",
      description: "Fast and reliable air cargo services for time-sensitive shipments worldwide.",
      features: [
        "Express & standard air freight",
        "Direct and consolidated services",
        "Dangerous goods handling",
        "24/7 tracking and support"
      ]
    },
    {
      icon: Truck,
      title: "Ground Transport",
      description: "Comprehensive road transport solutions for local, regional, and cross-border deliveries.",
      features: [
        "FTL & LTL trucking services",
        "Last-mile delivery",
        "Cross-border customs facilitation",
        "Warehousing & distribution"
      ]
    },
    {
      icon: Package2,
      title: "Customs Brokerage",
      description: "Expert customs clearance and compliance services to keep your shipments moving.",
      features: [
        "Import/export documentation",
        "Tariff classification",
        "Duty & tax calculation",
        "Trade compliance consulting"
      ]
    },
    {
      icon: Globe,
      title: "Supply Chain Solutions",
      description: "End-to-end supply chain management and optimization for your business.",
      features: [
        "Vendor management",
        "Inventory optimization",
        "Multi-modal transport planning",
        "Real-time visibility platform"
      ]
    },
    {
      icon: Shield,
      title: "Specialized Cargo",
      description: "Handling of oversized, hazardous, and high-value cargo with precision and care.",
      features: [
        "Project cargo & heavy lift",
        "Hazardous materials (DG)",
        "Pharma & cold chain",
        "Art & high-value goods"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24 pb-16 px-4">
        {/* Header Section */}
        <div className="container mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Logistics Services
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive freight forwarding and logistics solutions tailored to your business needs. From door to door, anywhere in the world.
          </p>
        </div>

        {/* Services Grid */}
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card key={index} className="hover:shadow-xl transition-shadow duration-300 border-border/50" data-testid={`card-service-${index}`}>
                <CardHeader>
                  <div className="w-12 h-12 bg-secondary/10 text-secondary rounded-lg flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="text-sm flex items-start">
                        <span className="text-secondary mr-2">✓</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="container mx-auto max-w-3xl text-center bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-12 border border-border">
          <h2 className="text-3xl font-display font-bold mb-4">
            Need a Custom Solution?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Our team of logistics experts is ready to design a tailored shipping strategy for your unique requirements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote">
              <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white" data-testid="button-get-quote">
                Get a Free Quote
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" data-testid="button-contact">
                Contact Our Team
              </Button>
            </Link>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
