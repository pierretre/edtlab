import { describe, it, expect } from 'vitest';
import {
    positionKey,
    positionLang,
    pickPositionForLang,
    resolvePositionsForLang,
    type PositionLike,
} from '@utils/positions-i18n';

const entry = (id: string, lang?: 'en' | 'fr'): PositionLike => ({ id, data: { lang } });

describe('positions-i18n', () => {
    it('strips the language suffix to build the key', () => {
        expect(positionKey('phd-pc5-phd4-exploringalternatives')).toBe('phd-pc5-phd4-exploringalternatives');
        expect(positionKey('postdoc-pc3-en')).toBe('postdoc-pc3');
        expect(positionKey('postdoc-pc3-fr')).toBe('postdoc-pc3');
    });

    it('reads the language from the lang field, then from the suffix', () => {
        expect(positionLang(entry('foo', 'en'))).toBe('en');
        expect(positionLang(entry('foo-fr'))).toBe('fr');
        expect(positionLang(entry('foo'))).toBeUndefined();
    });

    it('prefers the entry in the requested language', () => {
        const group = [entry('foo-en', 'en'), entry('foo-fr', 'fr')];
        expect(pickPositionForLang(group, 'fr')?.id).toBe('foo-fr');
        expect(pickPositionForLang(group, 'en')?.id).toBe('foo-en');
    });

    it('falls back to the other language when no translation exists', () => {
        expect(pickPositionForLang([entry('foo', 'en')], 'fr')?.id).toBe('foo');
        expect(pickPositionForLang([entry('bar-fr')], 'en')?.id).toBe('bar-fr');
    });

    it('prefers a language-neutral entry over the other language', () => {
        const group = [entry('foo-en', 'en'), entry('foo')];
        expect(pickPositionForLang(group, 'fr')?.id).toBe('foo');
    });

    it('returns one entry per position for a locale', () => {
        const entries = [
            entry('a-en', 'en'),
            entry('a-fr', 'fr'),
            entry('b', 'en'),
            entry('c'),
        ];
        expect(resolvePositionsForLang(entries, 'fr').map((e) => e.id)).toEqual(['a-fr', 'b', 'c']);
        expect(resolvePositionsForLang(entries, 'en').map((e) => e.id)).toEqual(['a-en', 'b', 'c']);
    });
});
