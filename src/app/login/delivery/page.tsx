import { RoleLoginView } from "@/components/RoleLoginView";

export default function DeliveryLoginPage() {
  return (
    <RoleLoginView
      roleKey="delivery"
      badgeText="Campus Delivery Fleet"
      title="Delivery Partner Login"
      subtitle="For volunteer riders and EV cargo partners to accept campus pickup-to-drop-off runs, inspect route details, and update live transit milestones."
      highlights={[
        "Accept assigned or open surplus rescue runs across campus zones",
        "View clear mess pickup gates, NGO drop-off addresses, and ETAs",
        "Update milestones live: Assigned → Picked Up at Mess → Delivered to NGO",
      ]}
      secondaryAccount={{
        label: "Insulated Van Demo",
        email: "fleet@annapurna.edu",
      }}
    />
  );
}
