import { storage } from "./storage";

async function seed() {
  const userId = "demo-user";

  console.log("Seeding database with sample data...");

  // Create sample calls
  const callsData = [
    {
      userId,
      caller: "John Smith",
      phoneNumber: "(555) 123-4567",
      status: "answered" as const,
      duration: "2:45",
      summary: "Customer reporting a leak in the master bedroom after last night's rain.",
      transcript: "Hi, I think I have a leak. I saw some stains on my ceiling this morning.",
      intent: "lead" as const,
      booked: true,
    },
    {
      userId,
      caller: "Sarah Jenkins",
      phoneNumber: "(555) 456-7890",
      status: "answered" as const,
      duration: "4:12",
      summary: "Asking for a quote on full roof replacement. 2500 sqft home. Mentioned hail damage.",
      transcript: "I need someone to come look at my roof. We had hail last week and I think there's damage.",
      intent: "lead" as const,
      booked: true,
    },
    {
      userId,
      caller: "Unknown",
      phoneNumber: "(555) 987-6543",
      status: "missed" as const,
      duration: "0:00",
      summary: "AI attempted callback. Left voicemail.",
      transcript: null,
      intent: "spam" as const,
      booked: false,
    },
    {
      userId,
      caller: "Home Depot",
      phoneNumber: "(800) 555-0000",
      status: "answered" as const,
      duration: "1:30",
      summary: "Order ready for pickup.",
      transcript: "Your order is ready for pickup at the Springfield location.",
      intent: "vendor" as const,
      booked: false,
    },
    {
      userId,
      caller: "Karen White",
      phoneNumber: "(555) 234-5678",
      status: "answered" as const,
      duration: "3:20",
      summary: "Emergency roof repair needed. Shingles blown off during storm.",
      transcript: "Half my roof shingles are gone! We need someone out here ASAP.",
      intent: "lead" as const,
      booked: true,
    },
  ];

  for (const call of callsData) {
    await storage.createCall(call);
  }
  console.log(`✓ Created ${callsData.length} calls`);

  // Create sample leads
  const leadsData = [
    {
      userId,
      name: "Michael Ross",
      phoneNumber: "(555) 111-2222",
      email: "mross@email.com",
      address: "123 Maple Ave, Springfield, MO 65803",
      estimatedValue: 12500,
      stage: "Quoted" as const,
      issueType: "replacement",
      notes: "Interested in architectural shingles. Budget conscious.",
      nextAction: "Follow up on quote",
      lastContactedAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    },
    {
      userId,
      name: "Karen White",
      phoneNumber: "(555) 234-5678",
      email: "kwhite@email.com",
      address: "456 Oak Ln, Shelbyville, MO 65801",
      estimatedValue: 3500,
      stage: "Scheduled" as const,
      issueType: "repair",
      notes: "Emergency repair needed. Storm damage.",
      nextAction: "Perform inspection tomorrow",
      lastContactedAt: new Date(Date.now() - 24 * 60 * 60 * 1000), // Yesterday
    },
    {
      userId,
      name: "James Green",
      phoneNumber: "(555) 345-6789",
      email: "jgreen@email.com",
      address: "789 Pine St, Capital City, MO 65802",
      estimatedValue: 22000,
      stage: "New" as const,
      issueType: "hail",
      notes: "Hail damage from recent storm. Insurance claim.",
      nextAction: "Call to schedule inspection",
      lastContactedAt: new Date(Date.now() - 10 * 60 * 1000), // 10 mins ago
    },
    {
      userId,
      name: "Apex Apartments",
      phoneNumber: "(555) 456-7891",
      email: "manager@apexapts.com",
      address: "500 Main St, Springfield, MO 65803",
      estimatedValue: 45000,
      stage: "Contacted" as const,
      issueType: "replacement",
      notes: "Large commercial job. Multi-building complex.",
      nextAction: "Send detailed proposal and references",
      lastContactedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
    },
    {
      userId,
      name: "Lisa Martinez",
      phoneNumber: "(555) 567-8901",
      email: "lmartinez@email.com",
      address: "321 Elm St, Springfield, MO 65804",
      estimatedValue: 8500,
      stage: "Won" as const,
      issueType: "leak",
      notes: "Leak repair and partial shingle replacement. Paid deposit.",
      nextAction: "Schedule work crew",
      lastContactedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
    },
    {
      userId,
      name: "Robert Chen",
      phoneNumber: "(555) 678-9012",
      email: "rchen@email.com",
      address: "654 Birch Ave, Shelbyville, MO 65801",
      estimatedValue: 15000,
      stage: "Won" as const,
      issueType: "replacement",
      notes: "Full roof replacement. Premium materials. Job completed.",
      nextAction: "Request review",
      lastContactedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 7 days ago
    },
  ];

  for (const lead of leadsData) {
    await storage.createLead(lead);
  }
  console.log(`✓ Created ${leadsData.length} leads`);

  // Create weather alerts
  const alertsData = [
    {
      userId,
      type: "Hail" as const,
      severity: "High" as const,
      location: "North Springfield (Zip 65803)",
      zipCode: "65803",
      description: "1.5 inch hail detected. High probability of roof damage in affected areas.",
      campaignLaunched: false,
      contactsTargeted: 0,
    },
    {
      userId,
      type: "Wind" as const,
      severity: "Medium" as const,
      location: "Shelbyville Area",
      zipCode: "65801",
      description: "Gusts up to 60mph reported. Potential shingle damage.",
      campaignLaunched: true,
      contactsTargeted: 47,
    },
  ];

  for (const alert of alertsData) {
    await storage.createWeatherAlert(alert);
  }
  console.log(`✓ Created ${alertsData.length} weather alerts`);

  console.log("\n✓ Database seeded successfully!");
  process.exit(0);
}

seed().catch((error) => {
  console.error("Error seeding database:", error);
  process.exit(1);
});
