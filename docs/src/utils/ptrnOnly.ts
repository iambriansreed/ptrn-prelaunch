import { ComponentMeta, UswdsComponent } from 'src/meta';

/**
 * Where a ptrn-only component comes from (its `@ptrnOnly` JSDoc): ptrn has it and USWDS does not. Said once here so the
 * component page's description, the index mark and the index key agree.
 */
export const USWDS_VERSION = '3.14.0';

/** The mark's short name: the index mark's tooltip and accessible name. */
export const PTRN_ORIGINAL = 'ptrn original';

/** The USWDS names, linked to their pages and joined as a sentence lists them: `A`, `A and B`, `A, B and C`. */
function listLinks(similar: UswdsComponent[]): string {
    const links = similar.map(({ name, url }) => `[${name}](${url})`);
    return links.length > 1 ? `${links.slice(0, -1).join(', ')} and ${links.at(-1)}` : links.join('');
}

/**
 * The sentence a ptrn-only component's description ends with: that it is ptrn's own and, where USWDS has components
 * that do a similar job (its meta's `uswdsSimilar`), which ones, linked to the USWDS site.
 */
export function ptrnOriginalSentence({ uswdsSimilar }: Pick<ComponentMeta, 'uswdsSimilar'>): string {
    if (!uswdsSimilar?.length) return 'This is an original ptrn component.';
    return `This is an original ptrn component, similar to USWDS ${listLinks(uswdsSimilar)}.`;
}
