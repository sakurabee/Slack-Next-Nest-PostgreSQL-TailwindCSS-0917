import { Injectable, NestMiddleware } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import type { Request, Response, NextFunction } from 'express';

const PUBLIC_ROUTES: { method: string; pattern: RegExp }[] = [
  { method: 'GET', pattern: /^\/?(?:api\/)?$/ },
  { method: 'POST', pattern: /^\/?(?:api\/)?users$/ },
  { method: 'POST', pattern: /^\/?(?:api\/)?users\/login$/ },
  { method: 'POST', pattern: /^\/?(?:api\/)?auth$/ },
  { method: 'POST', pattern: /^\/?(?:api\/)?auth\/login$/ },
  { method: 'GET', pattern: /^\/?(?:api\/)?workspaces$/ },
  { method: 'GET', pattern: /^\/?(?:api\/)?workspaces\/\d+$/ },
  { method: 'GET', pattern: /^\/?(?:api\/)?workspaces\/\d+\/channels$/ },
  { method: 'GET', pattern: /^\/?(?:api\/)?messages\/download\// },
];

@Injectable()
export class JwtAuthMiddleware implements NestMiddleware {
  constructor(private readonly jwtService: JwtService) { }

  use(req: Request, res: Response, next: NextFunction) {
    const path = req.path ?? '';
    const method = req.method?.toUpperCase() ?? '';

    const isPublic = PUBLIC_ROUTES.some(
      (r) => r.method === method && r.pattern.test(path),
    );
    if (isPublic) return next();

    const authHeader = req.headers.authorization;
    const token = authHeader?.startsWith('Bearer ')
      ? authHeader.slice('Bearer '.length)
      : undefined;

    if (!token) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    try {
      const payload = this.jwtService.verify(token) as any;
      (req as any).user = payload;
      return next();
    } catch (e) {
      return res.status(401).json({ message: 'Unauthorized' });
    }
  }
}

