import DuplicateChecker from "@/features/tools/duplicate-checker/DuplicateChecker";

export const metadata = {
	title: "Duplicate Checker",
	description: "Find repeated words in a text block, ignoring capitalization."
};

export default function DuplicateCheckerPage() {
	return <DuplicateChecker />;
}
