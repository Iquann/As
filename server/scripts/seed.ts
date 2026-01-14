import { db } from "../db";
import { shipments } from "@shared/schema";

async function seed() {
  console.log("Seeding database...");

  // Sample shipments
  const sampleShipments = [
    {
      trackingNumber: "SH-88291",
      origin: "Shanghai, CN",
      destination: "Los Angeles, US",
      status: "In Transit",
      serviceType: "Ocean Freight",
      weight: "4,500 kg",
      pieces: "3 Pallets",
      estimatedDelivery: "Jan 24, 2026",
      events: [
        { date: "Jan 14, 10:00 AM", location: "Pacific Ocean", status: "Vessel in Transit", completed: false },
        { date: "Jan 10, 08:30 PM", location: "Shanghai Port", status: "Vessel Departure", completed: true },
        { date: "Jan 08, 02:15 PM", location: "Shanghai Port", status: "Loaded on Vessel", completed: true },
        { date: "Jan 07, 09:00 AM", location: "Shanghai Warehouse", status: "Received at Origin Facility", completed: true },
      ]
    },
    {
      trackingNumber: "US-99102",
      origin: "New York, US",
      destination: "London, UK",
      status: "Delivered",
      serviceType: "Air Freight",
      weight: "850 kg",
      pieces: "12 Boxes",
      estimatedDelivery: "Jan 12, 2026",
      events: [
        { date: "Jan 12, 03:45 PM", location: "London Heathrow", status: "Delivered Successfully", completed: true },
        { date: "Jan 12, 09:20 AM", location: "London Heathrow", status: "Customs Cleared", completed: true },
        { date: "Jan 11, 11:30 PM", location: "London Heathrow", status: "Aircraft Arrived", completed: true },
        { date: "Jan 11, 02:00 PM", location: "JFK Airport", status: "Aircraft Departure", completed: true },
        { date: "Jan 11, 08:00 AM", location: "New York Warehouse", status: "Loaded on Aircraft", completed: true },
      ]
    },
    {
      trackingNumber: "EU-44567",
      origin: "Rotterdam, NL",
      destination: "Singapore, SG",
      status: "Pending",
      serviceType: "Ocean Freight",
      weight: "12,000 kg",
      pieces: "1 Container (40ft)",
      estimatedDelivery: "Feb 05, 2026",
      events: [
        { date: "Jan 14, 02:00 PM", location: "Rotterdam Port", status: "Awaiting Vessel", completed: false },
        { date: "Jan 13, 04:00 PM", location: "Rotterdam Warehouse", status: "Shipment Prepared", completed: true },
      ]
    }
  ];

  try {
    await db.insert(shipments).values(sampleShipments);
    console.log("✅ Sample shipments created successfully!");
  } catch (error: any) {
    if (error.code === '23505') {
      console.log("ℹ️  Sample data already exists, skipping seed.");
    } else {
      console.error("Error seeding database:", error);
      throw error;
    }
  }

  console.log("Seed complete!");
  process.exit(0);
}

seed().catch((error) => {
  console.error("Seed failed:", error);
  process.exit(1);
});
