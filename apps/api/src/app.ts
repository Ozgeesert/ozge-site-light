import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import pinoHttp from 'pino-http';
import { env } from './env';
import { logger } from './logger';
import { healthRouter } from './modules/health/health.routes';
import { contentRouter } from './modules/content/content.routes';
import { contactRouter } from './modules/contact/contact.routes';
import { notFound } from './middleware/notFound';
import { errorHandler } from './middleware/errorHandler';

export function createApp() {
  const app = express();

  // Behind a reverse proxy (nginx / platform LB) in production.
  app.set('trust proxy', 1);

  app.use(helmet());
  app.use(
    cors({
      origin: env.CORS_ORIGIN.split(',').map((o) => o.trim()),
      credentials: true,
    }),
  );
  app.use(express.json({ limit: '10kb' }));
  app.use(pinoHttp({ logger }));

  app.use('/api/health', healthRouter);
  app.use('/api/content', contentRouter);
  app.use('/api/contact', contactRouter);

  app.use(notFound);
  app.use(errorHandler);

  return app;
}
