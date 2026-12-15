import { Injectable, NestMiddleware } from '@nestjs/common';
import { randomUUID } from 'crypto';

@Injectable()
export class RequestIdMiddleware implements NestMiddleware {
  use(req: any, res: any, next: () => void) {
    req.requestId = req.headers['x-request-id']?.toString().slice(0, 64) || randomUUID();
    res.setHeader('x-request-id', req.requestId);
    next();
  }
}
