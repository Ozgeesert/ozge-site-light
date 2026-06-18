import { createApp } from './app';
import { env } from './env';
import { logger } from './logger';
import { prisma } from './prisma';

const app = createApp();

const server = app.listen(env.PORT, () => {
  logger.info(`🚀 API ready on http://localhost:${env.PORT} (${env.NODE_ENV})`);
});

async function shutdown(signal: string) {
  logger.info(`${signal} received — shutting down gracefully`);
  server.close(async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
  // Force-exit if it hangs.
  setTimeout(() => process.exit(1), 10_000).unref();
}

(['SIGINT', 'SIGTERM'] as const).forEach((sig) =>
  process.on(sig, () => void shutdown(sig)),
);
