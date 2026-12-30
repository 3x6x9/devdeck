import TextDiffChecker from "@/features/tools/text-diff-checker/TextDiffChecker";

export const metadata = {
	title: "Text Diff Checker",
	description: "Compare two text blocks and identify added and removed lines."
};

export default function TextDiffCheckerPage() {
	return <TextDiffChecker />;
}
