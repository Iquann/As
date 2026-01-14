import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Shipment, TrackingEvent } from "@shared/schema";
import { toast } from "sonner";
import { Plus, Trash2 } from "lucide-react";

interface EditShipmentDialogProps {
  shipment: Shipment | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const STATUS_OPTIONS = [
  "Pending",
  "Processing",
  "Picked Up",
  "In Transit",
  "Out for Delivery",
  "Delivered",
  "Delayed",
  "On Hold",
  "Customs Clearance",
  "Exception",
  "Returned"
];

export function EditShipmentDialog({ shipment, open, onOpenChange }: EditShipmentDialogProps) {
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({
    status: "",
    estimatedDelivery: "",
    origin: "",
    destination: "",
    weight: "",
    pieces: "",
    serviceType: "",
  });
  const [events, setEvents] = useState<TrackingEvent[]>([]);
  const [newEvent, setNewEvent] = useState({ status: "", location: "" });

  useEffect(() => {
    if (shipment) {
      setFormData({
        status: shipment.status,
        estimatedDelivery: shipment.estimatedDelivery,
        origin: shipment.origin,
        destination: shipment.destination,
        weight: shipment.weight,
        pieces: shipment.pieces,
        serviceType: shipment.serviceType,
      });
      setEvents(shipment.events || []);
    }
  }, [shipment]);

  const updateMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await fetch(`/api/admin/shipments/${shipment?.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to update shipment");
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-shipments"] });
      toast.success("Shipment updated successfully");
      onOpenChange(false);
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });

  const handleAddEvent = () => {
    if (!newEvent.status || !newEvent.location) return;
    
    const event: TrackingEvent = {
      date: new Date().toLocaleString(),
      location: newEvent.location,
      status: newEvent.status,
      completed: true,
    };
    
    setEvents([event, ...events]);
    setNewEvent({ status: "", location: "" });
  };

  const handleRemoveEvent = (index: number) => {
    setEvents(events.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateMutation.mutate({
      ...formData,
      events,
    });
  };

  if (!shipment) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Shipment: {shipment.trackingNumber}</DialogTitle>
          <DialogDescription>
            Update shipment details and tracking events
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Info */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select 
                value={formData.status} 
                onValueChange={(value) => setFormData({ ...formData, status: value })}
              >
                <SelectTrigger data-testid="select-edit-status">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {STATUS_OPTIONS.map((status) => (
                    <SelectItem key={status} value={status}>{status}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="serviceType">Service Type</Label>
              <Select 
                value={formData.serviceType} 
                onValueChange={(value) => setFormData({ ...formData, serviceType: value })}
              >
                <SelectTrigger data-testid="select-edit-service">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Ocean Freight">Ocean Freight</SelectItem>
                  <SelectItem value="Air Freight">Air Freight</SelectItem>
                  <SelectItem value="Ground Transport">Ground Transport</SelectItem>
                  <SelectItem value="Express">Express</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="origin">Origin</Label>
              <Input
                value={formData.origin}
                onChange={(e) => setFormData({ ...formData, origin: e.target.value })}
                data-testid="input-edit-origin"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="destination">Destination</Label>
              <Input
                value={formData.destination}
                onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                data-testid="input-edit-destination"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="weight">Weight</Label>
              <Input
                value={formData.weight}
                onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                data-testid="input-edit-weight"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="pieces">Pieces</Label>
              <Input
                value={formData.pieces}
                onChange={(e) => setFormData({ ...formData, pieces: e.target.value })}
                data-testid="input-edit-pieces"
              />
            </div>

            <div className="col-span-2 space-y-2">
              <Label htmlFor="estimatedDelivery">Estimated Delivery</Label>
              <Input
                value={formData.estimatedDelivery}
                onChange={(e) => setFormData({ ...formData, estimatedDelivery: e.target.value })}
                data-testid="input-edit-delivery"
              />
            </div>
          </div>

          {/* Add New Event */}
          <div className="border-t pt-4">
            <Label className="text-base font-semibold">Add Tracking Event</Label>
            <div className="flex gap-2 mt-2">
              <Input
                placeholder="Status (e.g., Arrived at Hub)"
                value={newEvent.status}
                onChange={(e) => setNewEvent({ ...newEvent, status: e.target.value })}
                className="flex-1"
                data-testid="input-new-event-status"
              />
              <Input
                placeholder="Location"
                value={newEvent.location}
                onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
                className="flex-1"
                data-testid="input-new-event-location"
              />
              <Button type="button" onClick={handleAddEvent} variant="secondary" data-testid="button-add-event">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Event History */}
          <div className="space-y-2">
            <Label className="text-base font-semibold">Tracking History</Label>
            <div className="border rounded-lg divide-y max-h-48 overflow-y-auto">
              {events.length === 0 ? (
                <div className="p-4 text-center text-muted-foreground text-sm">
                  No tracking events yet
                </div>
              ) : (
                events.map((event, index) => (
                  <div key={index} className="p-3 flex justify-between items-start">
                    <div>
                      <div className="font-medium">{event.status}</div>
                      <div className="text-sm text-muted-foreground">
                        {event.location} • {event.date}
                      </div>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => handleRemoveEvent(index)}
                      data-testid={`button-remove-event-${index}`}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                ))
              )}
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button 
              type="submit" 
              className="bg-secondary hover:bg-secondary/90"
              disabled={updateMutation.isPending}
              data-testid="button-save-shipment"
            >
              {updateMutation.isPending ? "Saving..." : "Save Changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
