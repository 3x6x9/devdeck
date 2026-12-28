function splitArguments(value) {
	if (value.includes(",")) {
		const parts = value.split(",").map((part) => part.trim());
		if (parts.length < 3 || parts.length > 4 || parts.some((part) => !part)) {
			throw new Error("Use three color channels and an optional alpha value.");
		}

		return [parts.slice(0, 3), parts[3]];
	}

	const sections = value.split("/");
	if (sections.length > 2) {
		throw new Error("A color can have only one alpha value.");
	}

	const channels = sections[0].trim().split(/\s+/);
	if (channels.length !== 3 || channels.some((part) => !part)) {
		throw new Error("Use three color channels.");
	}

	return [channels, sections[1]?.trim()];
}

function parseNumber(value, label) {
	if (!/^[+-]?(?:\d+\.?\d*|\.\d+)%?$/.test(value)) {
		throw new Error(`Invalid ${label} value.`);
	}

	return {
		value: Number.parseFloat(value),
		percentage: value.endsWith("%")
	};
}

function parseAlpha(value) {
	if (value === undefined) return 1;

	const parsed = parseNumber(value, "alpha");
	const alpha = parsed.percentage ? parsed.value / 100 : parsed.value;
	if (alpha < 0 || alpha > 1) {
		throw new Error("Alpha must be between 0 and 1 (or 0% and 100%).");
	}

	return alpha;
}

function parseRgbChannel(value) {
	const parsed = parseNumber(value, "RGB channel");
	const channel = parsed.percentage ? (parsed.value / 100) * 255 : parsed.value;
	if (channel < 0 || channel > 255) {
		throw new Error("RGB channels must be between 0 and 255 (or 0% and 100%).");
	}

	return channel;
}

function parseHue(value) {
	const match = value.match(/^([+-]?(?:\d+\.?\d*|\.\d+))(deg|rad|turn)?$/i);
	if (!match) throw new Error("Use a hue in degrees, radians, or turns.");

	const amount = Number(match[1]);
	const unit = (match[2] || "deg").toLowerCase();
	const degrees = unit === "rad"
		? amount * (180 / Math.PI)
		: unit === "turn"
			? amount * 360
			: amount;

	return ((degrees % 360) + 360) % 360;
}

function parsePercentage(value, label) {
	const parsed = parseNumber(value, label);
	if (!parsed.percentage || parsed.value < 0 || parsed.value > 100) {
		throw new Error(`${label} must be a percentage between 0% and 100%.`);
	}

	return parsed.value;
}

function hslToRgb(hue, saturation, lightness) {
	const h = hue / 60;
	const s = saturation / 100;
	const l = lightness / 100;
	const chroma = (1 - Math.abs(2 * l - 1)) * s;
	const secondary = chroma * (1 - Math.abs((h % 2) - 1));
	const offset = l - chroma / 2;

	let channels;
	if (h < 1) channels = [chroma, secondary, 0];
	else if (h < 2) channels = [secondary, chroma, 0];
	else if (h < 3) channels = [0, chroma, secondary];
	else if (h < 4) channels = [0, secondary, chroma];
	else if (h < 5) channels = [secondary, 0, chroma];
	else channels = [chroma, 0, secondary];

	return channels.map((channel) => (channel + offset) * 255);
}

function rgbToHsl({ r, g, b }) {
	const red = r / 255;
	const green = g / 255;
	const blue = b / 255;
	const max = Math.max(red, green, blue);
	const min = Math.min(red, green, blue);
	const difference = max - min;
	const lightness = (max + min) / 2;
	let hue = 0;
	let saturation = 0;

	if (difference !== 0) {
		if (max === red) hue = ((green - blue) / difference) % 6;
		else if (max === green) hue = (blue - red) / difference + 2;
		else hue = (red - green) / difference + 4;

		hue *= 60;
		if (hue < 0) hue += 360;
		const denominator = lightness <= 0.5
			? max + min
			: (2 - max) - min;
		saturation = difference / denominator;
	}

	return [hue, saturation * 100, lightness * 100].map((value) =>
		Number(value.toFixed(2))
	);
}

function formatAlpha(alpha) {
	return String(Number(alpha.toFixed(3)));
}

export function convertColor(input) {
	const value = input.trim();
	if (!value) {
		throw new Error("Enter a color value to convert.");
	}

	let color;
	const hex = value.match(/^#?([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i);
	if (hex) {
		let digits = hex[1];
		if (digits.length === 3 || digits.length === 4) {
			digits = [...digits].map((digit) => digit + digit).join("");
		}
		if (digits.length === 6) digits += "ff";

		color = {
			r: Number.parseInt(digits.slice(0, 2), 16),
			g: Number.parseInt(digits.slice(2, 4), 16),
			b: Number.parseInt(digits.slice(4, 6), 16),
			a: Number.parseInt(digits.slice(6, 8), 16) / 255
		};
	} else {
		const match = value.match(/^(rgba?|hsla?)\((.*)\)$/i);
		if (!match) {
			throw new Error("Use HEX, RGB, or HSL color notation.");
		}

		const format = match[1].toLowerCase();
		const [channels, alphaValue] = splitArguments(match[2]);
		const alpha = parseAlpha(alphaValue);
		if (format.startsWith("rgb")) {
			color = {
				r: parseRgbChannel(channels[0]),
				g: parseRgbChannel(channels[1]),
				b: parseRgbChannel(channels[2]),
				a: alpha
			};
		} else {
			color = {
				...(() => {
					const hue = parseHue(channels[0]);
					const saturation = parsePercentage(channels[1], "Saturation");
					const lightness = parsePercentage(channels[2], "Lightness");
					const [r, g, b] = hslToRgb(hue, saturation, lightness);
					return { r, g, b };
				})(),
				a: alpha
			};
		}
	}

	const rgbChannels = [color.r, color.g, color.b].map(Math.round);
	const hexChannels = rgbChannels.map((channel) =>
		channel.toString(16).padStart(2, "0")
	);
	const alphaHex = Math.round(color.a * 255).toString(16).padStart(2, "0");
	const hexValue = `#${hexChannels.join("")}${color.a < 1 ? alphaHex : ""}`;
	const alpha = formatAlpha(color.a);
	const rgbValue = color.a < 1
		? `rgba(${rgbChannels.join(", ")}, ${alpha})`
		: `rgb(${rgbChannels.join(", ")})`;
	const [hue, saturation, lightness] = rgbToHsl(color);
	const hslChannels = [
		`${hue}deg`,
		`${saturation}%`,
		`${lightness}%`
	];
	const hslValue = color.a < 1
		? `hsla(${hslChannels.join(", ")}, ${alpha})`
		: `hsl(${hslChannels.join(", ")})`;

	return {
		hex: hexValue,
		rgb: rgbValue,
		hsl: hslValue,
		picker: `#${hexChannels.join("")}`,
		preview: `rgba(${color.r}, ${color.g}, ${color.b}, ${color.a})`
	};
}
