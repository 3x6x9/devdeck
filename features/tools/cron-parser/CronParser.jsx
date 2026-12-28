"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";

import ToolLayout from "@/features/tools/ToolLayout";
import ToolInput from "@/features/tools/shared/ToolInput";
import ToolActions from "@/features/tools/shared/ToolActions";
import ToolError from "@/features/tools/shared/ToolError";
import ToolOutput from "@/features/tools/shared/ToolOutput";

import useTool from "@/hooks/useTool";

import { INPUT_LIMITS } from "@/lib/constants";
import { validateCron } from "@/lib/validators/cron";
import { parseCron } from "@/lib/encoding/cron";
import { formatJson } from "@/lib/formatting/json";

export default function CronParserPage() {
	const [inputError, setInputError] = useState("");

	const {
		input,
		handleInputChange,
		inputExceedsLimit,

		output,
		setOutput,

		error,

		copied,

		resetFeedback,
		handleClear,
		handleCopy,
		handleKeyDown
	} = useTool();

	const handleParse = () => {
		resetFeedback();
		setInputError("");
		if (inputExceedsLimit(INPUT_LIMITS.DEFAULT)) return;

		const result = validateCron(input);

		if (!result.valid) {
			setInputError(result.error);
			return;
		}

		const parsed = parseCron(result.value);

		setOutput(formatJson(parsed));
	};

	const handleClearTool = () => {
		setInputError("");
		handleClear();
	};

	const handleKeyDownWithValidation = handleKeyDown((event) => {
		setInputError("");
		handleParse(event);
	});

	const onKeyDown = (event) => {
		if (event.key === "Escape") setInputError("");
		handleKeyDownWithValidation(event);
	};

	return (
		<ToolLayout
			title="Cron Parser"
			description="Parse and inspect cron expressions by breaking them into their individual time fields."
			category="Parsing"
		>
			<ToolInput
				value={input}
				onChange={(value) => {
					setInputError("");
					handleInputChange(value);
				}}
				onKeyDown={onKeyDown}
				placeholder="*/5 * * * *"
				maxLength={INPUT_LIMITS.DEFAULT}
				validationError={inputError}
				errorId="cron-input-error"
			/>

			<ToolActions
				actions={[
					{
						label: "Parse",
						onClick: handleParse
					},
					{
						label: "Clear",
						icon: Trash2,
						variant: "outline",
						onClick: handleClearTool
					}
				]}
			/>

			<ToolError error={inputError} id="cron-input-error" />
			<ToolError error={error} />

			<ToolOutput
				output={output}
				placeholder="Parsed Cron"
				copied={copied}
				onCopy={handleCopy}
			/>
		</ToolLayout>
	);
}