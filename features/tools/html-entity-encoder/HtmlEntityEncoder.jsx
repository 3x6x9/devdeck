"use client";

import { Trash2, ArrowLeftRight } from "lucide-react";

import ToolLayout from "@/features/tools/ToolLayout";

import { INPUT_LIMITS } from "@/lib/constants";

import useTool from "@/hooks/useTool";

import ToolInput from "@/features/tools/shared/ToolInput";
import ToolActions from "@/features/tools/shared/ToolActions";
import ToolError from "@/features/tools/shared/ToolError";
import ToolOutput from "@/features/tools/shared/ToolOutput";

import { validateHtmlEntityInput } from "@/lib/validators/htmlEntity";
import {
	encodeHtmlEntities,
	decodeHtmlEntities
} from "@/lib/encoding/htmlEntity";

export default function HtmlEntityEncoder() {
	const {
		input,
		handleInputChange,
		inputExceedsLimit,

		output,
		setOutput,

		error,
		setError,

		copied,

		resetStatus,

		handleClear,
		handleCopy,
		handleKeyDown
	} = useTool();

	const handleEncode = () => {
		if (inputExceedsLimit(INPUT_LIMITS.DEFAULT)) return;

		resetStatus();

		const result = validateHtmlEntityInput(input);

		if (!result.success) {
			setError(result.error);
			setOutput("");
			return;
		}

		try {
			setOutput(encodeHtmlEntities(result.value));
		} catch (err) {
			console.error(err);
			setOutput("");
			setError("Failed to encode HTML entities.");
		}
	};

	const handleDecode = () => {
		if (inputExceedsLimit(INPUT_LIMITS.HTML_ENTITY_ENCODED)) return;

		resetStatus();

		const result = validateHtmlEntityInput(input);

		if (!result.success) {
			setError(result.error);
			setOutput("");
			return;
		}

		try {
			setOutput(decodeHtmlEntities(result.value));
		} catch (err) {
			console.error(err);
			setOutput("");
			setError("Failed to decode HTML entities.");
		}
	};

	return (
		<ToolLayout
			title="HTML Entity Encoder"
			description="Encode or decode HTML entities safely."
			category="Encoding"
		>
			<ToolInput
				value={input}
				onChange={handleInputChange}
				onKeyDown={handleKeyDown(handleEncode)}
				placeholder="Enter HTML text..."
				maxLength={INPUT_LIMITS.HTML_ENTITY_ENCODED}
			/>

			<ToolActions
				actions={[
					{
						label: "Encode",
						onClick: handleEncode
					},
					{
						label: "Decode",
						icon: ArrowLeftRight,
						variant: "secondary",
						onClick: handleDecode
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
				placeholder="Your encoded or decoded HTML entity output will appear here."
				copied={copied}
				onCopy={handleCopy}
			/>
		</ToolLayout>
	);
}