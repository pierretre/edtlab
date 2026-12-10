import { describe, it, expect } from 'vitest';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import rehypeStringify from 'rehype-stringify';
// @ts-expect-error plain JS plugin
import imageSize from '../remark/image-size.js';

const render = (md: string) =>
    String(
        unified()
            .use(remarkParse)
            .use(imageSize)
            .use(remarkRehype)
            .use(rehypeStringify)
            .processSync(md),
    );

describe('imageSize remark plugin', () => {
    it('sets width from alt|300', () => {
        expect(render('![Diagram|300](/a.png)')).toContain('alt="Diagram" width="300"');
    });
    it('sets width and height from alt|300x200', () => {
        const html = render('![|300x200](/a.png)');
        expect(html).toContain('width="300"');
        expect(html).toContain('height="200"');
        expect(html).toContain('alt=""');
    });
    it('centers with |center, alone or combined with a size', () => {
        expect(render('![Fig|center](/a.png)')).toContain('margin-left:auto;margin-right:auto');
        const html = render('![Fig|300|center](/a.png)');
        expect(html).toContain('alt="Fig"');
        expect(html).toContain('width="300"');
        expect(html).toContain('margin-left:auto');
        expect(render('![|center|300](/a.png)')).toContain('width="300"');
    });
    it('leaves normal images untouched', () => {
        const html = render('![a | b](/a.png) ![x](/b.png)');
        expect(html).not.toContain('width=');
    });
});
