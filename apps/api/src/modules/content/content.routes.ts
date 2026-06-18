import { Router } from 'express';
import { getSiteContent } from './content.service';

export const contentRouter = Router();

contentRouter.get('/', async (_req, res, next) => {
  try {
    const content = await getSiteContent();
    // Cache at the edge/CDN for a minute; content rarely changes.
    res.set('Cache-Control', 'public, max-age=60');
    res.json(content);
  } catch (err) {
    next(err);
  }
});
