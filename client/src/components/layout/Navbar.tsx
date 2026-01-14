import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Box, Menu, X } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const NavLinks = () => (
    <>
      <Link href="/services" className="text-sm font-medium hover:text-primary transition-colors">Services</Link>
      <Link href="/tracking" className="text-sm font-medium hover:text-primary transition-colors">Tracking</Link>
      <Link href="/industries" className="text-sm font-medium hover:text-primary transition-colors">Industries</Link>
      <Link href="/company" className="text-sm font-medium hover:text-primary transition-colors">Company</Link>
    </>
  );

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border/40 supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-primary text-primary-foreground p-1.5 rounded-md group-hover:bg-primary/90 transition-colors">
            <Box className="h-5 w-5" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight">Vanguard</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <NavLinks />
        </div>

        <div className="hidden md:flex items-center gap-4">
          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
            Sign In
          </Button>
          <Link href="/quote">
            <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold">
              Get a Quote
            </Button>
          </Link>
        </div>

        {/* Mobile Nav */}
        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col gap-8 mt-8">
                <NavLinks />
                <div className="flex flex-col gap-4 mt-auto">
                  <Button variant="outline" className="w-full">Sign In</Button>
                  <Link href="/quote">
                    <Button className="w-full bg-secondary hover:bg-secondary/90">Get a Quote</Button>
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
