"use client";

import { Trash2, ArrowLeftRight } from "lucide-react";

import ToolLayout from "@/features/tools/ToolLayout";

import { INPUT_LIMITS } from "@/lib/constants";

import useTool from "@/hooks/useTool";

import ToolInput from "@/features/tools/shared/ToolInput";
import ToolActions from "@/features/tools/shared/ToolActions";
import ToolError from "@/features/tools/shared/ToolError";
import ToolOutput from "@/features/tools/shared/ToolOutput";

export default function UrlEncoder() {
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

		try {
			resetStatus();
			setOutput(encodeURIComponent(input));
		} catch {
			setOutput("");
			setError("Invalid input for encoding.");
		}
	};

	const handleDecode = () => {
		if (inputExceedsLimit(INPUT_LIMITS.URL_ENCODED)) return;

		try {
			resetStatus();
			setOutput(decodeURIComponent(input));
		} catch {
			setOutput("");
			setError("Invalid encoded URL.");
		}
	};

	return (
		<ToolLayout
			title="URL Encoder"
			description="Encode or decode URL strings safely."
			category="Encoding"
		>
			<ToolInput
				value={input}
				onChange={handleInputChange}
				onKeyDown={handleKeyDown(handleEncode)}
				placeholder="Enter text or a URL..."
				maxLength={INPUT_LIMITS.URL_ENCODED}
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
				placeholder="Your encoded or decoded output will appear here."
				copied={copied}
				onCopy={handleCopy}
			/>
		</ToolLayout>
	);
}