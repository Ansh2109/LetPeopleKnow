import { AnalyticsEvent, AnalyticsEventName } from '../types';

/**
 * Phase-2 Ready Analytics Abstraction.
 *
 * Phase 1 is strictly frontend-only (no backend API calls or telemetry panels).
 * All user actions (prompt copies, ChatGPT/Claude launches, outbound Instagram
 * & WhatsApp clicks, category views) funnel through `trackEvent` so Phase 2
 * Supabase analytics can connect in a single file without touching UI components.
 */
const eventBuffer: AnalyticsEvent[] = [];

export function trackEvent(
  name: AnalyticsEventName,
  payload?: Record<string, string | boolean | number>
): void {
  const entry: AnalyticsEvent = {
    name,
    timestamp: Date.now(),
    payload,
  };
  eventBuffer.push(entry);
  if (eventBuffer.length > 200) {
    eventBuffer.shift();
  }
}

export function getBufferedEvents(): readonly AnalyticsEvent[] {
  return eventBuffer;
}
