import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Search, MapPin, Package, Calendar, Clock, CheckCircle2, Circle, Truck, Ship, Plane } from "lucide-react";
import { motion } from "framer-motion";

// Mock Data
const MOCK_SHIPMENT = {
  id: "SH-88291",
  origin: "Shanghai, CN",
  destination: "Los Angeles, US",
  status: "In Transit",
  estimatedDelivery: "Oct 24, 2025",
  service: "Ocean Freight",
  weight: "4,500 kg",
  pieces: "3 Pallets",
  events: [
    { date: "Oct 12, 10:00 AM", location: "Los Angeles Port", status: "Customs Clearance Pending", completed: false },
    { date: "Oct 10, 08:30 PM", location: "Pacific Ocean", status: "Vessel Departure", completed: true },
    { date: "Oct 08, 02:15 PM", location: "Shanghai Port", status: "Loaded on Vessel", completed: true },
    { date: "Oct 07, 09:00 AM", location: "Shanghai Warehouse", status: "Received at Origin Facility", completed: true },
  ]
};

export default function TrackingPage() {
  const [trackingId, setTrackingId] = useState("SH-88291");
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would fetch data. For now, we just mock the interaction.
    if(searchQuery) setTrackingId(searchQuery);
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
              />
            </div>
            <Button type="submit" size="lg" className="h-12 px-8 bg-secondary hover:bg-secondary/90 text-white font-semibold">
              Track
            </Button>
          </form>
        </div>

        {/* Results View */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          
          {/* Left Column: Status & Timeline */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-t-4 border-t-secondary overflow-hidden">
              <CardHeader className="bg-muted/30 pb-4">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="text-sm text-muted-foreground font-medium mb-1">Tracking Number</div>
                    <CardTitle className="text-3xl font-mono text-primary">{trackingId}</CardTitle>
                  </div>
                  <div className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-bold flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    IN TRANSIT
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="pt-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8 px-4">
                  <div className="text-center md:text-left">
                    <div className="text-sm text-muted-foreground mb-1">Origin</div>
                    <div className="text-xl font-bold">{MOCK_SHIPMENT.origin}</div>
                    <div className="text-sm text-muted-foreground">Oct 07, 2025</div>
                  </div>
                  
                  <div className="flex-1 w-full flex flex-col items-center">
                    <div className="w-full h-1 bg-muted relative my-2">
                      <div className="absolute left-0 top-0 h-full bg-secondary w-2/3" />
                      <div className="absolute left-2/3 top-1/2 -translate-y-1/2 bg-white border-2 border-secondary p-1 rounded-full text-secondary">
                        <Ship className="h-4 w-4" />
                      </div>
                    </div>
                    <div className="text-xs text-muted-foreground font-medium">Estimated Arrival: {MOCK_SHIPMENT.estimatedDelivery}</div>
                  </div>

                  <div className="text-center md:text-right">
                    <div className="text-sm text-muted-foreground mb-1">Destination</div>
                    <div className="text-xl font-bold">{MOCK_SHIPMENT.destination}</div>
                  </div>
                </div>

                <Separator className="my-6" />

                <div className="space-y-8 relative pl-4 border-l border-border ml-2">
                  {MOCK_SHIPMENT.events.map((event, index) => (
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
                    <Ship className="h-4 w-4" /> Ocean Freight
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-border/50">
                  <span className="text-muted-foreground text-sm">Total Weight</span>
                  <span className="font-medium">{MOCK_SHIPMENT.weight}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border/50">
                  <span className="text-muted-foreground text-sm">Total Pieces</span>
                  <span className="font-medium">{MOCK_SHIPMENT.pieces}</span>
                </div>
                <div className="pt-4">
                  <Button variant="outline" className="w-full">Download Proof of Delivery</Button>
                </div>
              </CardContent>
            </Card>

            <div className="rounded-xl overflow-hidden border border-border bg-muted h-64 relative flex items-center justify-center group cursor-pointer">
               {/* This would be a real map in production */}
               <div className="absolute inset-0 bg-primary/10 group-hover:bg-primary/5 transition-colors" />
               <MapPin className="h-10 w-10 text-primary animate-bounce relative z-10" />
               <span className="absolute bottom-4 text-xs font-medium text-muted-foreground bg-background/80 px-2 py-1 rounded">
                 Live Map View (Mockup)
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
      </main>
      <Footer />
    </div>
  );
}
