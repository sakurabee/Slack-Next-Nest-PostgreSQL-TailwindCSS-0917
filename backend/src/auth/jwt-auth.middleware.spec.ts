import { Test, TestingModule } from '@nestjs/testing';
import { JwtService } from '@nestjs/jwt';
import { JwtAuthMiddleware } from './jwt-auth.middleware';

const mockReq = (method: string, url: string, token?: string) => ({
    method,
    originalUrl: url,
    path: url,
    headers: token ? { authorization: `Bearer ${token}` } : {},
});

const mockRes = () => {
    const res: any = {};
    res.status = jest.fn().mockReturnValue(res);
    res.json = jest.fn().mockReturnValue(res);
    return res;
};

describe('JwtAuthMiddleware', () => {
    let middleware: JwtAuthMiddleware;
    let jwtService: any;

    beforeEach(async () => {
        jwtService = { verify: jest.fn() };

        const module: TestingModule = await Test.createTestingModule({
            providers: [
                JwtAuthMiddleware,
                { provide: JwtService, useValue: jwtService },
            ],
        }).compile();

        middleware = module.get<JwtAuthMiddleware>(JwtAuthMiddleware);
    });

    it('passes through public POST /api/users', () => {
        const next = jest.fn();
        middleware.use(mockReq('POST', '/api/users') as any, mockRes(), next);
        expect(next).toHaveBeenCalled();
    });

    it('passes through public POST /api/users/login', () => {
        const next = jest.fn();
        middleware.use(mockReq('POST', '/api/users/login') as any, mockRes(), next);
        expect(next).toHaveBeenCalled();
    });

    it('passes through public GET /api/workspaces', () => {
        const next = jest.fn();
        middleware.use(mockReq('GET', '/api/workspaces') as any, mockRes(), next);
        expect(next).toHaveBeenCalled();
    });

    it('returns 401 when no token on protected route', () => {
        const next = jest.fn();
        const res = mockRes();
        middleware.use(mockReq('GET', '/api/channel') as any, res, next);
        expect(res.status).toHaveBeenCalledWith(401);
        expect(next).not.toHaveBeenCalled();
    });

    it('returns 401 when token is invalid', () => {
        jwtService.verify.mockImplementation(() => { throw new Error('invalid'); });
        const next = jest.fn();
        const res = mockRes();
        middleware.use(mockReq('GET', '/api/channel', 'bad-token') as any, res, next);
        expect(res.status).toHaveBeenCalledWith(401);
        expect(next).not.toHaveBeenCalled();
    });

    it('attaches user payload and calls next on valid token', () => {
        jwtService.verify.mockReturnValue({ sub: 1, email: 'a@x.com' });
        const next = jest.fn();
        const req = mockReq('GET', '/api/channel', 'valid-token') as any;
        middleware.use(req, mockRes(), next);
        expect(next).toHaveBeenCalled();
        expect(req.user).toEqual({ sub: 1, email: 'a@x.com' });
    });
});
