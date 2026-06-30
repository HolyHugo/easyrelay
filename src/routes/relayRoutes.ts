import { Router } from 'express';
import * as relayController from '../controllers/relayController';
import { validateRequest } from '../middleware/validateRequest';
import { relaySchema } from '../schemas/relaySchema';

const router = Router();

// GET /api/relay - List all relays
router.get('/', relayController.listRelays);

// POST /api/relay - Create new relay
router.post(
  '/',
  validateRequest(relaySchema),
  relayController.createRelay
);

// GET /api/relay/:id - Get relay details
router.get('/:id', relayController.getRelay);

// PUT /api/relay/:id - Update relay
router.put(
  '/:id',
  validateRequest(relaySchema),
  relayController.updateRelay
);

// DELETE /api/relay/:id - Delete relay
router.delete('/:id', relayController.deleteRelay);

export default router;
