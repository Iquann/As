import heroBg from "@assets/generated_images/cinematic_logistics_port_background_at_dusk_with_cargo_containers.png";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Search, Globe } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";

export function Hero() {
  return (
    <div className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-primary/95">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-60 mix-blend-overlay"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-primary/30 via-primary/60 to-background" />
      
      {/* Grid Overlay for Tech Feel */}
      <div className="absolute inset-0 z-0 opacity-10" 
        style={{ 
          backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }} 
      />

      <div className="container relative z-10 mx-auto px-4 pt-20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-6">
              <Globe className="h-3 w-3" />
              <span>Global Network Expanded: Now serving 50+ Countries</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white tracking-tight leading-[1.1]">
              Moving the World,<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-orange-300">
                One Shipment at a Time.
              </span>
            </h1>
            
            <p className="text-xl text-slate-300 max-w-2xl mx-auto mt-6">
              End-to-end supply chain visibility for businesses that never stop. 
              Experience precision logistics with real-time tracking and automated quoting.
            </p>
          </motion.div>

          {/* Tracking Box */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-xl mx-auto mt-12"
          >
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-2 rounded-xl shadow-2xl flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-white/50" />
                <Input 
                  placeholder="Enter Shipment ID / Tracking Number" 
                  className="pl-10 h-12 bg-transparent border-white/10 text-white placeholder:text-white/50 focus-visible:ring-secondary focus-visible:border-secondary"
                />
              </div>
              <Link href="/tracking">
                <Button size="lg" className="h-12 bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold px-8 shadow-lg shadow-orange-900/20">
                  Track Cargo
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="mt-3 flex justify-center gap-6 text-sm text-slate-400">
              <span>Recently Tracked:</span>
              <button className="hover:text-white transition-colors border-b border-dashed border-slate-600 hover:border-white">SH-88291</button>
              <button className="hover:text-white transition-colors border-b border-dashed border-slate-600 hover:border-white">US-99102</button>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
