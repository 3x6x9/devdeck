import RegexTester from "@/features/tools/regex-tester/RegexTester";

export const metadata = {
	title: "Regex Tester",
	description:
		"Test JavaScript regular expressions and inspect matches and capture groups."
};

export default function RegexTesterPage() {
	return <RegexTester />;
}
