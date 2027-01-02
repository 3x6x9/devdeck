export function diffLines(original, revised) {
	const originalLines = original.replace(/\r\n/g, "\n").split("\n");
	const revisedLines = revised.replace(/\r\n/g, "\n").split("\n");
	const columns = revisedLines.length + 1;
	const lengths = new Uint16Array((originalLines.length + 1) * columns);

	for (let originalIndex = originalLines.length - 1; originalIndex >= 0; originalIndex--) {
		for (let revisedIndex = revisedLines.length - 1; revisedIndex >= 0; revisedIndex--) {
			const index = originalIndex * columns + revisedIndex;
			if (originalLines[originalIndex] === revisedLines[revisedIndex]) {
				lengths[index] = lengths[index + columns + 1] + 1;
			} else {
				lengths[index] = Math.max(lengths[index + columns], lengths[index + 1]);
			}
		}
	}

	const changes = [];
	let originalIndex = 0;
	let revisedIndex = 0;

	while (originalIndex < originalLines.length && revisedIndex < revisedLines.length) {
		if (originalLines[originalIndex] === revisedLines[revisedIndex]) {
			changes.push(`  ${originalLines[originalIndex]}`);
			originalIndex++;
			revisedIndex++;
		} else if (
			lengths[(originalIndex + 1) * columns + revisedIndex] >=
			lengths[originalIndex * columns + revisedIndex + 1]
		) {
			changes.push(`- ${originalLines[originalIndex]}`);
			originalIndex++;
		} else {
			changes.push(`+ ${revisedLines[revisedIndex]}`);
			revisedIndex++;
		}
	}

	while (originalIndex < originalLines.length) {
		changes.push(`- ${originalLines[originalIndex++]}`);
	}
	while (revisedIndex < revisedLines.length) {
		changes.push(`+ ${revisedLines[revisedIndex++]}`);
	}

	if (changes.every((line) => line.startsWith("  "))) {
		return "No differences found.";
	}

	return changes.join("\n");
}
