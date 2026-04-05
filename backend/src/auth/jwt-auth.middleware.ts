import { Injectable, NestMiddleware } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import type { Request, Response, NextFunction } from 'express';

// Routes that are always public — matched against the full URL path
const PUBLIC_ROUTES: { method: string; pattern: RegExp }[] = [
  { method: 'GET', pattern: /^\/?(?:api\/?)?$/ },
  // Registration & login
  { method: 'POST', pattern: /^\/?(?:api\/)?users\/?$/ },
  { method: 'POST', pattern: /^\/?(?:api\/)?users\/login\/?$/ },
  { method: 'POST', pattern: /^\/?(?:api\/)?auth\/?$/ },
  { method: 'POST', pattern: /^\/?(?:api\/)?auth\/login\/?$/ },
  // Workspace public reads
  { method: 'GET', pattern: /^\/?(?:api\/)?workspaces\/?(\?.*)?$/ },
  { method: 'GET', pattern: /^\/?(?:api\/)?workspaces\/\d+\/?(\?.*)?$/ },
  { method: 'GET', pattern: /^\/?(?:api\/)?workspaces\/\d+\/channels\/?(\?.*)?$/ },
  // File downloads (browser navigation — no auth header possible)
  { method: 'GET', pattern: /^\/?(?:api\/)?messages\/download\// },
];

function isPublicRoute(method: string, path: string): boolean {
  return PUBLIC_ROUTES.some(
    (r) => r.method === method && r.pattern.test(path),
  );
}

@Injectable()
export class JwtAuthMiddleware implements NestMiddleware {
  constructor(private readonly jwtService: JwtService) { }

  use(req: Request, res: Response, next: NextFunction) {
    const method = req.method?.toUpperCase() ?? '';
    // Use originalUrl to get the full path including any prefix
    const path = req.originalUrl?.split('?')[0] ?? req.path ?? '';

    if (isPublicRoute(method, path)) return next();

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
    } catch {
      return res.status(401).json({ message: 'Unauthorized' });
    }
  }
}
