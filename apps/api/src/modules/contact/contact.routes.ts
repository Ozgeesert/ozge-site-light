import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { contactSchema } from './contact.schema';
import { saveContactMessage } from './contact.service';
import { logger } from '../../logger';

export const contactRouter = Router();

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: { message: 'Too many messages — please try again later.' } },
});

contactRouter.post('/', limiter, async (req, res, next) => {
  try {
    const data = contactSchema.parse(req.body);

    // Honeypot tripped — pretend success, store nothing.
    if (data.company) {
      return res.status(201).json({ ok: true, message: 'Thanks — your message has been received.' });
    }

    await saveContactMessage(data, {
      ip: req.ip,
      userAgent: req.get('user-agent') ?? undefined,
    });

    logger.info({ email: data.email }, 'New contact message stored');
    return res.status(201).json({ ok: true, message: 'Thanks — your message has been received.' });
  } catch (err) {
    next(err);
  }
});
