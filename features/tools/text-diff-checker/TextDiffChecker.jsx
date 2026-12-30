"use client";

import { useState } from "react";
import { GitCompareArrows, Trash2 } from "lucide-react";

import ToolLayout from "@/features/tools/ToolLayout";
import ToolActions from "@/features/tools/shared/ToolActions";
import ToolError from "@/features/tools/shared/ToolError";
import ToolOutput from "@/features/tools/shared/ToolOutput";
import { Textarea } from "@/components/ui/textarea";
import useTool from "@/hooks/useTool";
import { INPUT_LIMITS } from "@/lib/constants";
import { diffLines } from "@/lib/formatting/text-diff";

export default function TextDiffChecker() {
	const [revisedInput, setRevisedInput] = useState("");
	const {
		input,
		handleInputChange,
		output,
		setOutput,
		error,
		setError,
		copied,
		resetFeedback,
		handleClear: clearOriginal,
		handleCopy,
		handleKeyDown
	} = useTool();

	const handleCompare = () => {
		resetFeedback();

		if (input.length > INPUT_LIMITS.DIFF || revisedInput.length > INPUT_LIMITS.DIFF) {
			setError(`Each text block cannot exceed ${INPUT_LIMITS.DIFF.toLocaleString()} characters.`);
			return;
		}

		if (!input.trim() || !revisedInput.trim()) {
			setError("Enter text in both fields to compare.");
			return;
		}

		setOutput(diffLines(input, revisedInput));
	};

	const handleClear = () => {
		clearOriginal();
		setRevisedInput("");
	};

	const handleRevisedInputChange = (value) => {
		setRevisedInput(value);
		resetFeedback();
	};

	return (
		<ToolLayout
			title="Text Diff Checker"
			description="Compare two text blocks and identify added and removed lines."
			category="Utilities"
		>
			<div className="grid gap-5 md:grid-cols-2">
				<div className="space-y-2">
					<label htmlFor="original-text" className="text-sm font-medium text-muted-foreground">
						Original text
					</label>
					<Textarea
						id="original-text"
						value={input}
						onChange={(event) => handleInputChange(event.target.value)}
						onKeyDown={handleKeyDown(handleCompare)}
						placeholder="Paste the original text..."
						className="min-h-48 resize-y font-mono"
					/>
					<p className="text-right text-xs text-muted-foreground">
						{input.length.toLocaleString()} / {INPUT_LIMITS.DIFF.toLocaleString()}
					</p>
				</div>

				<div className="space-y-2">
					<label htmlFor="revised-text" className="text-sm font-medium text-muted-foreground">
						Revised text
					</label>
					<Textarea
						id="revised-text"
						value={revisedInput}
						onChange={(event) => handleRevisedInputChange(event.target.value)}
						onKeyDown={handleKeyDown(handleCompare)}
						placeholder="Paste the revised text..."
						className="min-h-48 resize-y font-mono"
					/>
					<p className="text-right text-xs text-muted-foreground">
						{revisedInput.length.toLocaleString()} / {INPUT_LIMITS.DIFF.toLocaleString()}
					</p>
				</div>
			</div>

			<ToolActions
				actions={[
					{
						label: "Compare",
						icon: GitCompareArrows,
						onClick: handleCompare
					},
					{
						label: "Clear",
						icon: Trash2,
						variant: "outline",
						onClick: handleClear
					}
				]}
			/>

			<ToolError error={error} />

			<ToolOutput
				output={output}
				placeholder="Run a comparison to see added (+) and removed (-) lines."
				copied={copied}
				onCopy={handleCopy}
			/>
		</ToolLayout>
	);
}
