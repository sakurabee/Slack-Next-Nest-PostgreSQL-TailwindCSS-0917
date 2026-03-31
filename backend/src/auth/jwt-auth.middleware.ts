import { Injectable, NestMiddleware } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import type { Request, Response, NextFunction } from 'express';

@Injectable()
export class JwtAuthMiddleware implements NestMiddleware {
  constructor(private readonly jwtService: JwtService) {}

  use(req: Request, res: Response, next: NextFunction) {
    const authHeader = req.headers.authorization;
    const token = authHeader?.startsWith('Bearer ')
      ? authHeader.slice('Bearer '.length)
      : undefined;

    if (!token) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    try {
      // verify throws if invalid/expired
      const payload = this.jwtService.verify(token) as any;
      // attach for downstream handlers (if needed later)
      (req as any).user = payload;
      return next();
    } catch (e) {
      return res.status(401).json({ message: 'Unauthorized' });
    }
  }
}

