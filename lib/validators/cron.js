import { INPUT_LIMITS } from "@/lib/constants";

const FIELD_RANGES = {
	minute: {
		min: 0,
		max: 59
	},

	hour: {
		min: 0,
		max: 23
	},

	dayOfMonth: {
		min: 1,
		max: 31
	},

	month: {
		min: 1,
		max: 12
	},

	dayOfWeek: {
		min: 0,
		max: 7
	}
};

function validateField(value, range) {
	if (value === "*") {
		return true;
	}

	const parts = value.split(",");
	if (parts.some((part) => !part)) {
		return false;
	}

	return parts.every((part) => {
		const stepParts = part.split("/");
		if (stepParts.length > 2 || stepParts.some((stepPart) => !stepPart)) {
			return false;
		}

		const [base, step] = stepParts;
		if (step !== undefined) {
			if (!isValidStep(step)) {
				return false;
			}

			if (base === "*") {
				return Number(step) <= range.max;
			}

			if (base.includes("-")) {
				const rangeParts = base.split("-");
				if (rangeParts.length !== 2) {
					return false;
				}

				const [start, end] = rangeParts;
				return (
					isValidNumber(start, range) &&
					isValidNumber(end, range) &&
					Number(start) <= Number(end)
				);
			}

			return isValidNumber(base, range);
		}

		if (base.includes("-")) {
			const rangeParts = base.split("-");

			if (rangeParts.length !== 2) {
				return false;
			}

			const [start, end] = rangeParts;

			return (
				isValidNumber(start, range) &&
				isValidNumber(end, range) &&
				Number(start) <= Number(end)
			);
		}

		return isValidNumber(base, range);
	});
}

function isValidNumber(value, range) {
	if (!/^\d+$/.test(value)) {
		return false;
	}

	const number = Number(value);

	return (
		Number.isSafeInteger(number) &&
		number >= range.min &&
		number <= range.max
	);
}

function isValidStep(value) {
	if (!/^\d+$/.test(value)) {
		return false;
	}

	const step = Number(value);
	return Number.isSafeInteger(step) && step >= 1;
}

export function validateCron(input) {
	const value = input.trim();

	if (!value) {
		return {
			valid: false,
			error: "Please enter a cron expression."
		};
	}

	const fields = value.split(/\s+/);

	if (fields.length !== INPUT_LIMITS.CRON_FIELD_COUNT) {
		return {
			valid: false,
			error: "Cron expression must contain 5 fields."
		};
	}

	const [
		minute,
		hour,
		dayOfMonth,
		month,
		dayOfWeek
	] = fields;

	const cronFields = [
		{
			value: minute,
			name: "minute",
			range: FIELD_RANGES.minute
		},
		{
			value: hour,
			name: "hour",
			range: FIELD_RANGES.hour
		},
		{
			value: dayOfMonth,
			name: "day of month",
			range: FIELD_RANGES.dayOfMonth
		},
		{
			value: month,
			name: "month",
			range: FIELD_RANGES.month
		},
		{
			value: dayOfWeek,
			name: "day of week",
			range: FIELD_RANGES.dayOfWeek
		}
	];

	for (const field of cronFields) {
		if (!validateField(field.value, field.range)) {
			return {
				valid: false,
				error: `Invalid ${field.name} value: ${field.value}`
			};
		}
	}

	return {
		valid: true,
		value
	};
}