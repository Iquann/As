import { Link } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Target, Users, Award, TrendingUp } from "lucide-react";

export default function CompanyPage() {
  const values = [
    {
      icon: Target,
      title: "Customer First",
      description: "Every decision we make prioritizes your success and satisfaction."
    },
    {
      icon: Users,
      title: "Global Partnership",
      description: "Building lasting relationships with clients, carriers, and communities worldwide."
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Committed to the highest standards in safety, reliability, and service quality."
    },
    {
      icon: TrendingUp,
      title: "Innovation",
      description: "Leveraging technology and data to continuously improve logistics solutions."
    }
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24 pb-16 px-4">
        {/* Hero Section */}
        <div className="container mx-auto text-center mb-20">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">
            About Vanguard Logistics
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Founded in 1998, Vanguard Logistics has grown from a regional freight forwarder to a global leader in integrated supply chain solutions. With offices across six continents and a network spanning over 180 countries, we move the world's goods with precision, speed, and care.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <Card className="border-l-4 border-l-primary">
            <CardContent className="pt-8">
              <h2 className="text-2xl font-display font-bold mb-4">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed">
                To deliver seamless, reliable logistics solutions that empower businesses to thrive in a connected global economy. We bridge distances, simplify complexity, and turn supply chain challenges into competitive advantages.
              </p>
            </CardContent>
          </Card>
          
          <Card className="border-l-4 border-l-secondary">
            <CardContent className="pt-8">
              <h2 className="text-2xl font-display font-bold mb-4">Our Vision</h2>
              <p className="text-muted-foreground leading-relaxed">
                To be the world's most trusted logistics partner—recognized for innovation, sustainability, and unwavering commitment to customer success. We envision a future where global trade flows effortlessly, enabled by intelligent technology and human expertise.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Core Values */}
        <div className="container mx-auto mb-20">
          <h2 className="text-3xl font-display font-bold text-center mb-12">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow" data-testid={`card-value-${index}`}>
                  <CardContent className="pt-8">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="font-bold text-lg mb-2">{value.title}</h3>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Timeline */}
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-display font-bold text-center mb-12">Our Journey</h2>
          <div className="space-y-8 border-l-2 border-border pl-8">
            <div className="relative">
              <div className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-primary border-4 border-background" />
              <div className="font-bold text-primary mb-1">1998</div>
              <div className="font-semibold mb-1">Company Founded</div>
              <div className="text-sm text-muted-foreground">
                Started operations with a single warehouse in Singapore and a vision to connect Asia to the world.
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-primary border-4 border-background" />
              <div className="font-bold text-primary mb-1">2005</div>
              <div className="font-semibold mb-1">Global Expansion</div>
              <div className="text-sm text-muted-foreground">
                Opened offices in Europe and North America, establishing a truly global network.
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-primary border-4 border-background" />
              <div className="font-bold text-primary mb-1">2012</div>
              <div className="font-semibold mb-1">Technology Innovation</div>
              <div className="text-sm text-muted-foreground">
                Launched our proprietary tracking platform, providing real-time visibility across all shipments.
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-primary border-4 border-background" />
              <div className="font-bold text-primary mb-1">2018</div>
              <div className="font-semibold mb-1">Sustainability Commitment</div>
              <div className="text-sm text-muted-foreground">
                Achieved carbon-neutral operations and launched green logistics initiatives.
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-secondary border-4 border-background" />
              <div className="font-bold text-secondary mb-1">2026</div>
              <div className="font-semibold mb-1">Today</div>
              <div className="text-sm text-muted-foreground">
                Serving 500+ clients globally with 50,000+ monthly shipments and a team of 2,000+ logistics professionals.
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="container mx-auto max-w-3xl text-center bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-12 border border-border mt-20">
          <h2 className="text-3xl font-display font-bold mb-4">
            Ready to Partner With Us?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Join hundreds of businesses who trust Vanguard Logistics to move their products around the world.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote">
              <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white" data-testid="button-get-quote">
                Get a Free Quote
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" data-testid="button-contact">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
