import { adaptApiEvents } from "@/adapters/apiEventAdapter";
import type { CommunityEvent } from "@/types/event";

/**
 * The bundled sample currently follows the assignment's event record shape.
 * Keep this adapter separate so local validation can evolve independently.
 */
export function adaptLocalEvents(payload: unknown): CommunityEvent[] {
  return adaptApiEvents(payload);
}
