export function testRegex(pattern, text, flags = "g") {
	if (!pattern) {
		return { matches: [], error: "" };
	}

	try {
		const regex = new RegExp(pattern, flags);
		const matches = [];
		const maxMatches = 1000;

		if (regex.global || regex.sticky) {
			let match;
			while ((match = regex.exec(text)) !== null) {
				matches.push(createMatch(match));
				if (matches.length >= maxMatches) break;

				if (match[0] === "") {
					regex.lastIndex += 1;
				}
			}
		} else {
			const match = regex.exec(text);
			if (match) matches.push(createMatch(match));
		}

		return { matches, error: "" };
	} catch (error) {
		return {
			matches: [],
			error: error instanceof Error ? error.message : "Invalid regular expression."
		};
	}
}

function createMatch(match) {
	return {
		text: match[0],
		index: match.index,
		start: match.index,
		end: match.index + match[0].length,
		captures: match.slice(1),
		groups: match.groups ? { ...match.groups } : {}
	};
}
