import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Search, MapPin, CheckCircle2, Ship, Bell, Plane, Truck, Mail } from "lucide-react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import type { Shipment } from "@shared/schema";

export default function TrackingPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [trackingNumber, setTrackingNumber] = useState("");
  const [subscribeEmail, setSubscribeEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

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

  const subscribeMutation = useMutation({
    mutationFn: async (data: { email: string; trackingNumber: string }) => {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("Failed to subscribe");
      return response.json();
    },
    onSuccess: () => {
      setIsSubscribed(true);
      toast.success("You will receive email updates for this shipment!");
    },
    onError: () => {
      toast.error("Failed to subscribe. Please try again.");
    },
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setTrackingNumber(searchQuery.trim());
      setIsSubscribed(false);
    }
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (subscribeEmail && trackingNumber) {
      subscribeMutation.mutate({ email: subscribeEmail, trackingNumber });
    }
  };

  const getTransportIcon = (serviceType: string) => {
    if (serviceType.toLowerCase().includes("air")) return Plane;
    if (serviceType.toLowerCase().includes("ground") || serviceType.toLowerCase().includes("truck")) return Truck;
    return Ship;
  };

  const getProgressPercent = (status: string) => {
    const statusProgress: Record<string, number> = {
      "Pending": 10,
      "Processing": 20,
      "Picked Up": 30,
      "In Transit": 60,
      "Customs Clearance": 70,
      "Out for Delivery": 85,
      "Delivered": 100,
    };
    return statusProgress[status] || 50;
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
                    <div className={`px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1 ${
                      shipment.status === "Delivered" 
                        ? "bg-green-100 text-green-700" 
                        : shipment.status === "Delayed" || shipment.status === "Exception"
                        ? "bg-red-100 text-red-700"
                        : "bg-blue-100 text-blue-700"
                    }`}>
                      <div className={`w-2 h-2 rounded-full animate-pulse ${
                        shipment.status === "Delivered" ? "bg-green-500" 
                        : shipment.status === "Delayed" || shipment.status === "Exception" ? "bg-red-500"
                        : "bg-blue-500"
                      }`} />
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
                      <div className="w-full h-2 bg-muted rounded-full relative my-2 overflow-hidden">
                        <div 
                          className="absolute left-0 top-0 h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-500" 
                          style={{ width: `${getProgressPercent(shipment.status)}%` }}
                        />
                        <div 
                          className="absolute top-1/2 -translate-y-1/2 bg-white border-2 border-secondary p-1.5 rounded-full text-secondary shadow-lg transition-all duration-500"
                          style={{ left: `calc(${getProgressPercent(shipment.status)}% - 16px)` }}
                        >
                          {(() => {
                            const Icon = getTransportIcon(shipment.serviceType);
                            return <Icon className="h-4 w-4" />;
                          })()}
                        </div>
                      </div>
                      <div className="text-xs text-muted-foreground font-medium mt-2">Estimated Arrival: {shipment.estimatedDelivery}</div>
                    </div>

                    <div className="text-center md:text-right">
                      <div className="text-sm text-muted-foreground mb-1">Destination</div>
                      <div className="text-xl font-bold">{shipment.destination}</div>
                    </div>
                  </div>

                  <Separator className="my-6" />

                  <div className="space-y-8 relative pl-4 border-l-2 border-border ml-2">
                    {shipment.events.map((event, index) => (
                      <div key={index} className="relative pl-6">
                        <div className={`absolute -left-[25px] top-1 h-4 w-4 rounded-full border-2 flex items-center justify-center ${
                          event.completed 
                            ? "bg-primary border-primary" 
                            : "bg-background border-muted-foreground"
                        }`}>
                          {event.completed && <CheckCircle2 className="h-3 w-3 text-white" />}
                        </div>
                        
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1">
                          <div>
                            <div className={`font-medium ${event.completed ? "text-foreground" : "text-muted-foreground"}`}>
                              {event.status}
                            </div>
                            <div className="text-sm text-muted-foreground flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {event.location}
                            </div>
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

            {/* Right Column: Details, Map & Notifications */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Shipment Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between py-2 border-b border-border/50">
                    <span className="text-muted-foreground text-sm">Service Type</span>
                    <span className="font-medium flex items-center gap-2">
                      {(() => {
                        const Icon = getTransportIcon(shipment.serviceType);
                        return <Icon className="h-4 w-4" />;
                      })()}
                      {shipment.serviceType}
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

              {/* Visual Map */}
              <Card className="overflow-hidden">
                <div className="h-48 bg-gradient-to-br from-primary/20 via-secondary/10 to-accent/20 relative">
                  <div className="absolute inset-0" style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                  }} />
                  
                  {/* Route Line */}
                  <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 100" preserveAspectRatio="none">
                    <path 
                      d="M 20 70 Q 100 20 180 50" 
                      stroke="hsl(var(--secondary))" 
                      strokeWidth="2" 
                      strokeDasharray="5,5"
                      fill="none"
                      className="animate-pulse"
                    />
                  </svg>
                  
                  {/* Origin Point */}
                  <div className="absolute left-4 bottom-6 flex flex-col items-center">
                    <div className="w-4 h-4 bg-primary rounded-full border-2 border-white shadow-lg" />
                    <span className="text-xs font-medium mt-1 bg-white/80 px-1 rounded">{shipment.origin.split(",")[0]}</span>
                  </div>
                  
                  {/* Current Position */}
                  <div className="absolute left-1/2 top-1/3 -translate-x-1/2 flex flex-col items-center animate-bounce">
                    <div className="p-2 bg-secondary text-white rounded-full shadow-lg">
                      {(() => {
                        const Icon = getTransportIcon(shipment.serviceType);
                        return <Icon className="h-5 w-5" />;
                      })()}
                    </div>
                  </div>
                  
                  {/* Destination Point */}
                  <div className="absolute right-4 top-8 flex flex-col items-center">
                    <div className="w-4 h-4 bg-accent rounded-full border-2 border-white shadow-lg" />
                    <span className="text-xs font-medium mt-1 bg-white/80 px-1 rounded">{shipment.destination.split(",")[0]}</span>
                  </div>
                </div>
              </Card>

              {/* Notification Subscription */}
              <Card className="bg-gradient-to-br from-secondary/5 to-primary/5 border-secondary/20">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="p-2 bg-secondary/10 text-secondary rounded-lg">
                      <Bell className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">Get Delivery Updates</h4>
                      <p className="text-sm text-muted-foreground">
                        Receive email notifications when your shipment status changes.
                      </p>
                    </div>
                  </div>
                  
                  {isSubscribed ? (
                    <div className="flex items-center gap-2 text-green-600 bg-green-50 p-3 rounded-lg">
                      <CheckCircle2 className="h-5 w-5" />
                      <span className="text-sm font-medium">You're subscribed to updates!</span>
                    </div>
                  ) : (
                    <form onSubmit={handleSubscribe} className="flex gap-2">
                      <div className="relative flex-1">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input 
                          type="email"
                          placeholder="Enter your email" 
                          className="pl-10"
                          value={subscribeEmail}
                          onChange={(e) => setSubscribeEmail(e.target.value)}
                          required
                          data-testid="input-subscribe-email"
                        />
                      </div>
                      <Button 
                        type="submit" 
                        className="bg-secondary hover:bg-secondary/90"
                        disabled={subscribeMutation.isPending}
                        data-testid="button-subscribe"
                      >
                        {subscribeMutation.isPending ? "..." : "Subscribe"}
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
              
              <Card className="bg-blue-50 border-blue-100 dark:bg-blue-950/20 dark:border-blue-900">
                <CardContent className="pt-6">
                  <div className="flex gap-4">
                    <div className="p-2 bg-blue-100 text-blue-600 rounded-lg h-fit dark:bg-blue-900 dark:text-blue-300">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-blue-900 dark:text-blue-100 mb-1">
                        {shipment.status === "Delivered" ? "Delivered!" : "On Schedule"}
                      </h4>
                      <p className="text-sm text-blue-700 dark:text-blue-300">
                        {shipment.status === "Delivered" 
                          ? "Your shipment has been successfully delivered."
                          : "Your shipment is proceeding as planned. No delays reported at this time."
                        }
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
              <div className="mt-4 flex justify-center gap-4 text-sm">
                <button 
                  onClick={() => { setSearchQuery("SH-88291"); setTrackingNumber("SH-88291"); }}
                  className="text-primary hover:underline"
                  data-testid="link-sample-1"
                >
                  Try: SH-88291
                </button>
                <button 
                  onClick={() => { setSearchQuery("US-99102"); setTrackingNumber("US-99102"); }}
                  className="text-primary hover:underline"
                  data-testid="link-sample-2"
                >
                  Try: US-99102
                </button>
              </div>
            </CardContent>
          </Card>
        )}
      </main>
      <Footer />
    </div>
  );
}
