import { Injectable, NestMiddleware } from '@nestjs/common';
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';
import { NextFunction, Request, Response } from 'express';

@Injectable()
export class RateLimitMiddleware implements NestMiddleware {
  private readonly limiter: Ratelimit;

  constructor() {
    this.limiter = new Ratelimit({
      redis: Redis.fromEnv(),
      limiter: Ratelimit.slidingWindow(10, '20 s'),
    });
  }

  async use(req: Request, res: Response, next: NextFunction) {
    try {
      const key = (req.ip || req.socket.remoteAddress || 'global').toString();
      const { success, limit, remaining } = await this.limiter.limit(key);

      res.setHeader('X-RateLimit-Limit', limit);
      res.setHeader('X-RateLimit-Remaining', remaining);

      if (!success) {
        return res.status(429).json({
          message: 'Too many requests, please try again later.',
        });
      }

      next();
    } catch (error) {
      console.error('Error occurred while checking rate limit:', error);
      next(error);
    }
  }
}
