import { RelayInput } from '../schemas/relaySchema';

export interface Relay extends RelayInput {
  id: string;
  createdAt: Date;
  updatedAt: Date;
}
