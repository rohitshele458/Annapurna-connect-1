export type LiveEventType =
  | "listing:created"
  | "listing:claimed"
  | "delivery:updated"
  | "listing:impact"
  | "ping";

export interface LiveEventPayload {
  type: LiveEventType;
  listingId?: string;
  deliveryId?: string;
  timestamp: string;
}

type Subscriber = (event: LiveEventPayload) => void;

const globalForEvents = globalThis as unknown as {
  annapurnaSubscribers?: Set<Subscriber>;
};

const subscribers: Set<Subscriber> =
  globalForEvents.annapurnaSubscribers ?? new Set<Subscriber>();

if (!globalForEvents.annapurnaSubscribers) {
  globalForEvents.annapurnaSubscribers = subscribers;
}

export function subscribeEvents(callback: Subscriber): () => void {
  subscribers.add(callback);
  return () => {
    subscribers.delete(callback);
  };
}

export function broadcastEvent(
  type: LiveEventType,
  data?: { listingId?: string; deliveryId?: string }
): void {
  const payload: LiveEventPayload = {
    type,
    listingId: data?.listingId,
    deliveryId: data?.deliveryId,
    timestamp: new Date().toISOString(),
  };

  for (const sub of subscribers) {
    try {
      sub(payload);
    } catch {
      subscribers.delete(sub);
    }
  }
}
