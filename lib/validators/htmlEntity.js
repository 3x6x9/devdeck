import { INPUT_LIMITS } from "@/lib/constants";

export function validateHtmlEntityInput(input) {
	if (!input) {
		return {
			success: false,
			error: "Please enter some text."
		};
	}

	if (input.length > INPUT_LIMITS.HTML_ENTITY_ENCODED) {
		return {
			success: false,
			error: `Input cannot exceed ${INPUT_LIMITS.HTML_ENTITY_ENCODED.toLocaleString()} characters.`
		};
	}

	return {
		success: true,
		value: input
	};
}
