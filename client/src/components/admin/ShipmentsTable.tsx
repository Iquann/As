import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Trash2, Edit } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EditShipmentDialog } from "./EditShipmentDialog";
import type { Shipment } from "@shared/schema";

export function ShipmentsTable() {
  const queryClient = useQueryClient();
  const [editingShipment, setEditingShipment] = useState<Shipment | null>(null);

  const { data: shipments, isLoading } = useQuery<Shipment[]>({
    queryKey: ["admin-shipments"],
    queryFn: async () => {
      const response = await fetch("/api/admin/shipments");
      if (!response.ok) throw new Error("Failed to fetch shipments");
      return response.json();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await fetch(`/api/admin/shipments/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Failed to delete shipment");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-shipments"] });
    },
  });

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      "In Transit": "default",
      "Delivered": "secondary",
      "Pending": "outline",
      "Processing": "default",
      "Picked Up": "default",
      "Out for Delivery": "default",
      "Delayed": "destructive",
      "On Hold": "outline",
      "Customs Clearance": "outline",
      "Exception": "destructive",
      "Returned": "destructive",
    };
    return <Badge variant={variants[status] || "default"}>{status}</Badge>;
  };

  if (isLoading) {
    return <div className="text-center py-8 text-muted-foreground">Loading shipments...</div>;
  }

  if (!shipments || shipments.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <p className="text-muted-foreground">No shipments found. Create your first shipment to get started.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>All Shipments ({shipments.length})</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Tracking #</TableHead>
              <TableHead>Origin</TableHead>
              <TableHead>Destination</TableHead>
              <TableHead>Service</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Est. Delivery</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {shipments.map((shipment) => (
              <TableRow key={shipment.id} data-testid={`row-shipment-${shipment.id}`}>
                <TableCell className="font-mono font-medium">{shipment.trackingNumber}</TableCell>
                <TableCell>{shipment.origin}</TableCell>
                <TableCell>{shipment.destination}</TableCell>
                <TableCell>{shipment.serviceType}</TableCell>
                <TableCell>{getStatusBadge(shipment.status)}</TableCell>
                <TableCell>{shipment.estimatedDelivery}</TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => setEditingShipment(shipment)}
                      data-testid={`button-edit-${shipment.id}`}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon"
                      onClick={() => deleteMutation.mutate(shipment.id)}
                      disabled={deleteMutation.isPending}
                      data-testid={`button-delete-${shipment.id}`}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
      
      <EditShipmentDialog 
        shipment={editingShipment} 
        open={!!editingShipment} 
        onOpenChange={(open) => !open && setEditingShipment(null)} 
      />
    </Card>
  );
}
