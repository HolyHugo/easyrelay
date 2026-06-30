import { Request, Response, NextFunction } from 'express';
import { RelayService } from '../services/relayService';
import { AppError } from '../middleware/errorHandler';

const relayService = new RelayService();

export const listRelays = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const relays = await relayService.getAllRelays();
    res.json({ data: relays });
  } catch (error) {
    next(error);
  }
};

export const createRelay = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const relay = await relayService.createRelay(req.body);
    res.status(201).json({ data: relay });
  } catch (error) {
    next(error);
  }
};

export const getRelay = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const relay = await relayService.getRelayById(id);
    
    if (!relay) {
      throw new AppError(404, 'Relay not found');
    }

    res.json({ data: relay });
  } catch (error) {
    next(error);
  }
};

export const updateRelay = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const relay = await relayService.updateRelay(id, req.body);
    
    if (!relay) {
      throw new AppError(404, 'Relay not found');
    }

    res.json({ data: relay });
  } catch (error) {
    next(error);
  }
};

export const deleteRelay = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    await relayService.deleteRelay(id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
