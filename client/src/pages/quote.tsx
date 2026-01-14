import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Check, ChevronRight, Package, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useMutation } from "@tanstack/react-query";
import { insertQuoteSchema, type InsertQuote } from "@shared/schema";
import { toast } from "sonner";

export default function QuotePage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    origin: "",
    destination: "",
    mode: "ocean",
    cargoType: "general",
    weight: "",
    dimensions: "",
    name: "",
    email: "",
    company: "",
    phone: ""
  });

  const quoteMutation = useMutation({
    mutationFn: async (data: InsertQuote) => {
      const response = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to submit quote");
      }
      return response.json();
    },
    onSuccess: () => {
      setStep(4);
      toast.success("Quote request submitted successfully");
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });

  const nextStep = () => setStep(s => Math.min(s + 1, 3));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    quoteMutation.mutate(formData);
  };

  const StepIndicator = () => (
    <div className="flex justify-between items-center mb-8 max-w-md mx-auto relative">
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-muted -z-10" />
      {[1, 2, 3].map((s) => (
        <div 
          key={s}
          className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors duration-300 ${
            step >= s 
              ? "bg-primary text-primary-foreground" 
              : "bg-muted text-muted-foreground border-2 border-background"
          }`}
        >
          {step > s ? <Check className="h-5 w-5" /> : s}
        </div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24 pb-16 px-4 container mx-auto flex items-center justify-center">
        <div className="w-full max-w-2xl">
          
          <div className="text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-display font-bold mb-4">Request a Freight Quote</h1>
            <p className="text-muted-foreground">Get competitive pricing for your global shipping needs.</p>
          </div>

          <StepIndicator />

          <Card className="border-muted/60 shadow-lg">
            <CardContent className="p-6 md:p-8">
              <AnimatePresence mode="wait">
                
                {/* STEP 1: ROUTE */}
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div className="space-y-4">
                      <h2 className="text-xl font-bold flex items-center gap-2">
                        <MapPin className="h-5 w-5 text-secondary" /> 
                        Where are we shipping?
                      </h2>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Origin City/Port</Label>
                          <Input 
                            placeholder="e.g. Shanghai, CN" 
                            value={formData.origin}
                            onChange={(e) => setFormData({ ...formData, origin: e.target.value })}
                            data-testid="input-origin"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Destination City/Port</Label>
                          <Input 
                            placeholder="e.g. Los Angeles, US" 
                            value={formData.destination}
                            onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                            data-testid="input-destination"
                          />
                        </div>
                      </div>

                      <div className="space-y-2 pt-4">
                        <Label>Preferred Transport Mode</Label>
                        <Tabs 
                          value={formData.mode} 
                          onValueChange={(value) => setFormData({ ...formData, mode: value })}
                          className="w-full"
                        >
                          <TabsList className="grid w-full grid-cols-3">
                            <TabsTrigger value="ocean">Ocean</TabsTrigger>
                            <TabsTrigger value="air">Air</TabsTrigger>
                            <TabsTrigger value="ground">Ground</TabsTrigger>
                          </TabsList>
                        </Tabs>
                      </div>
                    </div>
                    
                    <div className="flex justify-end pt-4">
                      <Button onClick={nextStep} className="w-full md:w-auto" data-testid="button-next-1">
                        Next Step <ChevronRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </motion.div>
                )}

                {/* STEP 2: CARGO */}
                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div className="space-y-4">
                      <h2 className="text-xl font-bold flex items-center gap-2">
                        <Package className="h-5 w-5 text-secondary" /> 
                        Cargo Details
                      </h2>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                         <div className="space-y-2">
                           <Label>Commodity Type</Label>
                           <Select 
                             value={formData.cargoType}
                             onValueChange={(value) => setFormData({ ...formData, cargoType: value })}
                           >
                             <SelectTrigger data-testid="select-cargo-type">
                               <SelectValue />
                             </SelectTrigger>
                             <SelectContent>
                               <SelectItem value="general">General Cargo</SelectItem>
                               <SelectItem value="electronics">Electronics</SelectItem>
                               <SelectItem value="perishable">Perishable / Cold Chain</SelectItem>
                               <SelectItem value="hazardous">Hazardous Materials</SelectItem>
                             </SelectContent>
                           </Select>
                         </div>
                         <div className="space-y-2">
                           <Label>Total Weight (kg)</Label>
                           <Input 
                             type="number" 
                             placeholder="0" 
                             value={formData.weight}
                             onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                             data-testid="input-weight"
                           />
                         </div>
                      </div>

                      <div className="space-y-2">
                        <Label>Dimensions (Optional)</Label>
                        <Input 
                          placeholder="e.g., 100x50x30 cm"
                          value={formData.dimensions}
                          onChange={(e) => setFormData({ ...formData, dimensions: e.target.value })}
                          data-testid="input-dimensions"
                        />
                      </div>
                    </div>

                    <div className="flex justify-between pt-4">
                      <Button variant="outline" onClick={prevStep}>Back</Button>
                      <Button onClick={nextStep} data-testid="button-next-2">Next Step <ChevronRight className="ml-2 h-4 w-4" /></Button>
                    </div>
                  </motion.div>
                )}

                {/* STEP 3: CONTACT */}
                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div className="space-y-4">
                      <h2 className="text-xl font-bold">Contact Information</h2>
                      <p className="text-sm text-muted-foreground">Where should we send the quote?</p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Full Name *</Label>
                          <Input 
                            placeholder="John Doe" 
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                            data-testid="input-name"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Company Name</Label>
                          <Input 
                            placeholder="Company Ltd" 
                            value={formData.company}
                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                            data-testid="input-company"
                          />
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <Label>Email Address *</Label>
                        <Input 
                          type="email" 
                          placeholder="john@company.com" 
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          required
                          data-testid="input-email"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label>Phone Number</Label>
                        <Input 
                          type="tel" 
                          placeholder="+1 (555) 000-0000" 
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          data-testid="input-phone"
                        />
                      </div>
                    </div>

                    <div className="flex justify-between pt-4">
                      <Button variant="outline" onClick={prevStep}>Back</Button>
                      <Button 
                        className="bg-secondary hover:bg-secondary/90 text-white" 
                        onClick={handleSubmit}
                        disabled={quoteMutation.isPending}
                        data-testid="button-submit"
                      >
                        {quoteMutation.isPending ? "Submitting..." : "Submit Request"}
                      </Button>
                    </div>
                  </motion.div>
                )}

                {/* SUCCESS STATE */}
                {step === 4 && (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-10"
                  >
                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Check className="h-10 w-10" />
                    </div>
                    <h2 className="text-2xl font-bold mb-2">Request Received!</h2>
                    <p className="text-muted-foreground max-w-sm mx-auto mb-8">
                      Thank you. Our team is analyzing your route and cargo details. You will receive a formal quote via email within 24 hours.
                    </p>
                    <Button variant="outline" onClick={() => window.location.href = "/"}>
                      Return Home
                    </Button>
                  </motion.div>
                )}

              </AnimatePresence>
            </CardContent>
          </Card>

        </div>
      </main>
      <Footer />
    </div>
  );
}
