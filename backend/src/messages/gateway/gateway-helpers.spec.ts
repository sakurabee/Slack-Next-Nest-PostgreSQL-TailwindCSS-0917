import { getSenderId, getChannelRoom, getUserRoom } from './gateway-helpers';

const mockSocket = (senderId?: number) => ({
    senderId,
} as any);

describe('gateway-helpers', () => {
    describe('getSenderId', () => {
        it('returns senderId when valid number', () => {
            expect(getSenderId(mockSocket(42))).toBe(42);
        });

        it('returns null when senderId is undefined', () => {
            expect(getSenderId(mockSocket())).toBeNull();
        });

        it('returns null when senderId is NaN', () => {
            expect(getSenderId(mockSocket(NaN))).toBeNull();
        });
    });

    describe('getChannelRoom', () => {
        it('returns correct room string', () => {
            expect(getChannelRoom(5)).toBe('channel:5');
        });
    });

    describe('getUserRoom', () => {
        it('returns correct room string', () => {
            expect(getUserRoom(3)).toBe('user:3');
        });
    });
});
