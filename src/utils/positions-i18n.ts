/**
 * Language resolution for the positions collection.
 *
 * A position may exist in one language only (e.g. `foo.md` with `lang: "en"`,
 * or `foo-en.md`) or in both (`foo-en.md` + `foo-fr.md`). Positions are grouped
 * by their language-agnostic key (entry id without the `-en` / `-fr` suffix),
 * and for each locale we pick:
 *   1. the entry written in that locale, if it exists;
 *   2. otherwise a language-neutral entry (no `lang` field, no suffix);
 *   3. otherwise the entry in the other language (fallback).
 *
 * This means a position written only in English still shows up on French
 * pages (and vice versa), and a position available in both languages is
 * listed once, in the visitor's language.
 */

export type PositionLang = "en" | "fr";

export interface PositionLike {
    id: string;
    data: { lang?: PositionLang };
}

const LANG_SUFFIX = /-(en|fr)$/;

/** Language-agnostic key shared by the translations of a position. */
export function positionKey(id: string): string {
    return id.replace(LANG_SUFFIX, "");
}

/** Language of an entry: `lang` field first, then the `-en`/`-fr` id suffix. */
export function positionLang(entry: PositionLike): PositionLang | undefined {
    if (entry.data.lang) return entry.data.lang;
    const match = entry.id.match(LANG_SUFFIX);
    return match ? (match[1] as PositionLang) : undefined;
}

/** Pick the best entry of one translation group for the given locale. */
export function pickPositionForLang<T extends PositionLike>(
    group: T[],
    lang: PositionLang,
): T | undefined {
    return (
        group.find((e) => positionLang(e) === lang) ??
        group.find((e) => positionLang(e) === undefined) ??
        group[0]
    );
}

/** Group entries by their language-agnostic key, keeping first-seen order. */
export function groupPositions<T extends PositionLike>(entries: T[]): T[][] {
    const groups = new Map<string, T[]>();
    for (const entry of entries) {
        const key = positionKey(entry.id);
        const group = groups.get(key) ?? [];
        group.push(entry);
        groups.set(key, group);
    }
    return [...groups.values()];
}

/**
 * One entry per position for the given locale: the localized version when it
 * exists, otherwise the available one.
 */
export function resolvePositionsForLang<T extends PositionLike>(
    entries: T[],
    lang: PositionLang,
): T[] {
    return groupPositions(entries)
        .map((group) => pickPositionForLang(group, lang))
        .filter((e): e is T => e !== undefined);
}
