import { Relay } from '../types/relay';
import { AppError } from '../middleware/errorHandler';

// In-memory storage for demo (replace with database)
const relays: Map<string, Relay> = new Map();

export class RelayService {
  async getAllRelays(): Promise<Relay[]> {
    return Array.from(relays.values());
  }

  async getRelayById(id: string): Promise<Relay | null> {
    return relays.get(id) || null;
  }

  async createRelay(data: Omit<Relay, 'id' | 'createdAt' | 'updatedAt'>): Promise<Relay> {
    const id = crypto.randomUUID();
    const now = new Date();

    const relay: Relay = {
      id,
      ...data,
      createdAt: now,
      updatedAt: now,
    };

    relays.set(id, relay);
    return relay;
  }

  async updateRelay(
    id: string,
    data: Partial<Omit<Relay, 'id' | 'createdAt'>>
  ): Promise<Relay | null> {
    const relay = relays.get(id);
    if (!relay) return null;

    const updated: Relay = {
      ...relay,
      ...data,
      updatedAt: new Date(),
    };

    relays.set(id, updated);
    return updated;
  }

  async deleteRelay(id: string): Promise<boolean> {
    return relays.delete(id);
  }
}
