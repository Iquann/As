import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Plane, Ship, Truck, Warehouse, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Plane,
    title: "Air Freight",
    description: "Expedited global shipping for time-critical cargo. Daily flights to major hubs worldwide.",
    color: "text-blue-500",
  },
  {
    icon: Ship,
    title: "Ocean Freight",
    description: "Cost-effective FCL and LCL solutions for large volume international logistics.",
    color: "text-cyan-600",
  },
  {
    icon: Truck,
    title: "Ground Transport",
    description: "Reliable nationwide trucking and rail networks for last-mile and cross-border delivery.",
    color: "text-orange-500",
  },
  {
    icon: Warehouse,
    title: "Warehousing",
    description: "Strategic storage and distribution centers with advanced inventory management systems.",
    color: "text-purple-500",
  },
];

export function Services() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-sm font-semibold text-secondary tracking-widest uppercase mb-2">Our Capabilities</h2>
            <h3 className="text-3xl md:text-4xl font-display font-bold text-foreground">
              Comprehensive Logistics Solutions
            </h3>
            <p className="mt-4 text-muted-foreground text-lg">
              From urgent air freight to complex project cargo, our network is built to handle the impossible.
            </p>
          </div>
          <Button variant="outline" className="group">
            View All Services
            <ArrowUpRight className="ml-2 h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-lg transition-shadow border-muted/60 bg-card/50">
              <CardHeader>
                <div className={`w-12 h-12 rounded-lg bg-muted flex items-center justify-center mb-4 group-hover:bg-primary/5 transition-colors`}>
                  <service.icon className={`h-6 w-6 ${service.color}`} />
                </div>
                <CardTitle className="font-display text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {service.description}
                </CardDescription>
                <div className="mt-6 flex items-center text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                  Learn more <ArrowUpRight className="ml-1 h-3 w-3" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
