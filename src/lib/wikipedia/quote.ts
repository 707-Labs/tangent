import type { Candidate } from './types';

export function decodeQuoteEntities(text: string): string {
	return text
		.replace(/&#(x[0-9a-f]+|[0-9]+);/gi, (_, code: string) => {
			const point = code[0].toLowerCase() === 'x' ? parseInt(code.slice(1), 16) : Number(code);
			return point <= 0x10ffff ? String.fromCodePoint(point) : '';
		})
		.replace(/[\u200b\u2060]/g, '');
}

// Older saved trails and browser-cached pools contain the original pronunciation
// and entity text. Normalize them through the same path as freshly parsed links.
export function readableQuote(quote: Candidate['context']): Candidate['context'] {
	if (!quote) return undefined;
	const anchor = decodeQuoteEntities(quote.anchor).replace(/\s+/g, ' ').trim();
	const sentence = decodeQuoteEntities(quote.sentence)
		.replace(/\s*\(\s*\/[^()/]+\/[^()]*\)/g, '')
		.replace(/\s+/g, ' ').trim();
	if (!anchor || !sentence.includes(anchor) || /\.mw-parser-output|IPA-label-small\s*\{/.test(sentence)) return undefined;
	return { anchor, sentence };
}
