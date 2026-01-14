import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ShipmentsTable } from "@/components/admin/ShipmentsTable";
import { QuotesTable } from "@/components/admin/QuotesTable";
import { CreateShipmentDialog } from "@/components/admin/CreateShipmentDialog";
import { Button } from "@/components/ui/button";
import { Package, FileText, Plus } from "lucide-react";

export default function AdminDashboard() {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24 pb-16 px-4 container mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-display font-bold mb-2">Admin Dashboard</h1>
            <p className="text-muted-foreground">Manage shipments and quote requests</p>
          </div>
          <Button 
            onClick={() => setIsCreateDialogOpen(true)}
            className="bg-secondary hover:bg-secondary/90"
            data-testid="button-create-shipment"
          >
            <Plus className="mr-2 h-4 w-4" />
            Create Shipment
          </Button>
        </div>

        <Tabs defaultValue="shipments" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="shipments" className="flex items-center gap-2">
              <Package className="h-4 w-4" />
              Shipments
            </TabsTrigger>
            <TabsTrigger value="quotes" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Quote Requests
            </TabsTrigger>
          </TabsList>

          <TabsContent value="shipments" className="mt-6">
            <ShipmentsTable />
          </TabsContent>

          <TabsContent value="quotes" className="mt-6">
            <QuotesTable />
          </TabsContent>
        </Tabs>

        <CreateShipmentDialog 
          open={isCreateDialogOpen} 
          onOpenChange={setIsCreateDialogOpen} 
        />
      </main>
      
      <Footer />
    </div>
  );
}
