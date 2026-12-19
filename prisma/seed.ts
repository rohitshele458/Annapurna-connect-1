import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding AnnapurnaConnect database...");

  // Clear existing data cleanly for idempotent seeding
  await prisma.delivery.deleteMany();
  await prisma.foodListing.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await bcrypt.hash("annapurna123", 10);

  const mess1 = await prisma.user.create({
    data: {
      email: "mess@annapurna.edu",
      passwordHash,
      name: "Ramesh Kulkarni",
      role: "MESS",
      organizationName: "Hostel-4 Annapurna Mess",
      location: "Hostel Block B, North Campus",
      zone: "North Campus",
      phone: "+91 98201 44120",
    },
  });

  const mess2 = await prisma.user.create({
    data: {
      email: "canteen@annapurna.edu",
      passwordHash,
      name: "Meenakshi Iyer",
      role: "MESS",
      organizationName: "Central Academic Canteen",
      location: "Main Quad Wing, Central Campus",
      zone: "Central Campus",
      phone: "+91 98201 55890",
    },
  });

  const ngo1 = await prisma.user.create({
    data: {
      email: "ngo@annapurna.edu",
      passwordHash,
      name: "Ananya Deshmukh",
      role: "NGO",
      organizationName: "Asha Deep Community Kitchen",
      location: "14 Seva Marg, Near Gate 3",
      zone: "South Extension",
      phone: "+91 98112 33041",
    },
  });

  const ngo2 = await prisma.user.create({
    data: {
      email: "kitchen@annapurna.edu",
      passwordHash,
      name: "Suresh Nair",
      role: "NGO",
      organizationName: "Roti Bank Youth Shelter",
      location: "22 Station Road, East Hub",
      zone: "East City Hub",
      phone: "+91 98112 77812",
    },
  });

  const rider1 = await prisma.user.create({
    data: {
      email: "rider@annapurna.edu",
      passwordHash,
      name: "Vikram Singh",
      role: "DELIVERY",
      organizationName: "GreenWheel Campus Fleet",
      location: "North Gate Dispatch Bay",
      zone: "North Campus",
      phone: "+91 99104 61209",
      vehicleInfo: "Electric Cargo Scooter · KA-04-EV-2219",
    },
  });

  const rider2 = await prisma.user.create({
    data: {
      email: "fleet@annapurna.edu",
      passwordHash,
      name: "Farhan Shaikh",
      role: "DELIVERY",
      organizationName: "Annapurna Volunteer Riders",
      location: "Central Cycle Stand",
      zone: "Central Campus",
      phone: "+91 99104 88345",
      vehicleInfo: "Insulated Van · KA-04-VN-8802",
    },
  });

  const now = Date.now();
  const min = 60 * 1000;

  // 1. Urgent expiring soon (18 mins left) - AVAILABLE
  await prisma.foodListing.create({
    data: {
      title: "Dal Tadka & Steamed Jeera Rice",
      description:
        "Freshly prepared lunch batch packed in 3 insulated stainless steel cambros. Medium spice, tempered with cumin.",
      servings: 45,
      estimatedKg: 14.5,
      dietaryTag: "Veg",
      allergenNotes: "Contains cow ghee (dairy). Nut-free & gluten-free.",
      messName: mess1.organizationName,
      pickupLocation: "Hostel Block B Loading Bay, Gate 2",
      zone: "North Campus",
      distanceKm: 0.8,
      preparedAt: new Date(now - 102 * min),
      shelfLifeMinutes: 120,
      expiresAt: new Date(now + 18 * min),
      status: "AVAILABLE",
      messId: mess1.id,
    },
  });

  // 2. Expiring under 1 hour (44 mins left) - AVAILABLE
  await prisma.foodListing.create({
    data: {
      title: "Veg Pulao & Boondi Raita",
      description:
        "Aromatic basmati pulao with seasonal peas & carrots, accompanied by chilled packed raita containers.",
      servings: 60,
      estimatedKg: 18.0,
      dietaryTag: "Veg",
      allergenNotes: "Raita contains curd (dairy). Cashew-free.",
      messName: mess2.organizationName,
      pickupLocation: "Central Academic Canteen Service Counter",
      zone: "Central Campus",
      distanceKm: 1.4,
      preparedAt: new Date(now - 76 * min),
      shelfLifeMinutes: 120,
      expiresAt: new Date(now + 44 * min),
      status: "AVAILABLE",
      messId: mess2.id,
    },
  });

  // 3. Vegan batch (1h 45m left) - AVAILABLE
  await prisma.foodListing.create({
    data: {
      title: "Chana Masala & Whole Wheat Rotis",
      description:
        "Slow-simmered chickpea curry in tomato-ginger gravy with 110 foil-wrapped soft phulkas.",
      servings: 55,
      estimatedKg: 16.0,
      dietaryTag: "Vegan",
      allergenNotes: "Contains wheat (gluten). 100% dairy-free & nut-free.",
      messName: mess1.organizationName,
      pickupLocation: "Hostel Block B Service Kitchen",
      zone: "North Campus",
      distanceKm: 0.9,
      preparedAt: new Date(now - 45 * min),
      shelfLifeMinutes: 150,
      expiresAt: new Date(now + 105 * min),
      status: "AVAILABLE",
      messId: mess1.id,
    },
  });

  // 4. Jain batch (2h 20m left) - AVAILABLE
  await prisma.foodListing.create({
    data: {
      title: "Jain Moong Dal Khichdi & Kadhi",
      description:
        "Prepared without onion, garlic, or root vegetables in a dedicated clean vessel. Easy to digest for elders & children.",
      servings: 35,
      estimatedKg: 11.0,
      dietaryTag: "Jain",
      allergenNotes: "No onion/garlic. Kadhi contains buttermilk (dairy).",
      messName: mess2.organizationName,
      pickupLocation: "Main Quad Wing, Canteen Rear Gate",
      zone: "Central Campus",
      distanceKm: 1.6,
      preparedAt: new Date(now - 40 * min),
      shelfLifeMinutes: 180,
      expiresAt: new Date(now + 140 * min),
      status: "AVAILABLE",
      messId: mess2.id,
    },
  });

  // 5. Vegan evening snacks (3h 10m left) - AVAILABLE
  await prisma.foodListing.create({
    data: {
      title: "Masala Poha & Sprouts Salad",
      description:
        "Light flattened-rice breakfast surplus stored in food-grade thermal boxes with lemon wedges on the side.",
      servings: 30,
      estimatedKg: 8.5,
      dietaryTag: "Vegan",
      allergenNotes: "Contains roasted peanuts & mustard seeds.",
      messName: mess1.organizationName,
      pickupLocation: "North Campus Cafeteria Annex",
      zone: "North Campus",
      distanceKm: 1.1,
      preparedAt: new Date(now - 20 * min),
      shelfLifeMinutes: 210,
      expiresAt: new Date(now + 190 * min),
      status: "AVAILABLE",
      messId: mess1.id,
    },
  });

  // 6. CLAIMED batch awaiting pickup by rider1
  const claimedListing = await prisma.foodListing.create({
    data: {
      title: "Rajma Masala & Steamed Rice",
      description:
        "Protein-rich red kidney bean curry with steamed rice packed in 4 sealed containers.",
      servings: 50,
      estimatedKg: 15.5,
      dietaryTag: "Vegan",
      allergenNotes: "Dairy-free, nut-free, gluten-free.",
      messName: mess2.organizationName,
      pickupLocation: "Central Academic Canteen Loading Bay",
      zone: "Central Campus",
      distanceKm: 1.3,
      preparedAt: new Date(now - 50 * min),
      shelfLifeMinutes: 180,
      expiresAt: new Date(now + 130 * min),
      status: "CLAIMED",
      claimNotes: "Please hand over at Canteen Rear Dock; NGO volunteers ready.",
      messId: mess2.id,
      claimedByNgoId: ngo1.id,
      claimedAt: new Date(now - 12 * min),
    },
  });

  await prisma.delivery.create({
    data: {
      foodListingId: claimedListing.id,
      riderId: rider1.id,
      pickupMode: "DELIVERY_PARTNER",
      status: "ASSIGNED",
      dropoffLocation: ngo1.location,
      dropoffOrgName: ngo1.organizationName,
      routeDistanceKm: 2.3,
      etaMinutes: 14,
      assignedAt: new Date(now - 11 * min),
      notes: "Insulated hot-box strapped to EV cargo rack.",
    },
  });

  // 7. IN_TRANSIT batch already picked up by rider1
  const transitListing = await prisma.foodListing.create({
    data: {
      title: "Paneer Butter Masala & Tandoori Roti",
      description:
        "Surplus fest dinner batch sealed at 72°C inside food-grade insulated drums.",
      servings: 70,
      estimatedKg: 21.0,
      dietaryTag: "Veg",
      allergenNotes: "Contains dairy (paneer, butter) and wheat.",
      messName: mess1.organizationName,
      pickupLocation: "Hostel Block B Loading Bay, Gate 2",
      zone: "North Campus",
      distanceKm: 0.8,
      preparedAt: new Date(now - 65 * min),
      shelfLifeMinutes: 180,
      expiresAt: new Date(now + 115 * min),
      status: "IN_TRANSIT",
      claimNotes: "Prioritize Shelter Wing B dinner service.",
      messId: mess1.id,
      claimedByNgoId: ngo2.id,
      claimedAt: new Date(now - 24 * min),
    },
  });

  await prisma.delivery.create({
    data: {
      foodListingId: transitListing.id,
      riderId: rider1.id,
      pickupMode: "DELIVERY_PARTNER",
      status: "PICKED_UP",
      dropoffLocation: ngo2.location,
      dropoffOrgName: ngo2.organizationName,
      routeDistanceKm: 3.1,
      etaMinutes: 9,
      assignedAt: new Date(now - 23 * min),
      pickedUpAt: new Date(now - 8 * min),
      notes: "Picked up warm with mess supervisor sign-off.",
    },
  });

  // 8. DELIVERED batch #1 (with impact logged)
  const delivered1 = await prisma.foodListing.create({
    data: {
      title: "Sambar, Idli & Coconut Chutney",
      description:
        "Morning breakfast surplus from Hostel-4 mess, safely packed in hot cases.",
      servings: 85,
      estimatedKg: 22.0,
      dietaryTag: "Vegan",
      allergenNotes: "Dairy-free, contains mustard & coconut.",
      messName: mess1.organizationName,
      pickupLocation: "Hostel Block B, North Campus",
      zone: "North Campus",
      distanceKm: 0.8,
      preparedAt: new Date(now - 240 * min),
      shelfLifeMinutes: 180,
      expiresAt: new Date(now - 60 * min),
      status: "DELIVERED",
      impactMealsLogged: 88,
      impactNotes:
        "Distributed hot at Gate 3 community breakfast drive to 88 daily-wage workers & families.",
      messId: mess1.id,
      claimedByNgoId: ngo1.id,
      claimedAt: new Date(now - 210 * min),
    },
  });

  await prisma.delivery.create({
    data: {
      foodListingId: delivered1.id,
      riderId: rider1.id,
      pickupMode: "DELIVERY_PARTNER",
      status: "DELIVERED",
      dropoffLocation: ngo1.location,
      dropoffOrgName: ngo1.organizationName,
      routeDistanceKm: 2.1,
      etaMinutes: 12,
      assignedAt: new Date(now - 208 * min),
      pickedUpAt: new Date(now - 195 * min),
      deliveredAt: new Date(now - 181 * min),
      notes: "Temperature verified above 65°C on drop-off.",
    },
  });

  // 9. DELIVERED batch #2
  const delivered2 = await prisma.foodListing.create({
    data: {
      title: "Mixed Veg Sabzi & Paratha Meal Boxes",
      description:
        "Individually portioned biodegradable meal boxes from Central Canteen.",
      servings: 110,
      estimatedKg: 31.5,
      dietaryTag: "Veg",
      allergenNotes: "Contains wheat and traces of ghee.",
      messName: mess2.organizationName,
      pickupLocation: "Main Quad Wing, Central Campus",
      zone: "Central Campus",
      distanceKm: 1.4,
      preparedAt: new Date(now - 360 * min),
      shelfLifeMinutes: 210,
      expiresAt: new Date(now - 150 * min),
      status: "DELIVERED",
      impactMealsLogged: 110,
      impactNotes:
        "All 110 meal boxes served at East Hub night shelter within 35 minutes of pickup.",
      messId: mess2.id,
      claimedByNgoId: ngo2.id,
      claimedAt: new Date(now - 335 * min),
    },
  });

  await prisma.delivery.create({
    data: {
      foodListingId: delivered2.id,
      riderId: rider2.id,
      pickupMode: "DELIVERY_PARTNER",
      status: "DELIVERED",
      dropoffLocation: ngo2.location,
      dropoffOrgName: ngo2.organizationName,
      routeDistanceKm: 3.4,
      etaMinutes: 16,
      assignedAt: new Date(now - 333 * min),
      pickedUpAt: new Date(now - 318 * min),
      deliveredAt: new Date(now - 301 * min),
      notes: "Delivered smoothly via insulated van.",
    },
  });

  console.log("Seeded 6 users, 9 food listings, and 4 deliveries successfully.");
}

main()
  .catch((err) => {
    console.error("Seed error:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
