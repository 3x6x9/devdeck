import {
	QrCode,
	Clock3,
	CodeXml,
	Binary,
	Braces,
	KeyRound,
	Fingerprint,
	Hash,
	Link,
	Globe,
	CalendarClock,
	FileText,
	BadgeInfo,
	Palette,
	GitCompareArrows,
	ListChecks,
	Regex
} from "lucide-react";

/**
 * DevDeck Tool Registry
 * Single source of truth for all tools in the application
 */
export const tools = [
	{
		id: "qr-code-generator",
		title: "QR Code Generator",
		description: "Generate QR codes from text, URLs, or Wi-Fi credentials.",
		href: "/tools/qr-code-generator",
		status: "available", // available | coming-soon | planned
		category: "Generators",
		icon: QrCode,
		accent: "emerald",
		featured: true,
		tags: ["qr", "encode", "utility", "generator"]
	},

	{
		id: "unix-time-converter",
		title: "Unix Time Converter",
		description: "Convert Unix timestamps to readable local time.",
		href: "/tools/unix-time-converter",
		status: "available",
		category: "Converters",
		icon: Clock3,
		accent: "cyan",
		featured: false,
		tags: ["time", "unix", "date"]
	},
	{
		id: "url-encoder",
		title: "URL Encoder",
		description: "Encode and decode URLs safely.",
		href: "/tools/url-encoder",
		status: "available",
		category: "Encoding",
		icon: Link,
		accent: "violet",
		featured: false,
		tags: ["url", "encode", "decode", "uri"]
	},
	{
		id: "base64-encoder",
		title: "Base64 Encoder",
		description: "Encode and decode Base64 strings.",
		href: "/tools/base64-encoder",
		status: "available",
		category: "Encoding",
		accent: "orange",
		icon: Binary,
		tags: ["base64", "encode", "decode", "text"],
		featured: false
	},
	{
		id: "json-formatter",
		title: "JSON Formatter",
		description: "Format, validate and minify JSON.",
		href: "/tools/json-formatter",
		category: "Utilities",
		accent: "red",
		featured: false,
		tags: ["json", "formatter", "validator"],
		icon: Braces,
		status: "available"
	},
	{
		id: "jwt-decoder",
		title: "JWT Decoder",
		description: "Decode JWT headers and payloads instantly.",
		href: "/tools/jwt-decoder",
		category: "Encoding",
		accent: "purple",
		featured: false,
		tags: ["jwt", "token", "json", "auth"],
		icon: BadgeInfo,
		status: "available"
	},
	{
		id: "hash-generator",
		title: "Hash Generator",
		description: "Generate SHA-1, SHA-256, SHA-384, and SHA-512 hashes from text.",
		href: "/tools/hash-generator",
		category: "Generators",
		accent: "yellow",
		tags: ["hash", "sha", "crypto", "security"],
		featured: false,
		icon: Hash,
		status: "available"
	},
	{
		id: "uuid-generator",
		title: "UUID Generator",
		description: "Generate one or more RFC 4122 version 4 UUIDs instantly.",
		href: "/tools/uuid-generator",
		category: "Generators",
		accent: "pink",
		tags: ["uuid", "guid", "identifier", "random"],
		featured: false,
		icon: Fingerprint,
		status: "available"
	},
	{
		id: "html-entity-encoder",
		title: "HTML Entity Encoder",
		description: "Encode and decode HTML entities for safe display in HTML documents.",
		href: "/tools/html-entity-encoder",
		category: "Encoding",
		accent: "lime",
		tags: ["html", "entity", "encode", "decode", "escape"],
		featured: false,
		icon: CodeXml,
		status: "available"
	},
	{
		id: "url-parser",
		title: "URL Parser",
		description: "Parse and inspect the components of a URL, including the protocol, hostname, path, query parameters, and hash.",
		href: "/tools/url-parser",
		category: "Parsing",
		accent: "blue",
		tags: [
			"url",
			"parser",
			"query",
			"hostname",
			"protocol",
			"web"
		],
		featured: false,
		icon: Globe,
		status: "available"
	},
	{
		id: "cron-parser",
		title: "Cron Parser",
		description: "Parse and inspect cron expressions by breaking them into their individual time fields.",
		href: "/tools/cron-parser",
		category: "Parsing",
		accent: "sky",
		tags: [
			"cron",
			"parser",
			"schedule",
			"expression",
			"automation"
		],
		featured: false,
		icon: CalendarClock,
		status: "available"
	},
	{
		id: "filler-text-generator",
		title: "Filler Text Generator",
		description: "Generate developer-themed placeholder text for mockups, prototypes, and UI testing.",
		href: "/tools/filler-text-generator",
		category: "Generators",
		accent: "fuchsia",
		tags: [
			"placeholder",
			"lorem ipsum",
			"text",
			"mock data",
			"developer"
		],
		featured: false,
		icon: FileText,
		status: "available"
	},
	{
		id: "password-generator",
		title: "Password Generator",
		description:
			"Generate secure, customizable passwords with configurable length and character sets.",
		href: "/tools/password-generator",
		category: "Generators",
		accent: "stone",
		tags: [
			"password",
			"generator",
			"security",
			"random",
			"crypto"
		],
		featured: true,
		icon: KeyRound,
		status: "available"
	},
	{
		id: "color-converter",
		title: "Color Converter",
		description: "Convert colors between HEX, RGB, and HSL formats.",
		href: "/tools/color-converter",
		status: "available",
		category: "Converters",
		icon: Palette,
		accent: "rose",
		featured: false,
		tags: ["color", "hex", "rgb", "hsl", "css", "converter"]
	},
	{
		id: "text-diff-checker",
		title: "Text Diff Checker",
		description: "Compare two text blocks and highlight added and removed lines.",
		href: "/tools/text-diff-checker",
		status: "available",
		category: "Utilities",
		icon: GitCompareArrows,
		accent: "indigo",
		featured: false,
		tags: ["diff", "compare", "text", "changes", "difference"]
	},
	{
		id: "regex-tester",
		title: "Regex Tester",
		description: "Test JavaScript regular expressions and inspect matches and capture groups.",
		href: "/tools/regex-tester",
		status: "available",
		category: "Utilities",
		icon: Regex,
		accent: "amber",
		featured: false,
		tags: ["regex", "regexp", "pattern", "matching", "capture"]
	},
	{
		id: "duplicate-checker",
		title: "Duplicate Checker",
		description: "Find repeated words in a text block, ignoring capitalization.",
		href: "/tools/duplicate-checker",
		status: "available",
		category: "Utilities",
		icon: ListChecks,
		accent: "teal",
		featured: false,
		tags: ["duplicate", "words", "text", "repeat", "checker"]
	}
];

/**
 * Helper: get featured tools for homepage
 */
export function getFeaturedTools() {
	return tools.filter((tool) => tool.featured);
}

/**
 * Helper: get tool by id (used for dynamic pages later)
 */
export function getToolById(id) {
	return tools.find((tool) => tool.id === id);
}

/**
 * Helper: get tools by status
 */
export function getToolsByStatus(status) {
	return tools.filter((tool) => tool.status === status);
}

export function getCategorySlug(category) {
	return category.toLowerCase();
}

export function getToolCategories() {
	const categoryOrder = ["Generators", "Converters", "Encoding", "Parsing", "Utilities"];
	const categoriesInUse = new Set(tools.map((tool) => tool.category));

	return [
		...categoryOrder.filter((category) => categoriesInUse.has(category)),
		...Array.from(categoriesInUse).filter(
			(category) => !categoryOrder.includes(category)
		)
	];
}

export function getCategoryFromSlug(slug) {
	const normalizedSlug = slug.toLowerCase();
	return tools.find(
		(tool) => getCategorySlug(tool.category) === normalizedSlug
	)?.category;
}