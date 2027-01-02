const WORD_PATTERN = /[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu;

export function findDuplicateWords(text) {
	const words = new Map();
	const matches = text.matchAll(WORD_PATTERN);

	for (const [word] of matches) {
		const normalizedWord = word.toLowerCase();
		const existing = words.get(normalizedWord);

		if (existing) {
			existing.count += 1;
		} else {
			words.set(normalizedWord, { word, count: 1 });
		}
	}

	return Array.from(words.values()).filter(({ count }) => count > 1);
}
