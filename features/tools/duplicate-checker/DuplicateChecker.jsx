"use client";

import { ListChecks, RotateCcw } from "lucide-react";

import { Textarea } from "@/components/ui/textarea";
import ToolLayout from "@/features/tools/ToolLayout";
import ToolActions from "@/features/tools/shared/ToolActions";
import ToolError from "@/features/tools/shared/ToolError";
import ToolOutput from "@/features/tools/shared/ToolOutput";
import useTool from "@/hooks/useTool";
import { findDuplicateWords } from "@/lib/analysis/duplicate-words";
import { INPUT_LIMITS } from "@/lib/constants";

export default function DuplicateChecker() {
	const {
		input,
		handleInputChange,
		output,
		setOutput,
		error,
		setError,
		copied,
		resetFeedback,
		handleClear,
		handleCopy,
		handleKeyDown
	} = useTool();

	const handleCheck = () => {
		resetFeedback();

		if (input.length > INPUT_LIMITS.DUPLICATE) {
			setError(`Input cannot exceed ${INPUT_LIMITS.DUPLICATE.toLocaleString()} characters.`);
			return;
		}

		if (!input.trim()) {
			setError("Enter text to check.");
			return;
		}

		const duplicates = findDuplicateWords(input);
		if (duplicates.length === 0) {
			setOutput("No duplicate words found.");
			return;
		}

		const lines = duplicates.map(({ word, count }) => `${word} — ${count} occurrences`);
		setOutput(`Duplicate words found: ${duplicates.length}\n\n${lines.join("\n")}`);
	};

	return (
		<ToolLayout
			title="Duplicate Checker"
			description="Find repeated words across the whole text, ignoring capitalization."
			category="Utilities"
		>
			<div className="space-y-2">
				<label htmlFor="duplicate-checker-input" className="text-sm font-medium text-muted-foreground">
					Text to check
				</label>
				<Textarea
					id="duplicate-checker-input"
					value={input}
					onChange={(event) => handleInputChange(event.target.value)}
					onKeyDown={handleKeyDown(handleCheck)}
					placeholder="Paste or type text to find repeated words..."
					className="min-h-48 resize-y font-mono"
					maxLength={INPUT_LIMITS.DUPLICATE}
				/>
				<p className="text-right text-xs text-muted-foreground">
					{input.length.toLocaleString()} / {INPUT_LIMITS.DUPLICATE.toLocaleString()}
				</p>
			</div>

			<ToolActions
				actions={[
					{
						label: "Check duplicates",
						icon: ListChecks,
						onClick: handleCheck
					},
					{
						label: "Clear",
						icon: RotateCcw,
						variant: "outline",
						onClick: handleClear
					}
				]}
			/>

			<ToolError error={error} />

			<ToolOutput
				output={output}
				placeholder="Duplicate words and their occurrence counts will appear here."
				copied={copied}
				onCopy={handleCopy}
			/>
		</ToolLayout>
	);
}
