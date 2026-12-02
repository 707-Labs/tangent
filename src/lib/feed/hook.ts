import { intrigueText } from './taste';

const sentences = new Intl.Segmenter('en', { granularity: 'sentence' });

/** Find a sourced detail worth emphasizing within the introduction. */
export function articleHook(extract: string): string | null {
	let best: string | null = null;
	let bestScore = 0;
	for (const { segment, index } of sentences.segment(extract)) {
		const sentence = segment.trim();
		if (index === 0 || sentence.length > 260) continue;
		const score = intrigueText(sentence) + (/\b(?:1[0-9]{3}|20[0-9]{2})\b/.test(sentence) ? 0.2 : 0);
		if (score > bestScore) {
			bestScore = score;
			best = sentence;
		}
	}
	return best;
}
