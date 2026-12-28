const DAY_NAMES = {
	0: "Sunday",
	1: "Monday",
	2: "Tuesday",
	3: "Wednesday",
	4: "Thursday",
	5: "Friday",
	6: "Saturday",
	7: "Sunday"
};

const MONTH_NAMES = {
	1: "January",
	2: "February",
	3: "March",
	4: "April",
	5: "May",
	6: "June",
	7: "July",
	8: "August",
	9: "September",
	10: "October",
	11: "November",
	12: "December"
};

function describeRange(value, mapper) {
	const [start, end] = value.split("-");

	return `${mapper(start)} through ${mapper(end)}`;
}

function describeStep(value, type) {
	const [base, interval] = value.split("/");
	const unit = {
		minute: "minutes",
		hour: "hours",
		dayOfMonth: "days of the month",
		month: "months",
		dayOfWeek: "days of the week"
	}[type];

	if (!unit || base === "*") return null;

	const [start, end] = base.split("-");
	if (!/^\d+$/.test(start) || (end !== undefined && !/^\d+$/.test(end))) {
		return null;
	}

	const startName = type === "month"
		? MONTH_NAMES[Number(start)] ?? start
		: type === "dayOfWeek"
			? DAY_NAMES[Number(start)] ?? start
			: start;
	const boundary = type === "minute"
		? "within each hour"
		: type === "hour"
			? "within each day"
			: null;

	if (end === undefined) {
		if (boundary) {
			const field = type === "minute" ? "minute" : "hour";
			const reset = type === "minute" ? "each hour" : "each day";
			return `Every ${interval} ${unit} starting at ${field} ${startName} of ${reset}`;
		}

		return `Every ${interval} ${unit} starting at ${startName}`;
	}

	const endName = type === "month"
		? MONTH_NAMES[Number(end)] ?? end
		: type === "dayOfWeek"
			? DAY_NAMES[Number(end)] ?? end
			: end;
	if (boundary) {
		const field = type === "minute" ? "minute" : "hour";
		return `Every ${interval} ${unit} from ${field} ${startName} through ${endName} ${boundary}`;
	}

	return `Every ${interval} ${unit} from ${startName} through ${endName}`;
}

function describeDayOfWeek(value) {
	if (value.includes("/")) {
		const [base, interval] = value.split("/");
		if (base.includes("-")) {
			return describeDayOfWeekRange(base, Number(interval));
		}

		return describeStep(value, "dayOfWeek") ?? value;
	}

	if (value.includes("-")) {
		return describeDayOfWeekRange(value);
	}

	return DAY_NAMES[Number(value)] ?? `Day ${value}`;
}

function describeDayOfWeekRange(value, step = 1) {
	const [start, end] = value.split("-").map(Number);
	const selectedDays = [];

	for (let day = start; day <= end; day += step) {
		selectedDays.push(DAY_NAMES[day] ?? String(day));
	}

	if (step > 1 || selectedDays.length > 2 || selectedDays[0] === selectedDays.at(-1)) {
		return selectedDays.join(", ");
	}

	return `${selectedDays[0]} through ${selectedDays.at(-1)}`;
}

function describeMonth(value) {
	if (value.includes("/")) {
		return describeStep(value, "month") ?? value;
	}

	if (value.includes("-")) {
		return describeRange(
			value,
			(month) => MONTH_NAMES[Number(month)] ?? month
		);
	}

	return MONTH_NAMES[Number(value)] ?? `Month ${value}`;
}

function describeDayOfMonth(value) {
	if (value.includes("/")) {
		return value;
	}

	if (value.includes("-")) {
		return describeRange(
			value,
			(day) => day
		);
	}

	return value;
}

function describeValue(value, type) {
	if (value.includes(",")) {
		return value
			.split(",")
			.map((part) => describeValue(part, type))
			.join(", ");
	}

	if (value === "*") {
		const defaults = {
			minute: "Every minute",
			hour: "Every hour",
			dayOfMonth: "Every day of the month",
			month: "Every month",
			dayOfWeek: "Every day of the week"
		};

		return defaults[type];
	}

	if (value.startsWith("*/")) {
		const interval = value.replace("*/", "");

		switch (type) {
			case "minute":
				return `Every ${interval} minutes within each hour`;

			case "hour":
				return `Every ${interval} hours within each day`;

			case "dayOfMonth":
				return `Every ${interval} days of the month`;

			case "month":
				return `Every ${interval} months`;

			case "dayOfWeek":
				return `Every ${interval} days of the week`;

			default:
				return value;
		}
	}

	if (value.includes("/")) {
		if (type === "dayOfWeek" && value.split("/")[0].includes("-")) {
			return describeDayOfWeek(value);
		}

		return describeStep(value, type) ?? value;
	}

	switch (type) {
		case "minute":
			return `At minute ${value}`;

		case "hour":
			return `At hour ${value}`;

		case "dayOfMonth":
			return `On days ${describeDayOfMonth(value)} of the month`;

		case "month":
			return `In ${describeMonth(value)}`;

		case "dayOfWeek":
			return describeDayOfWeek(value);

		default:
			return value;
	}
}

function createDetails(fields) {
	return {
		minute: describeValue(fields.minute, "minute"),
		hour: describeValue(fields.hour, "hour"),
		dayOfMonth: describeValue(fields.dayOfMonth, "dayOfMonth"),
		month: describeValue(fields.month, "month"),
		dayOfWeek: describeValue(fields.dayOfWeek, "dayOfWeek")
	};
}

export function parseCron(expression) {
	const [
		minute,
		hour,
		dayOfMonth,
		month,
		dayOfWeek
	] = expression.split(/\s+/);

	const fields = {
		minute,
		hour,
		dayOfMonth,
		month,
		dayOfWeek
	};

	return {
		expression,

		fields: {
			...fields
		},

		details: createDetails(fields)
	};
}