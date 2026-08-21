import {
  HttpException,
  HttpStatus,
  Injectable,
  NestMiddleware,
} from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';
import rateLimit from 'express-rate-limit';

@Injectable()
export class LoginRateLimiterMiddleware implements NestMiddleware {
  private limiter = rateLimit({
    windowMs: 10 * 60 * 1000,
    limit: 20,
    standardHeaders: true,
    legacyHeaders: false,
    handler: () => {
      throw new HttpException(
        'Terlalu banyak percobaan login. Silahkan coba lagi setelah 10 menit.',
        HttpStatus.TOO_MANY_REQUESTS,
      );
    },
  });

  use(req: Request, res: Response, next: NextFunction) {
    this.limiter(req, res, next);
  }
}
