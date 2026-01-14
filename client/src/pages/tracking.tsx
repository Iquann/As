import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Search, MapPin, CheckCircle2, Ship } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Shipment } from "@shared/schema";

export default function TrackingPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [trackingNumber, setTrackingNumber] = useState("");

  const { data: shipment, isLoading, error } = useQuery<Shipment>({
    queryKey: ["shipment", trackingNumber],
    queryFn: async () => {
      if (!trackingNumber) throw new Error("No tracking number");
      const response = await fetch(`/api/shipments/track/${trackingNumber}`);
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error("Shipment not found");
        }
        throw new Error("Failed to fetch shipment");
      }
      return response.json();
    },
    enabled: !!trackingNumber,
    retry: false,
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setTrackingNumber(searchQuery.trim());
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24 pb-16 px-4 container mx-auto">
        {/* Search Header */}
        <div className="max-w-3xl mx-auto mb-12 text-center">
          <h1 className="text-3xl font-display font-bold mb-6">Track Your Shipment</h1>
          <form onSubmit={handleSearch} className="flex gap-2 max-w-xl mx-auto">
            <div className="relative flex-grow">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Enter Tracking Number (e.g., SH-88291)" 
                className="pl-10 h-12"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                data-testid="input-tracking-search"
              />
            </div>
            <Button type="submit" size="lg" className="h-12 px-8 bg-secondary hover:bg-secondary/90 text-white font-semibold" data-testid="button-track">
              Track
            </Button>
          </form>
        </div>

        {/* Results View */}
        {error && (
          <Card className="max-w-2xl mx-auto border-destructive/50">
            <CardContent className="py-12 text-center">
              <p className="text-destructive font-medium">Shipment not found</p>
              <p className="text-muted-foreground text-sm mt-2">Please check your tracking number and try again.</p>
            </CardContent>
          </Card>
        )}

        {isLoading && trackingNumber && (
          <div className="text-center py-12 text-muted-foreground">Loading shipment details...</div>
        )}

        {shipment && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            
            {/* Left Column: Status & Timeline */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="border-t-4 border-t-secondary overflow-hidden">
                <CardHeader className="bg-muted/30 pb-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="text-sm text-muted-foreground font-medium mb-1">Tracking Number</div>
                      <CardTitle className="text-3xl font-mono text-primary" data-testid="text-tracking-number">{shipment.trackingNumber}</CardTitle>
                    </div>
                    <div className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-bold flex items-center gap-1">
                      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                      {shipment.status.toUpperCase()}
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="pt-6">
                  <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8 px-4">
                    <div className="text-center md:text-left">
                      <div className="text-sm text-muted-foreground mb-1">Origin</div>
                      <div className="text-xl font-bold">{shipment.origin}</div>
                    </div>
                    
                    <div className="flex-1 w-full flex flex-col items-center">
                      <div className="w-full h-1 bg-muted relative my-2">
                        <div className="absolute left-0 top-0 h-full bg-secondary w-2/3" />
                        <div className="absolute left-2/3 top-1/2 -translate-y-1/2 bg-white border-2 border-secondary p-1 rounded-full text-secondary">
                          <Ship className="h-4 w-4" />
                        </div>
                      </div>
                      <div className="text-xs text-muted-foreground font-medium">Estimated Arrival: {shipment.estimatedDelivery}</div>
                    </div>

                    <div className="text-center md:text-right">
                      <div className="text-sm text-muted-foreground mb-1">Destination</div>
                      <div className="text-xl font-bold">{shipment.destination}</div>
                    </div>
                  </div>

                  <Separator className="my-6" />

                  <div className="space-y-8 relative pl-4 border-l border-border ml-2">
                    {shipment.events.map((event, index) => (
                      <div key={index} className="relative pl-6">
                        <div className={`absolute -left-[21px] top-1 h-3 w-3 rounded-full border-2 ${event.completed ? "bg-primary border-primary" : "bg-background border-muted-foreground"}`} />
                        
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1">
                          <div>
                            <div className={`font-medium ${event.completed ? "text-foreground" : "text-muted-foreground"}`}>
                              {event.status}
                            </div>
                            <div className="text-sm text-muted-foreground">{event.location}</div>
                          </div>
                          <div className="text-sm text-muted-foreground font-mono bg-muted/30 px-2 py-1 rounded self-start">
                            {event.date}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column: Details & Map */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Shipment Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between py-2 border-b border-border/50">
                    <span className="text-muted-foreground text-sm">Service Type</span>
                    <span className="font-medium flex items-center gap-2">
                      <Ship className="h-4 w-4" /> {shipment.serviceType}
                    </span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border/50">
                    <span className="text-muted-foreground text-sm">Total Weight</span>
                    <span className="font-medium">{shipment.weight}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border/50">
                    <span className="text-muted-foreground text-sm">Total Pieces</span>
                    <span className="font-medium">{shipment.pieces}</span>
                  </div>
                </CardContent>
              </Card>

              <div className="rounded-xl overflow-hidden border border-border bg-muted h-64 relative flex items-center justify-center group cursor-pointer">
                <div className="absolute inset-0 bg-primary/10 group-hover:bg-primary/5 transition-colors" />
                <MapPin className="h-10 w-10 text-primary animate-bounce relative z-10" />
                <span className="absolute bottom-4 text-xs font-medium text-muted-foreground bg-background/80 px-2 py-1 rounded">
                  Live Map View
                </span>
              </div>
              
              <Card className="bg-blue-50 border-blue-100 dark:bg-blue-950/20 dark:border-blue-900">
                <CardContent className="pt-6">
                  <div className="flex gap-4">
                    <div className="p-2 bg-blue-100 text-blue-600 rounded-lg h-fit dark:bg-blue-900 dark:text-blue-300">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-blue-900 dark:text-blue-100 mb-1">On Schedule</h4>
                      <p className="text-sm text-blue-700 dark:text-blue-300">
                        Your shipment is proceeding as planned. No delays reported at this time.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

          </div>
        )}

        {!trackingNumber && !error && (
          <Card className="max-w-2xl mx-auto">
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">Enter a tracking number to view shipment details</p>
            </CardContent>
          </Card>
        )}
      </main>
      <Footer />
    </div>
  );
}
