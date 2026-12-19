import { RoleLoginView } from "@/components/RoleLoginView";

export default function MessLoginPage() {
  return (
    <RoleLoginView
      roleKey="mess"
      badgeText="Mess & Canteen Portal"
      title="Mess / Canteen Manager Login"
      subtitle="For hostel mess supervisors and campus canteen staff to publish surplus cooked meals, monitor freshness windows, and hand off pickups safely."
      highlights={[
        "Publish surplus meal batches with server-verified expiry timers",
        "View live claims by verified local NGOs in real time",
        "Coordinate smooth gate & loading-bay handoffs with assigned riders",
      ]}
      secondaryAccount={{
        label: "Central Canteen Demo",
        email: "canteen@annapurna.edu",
      }}
    />
  );
}
