function normalizeDecimal(value) {
	const match = value.match(/^(-?)(\d+)(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/);
	if (!match) return null;

	const [, sign, integer, fraction = "", exponent = "0"] = match;
	let digits = `${integer}${fraction}`.replace(/^0+/, "");
	if (!digits) return "0";

	let power = Number(exponent) - fraction.length;
	while (digits.endsWith("0")) {
		digits = digits.slice(0, -1);
		power += 1;
	}

	return `${sign}${digits}e${power}`;
}

export function hasLossyNumber(input) {
	const numberPattern = /-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?/y;
	let inString = false;
	let escaped = false;

	for (let index = 0; index < input.length; index += 1) {
		const character = input[index];

		if (inString) {
			if (escaped) escaped = false;
			else if (character === "\\") escaped = true;
			else if (character === "\"") inString = false;
			continue;
		}

		if (character === "\"") {
			inString = true;
			continue;
		}

		if (character === "-" || (character >= "0" && character <= "9")) {
			numberPattern.lastIndex = index;
			const match = numberPattern.exec(input);
			if (!match) continue;

			const serialized = JSON.stringify(Number(match[0]));
			if (
				!serialized ||
				normalizeDecimal(serialized) !== normalizeDecimal(match[0])
			) return true;
			index += match[0].length - 1;
		}
	}

	return false;
}

export function parseJson(input) {
	try {
		const data = JSON.parse(input);
		if (hasLossyNumber(input)) {
			return {
				success: false,
				data: null,
				error: "JSON contains a number that cannot be preserved exactly by the formatter.",
			};
		}

		return {
			success: true,
			data,
			error: null,
		};
	} catch (error) {
		return {
			success: false,
			data: null,
			error: error.message,
		};
	}
}
