import { buildForwardContent } from './messages-facade.service';

describe('buildForwardContent', () => {
    it('returns only note when no forwarded content', () => {
        expect(buildForwardContent(null, null, 'my note')).toBe('my note');
    });

    it('returns only forwarded block when note is empty', () => {
        const result = buildForwardContent('original msg', 'Alice', '');
        expect(result).toBe('Forwarded from Alice:\noriginal msg');
    });

    it('combines forwarded block and note with double newline', () => {
        const result = buildForwardContent('original', 'Bob', 'my note');
        expect(result).toBe('Forwarded from Bob:\noriginal\n\nmy note');
    });

    it('uses generic attribution when forwardedFrom is null', () => {
        const result = buildForwardContent('original', null, '');
        expect(result).toBe('Forwarded message:\noriginal');
    });

    it('returns empty string when all inputs are empty/null', () => {
        expect(buildForwardContent(null, null, '')).toBe('');
    });
});
