import { NextFunction, Request, Response } from 'express';
import { ZodError } from 'zod';
import { logger } from '../logger';

// Express identifies error handlers by their 4-arg signature.
export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) {
  if (err instanceof ZodError) {
    return res.status(400).json({
      error: { message: 'Validation failed', details: err.flatten().fieldErrors },
    });
  }

  logger.error({ err }, 'Unhandled error');
  return res.status(500).json({ error: { message: 'Internal server error' } });
}
