"use client";

import { useEffect, useRef, useState } from "react";
import { Trash2 } from "lucide-react";

import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue
} from "@/components/ui/select";

import ToolLayout from "@/features/tools/ToolLayout";
import ToolInput from "@/features/tools/shared/ToolInput";
import ToolActions from "@/features/tools/shared/ToolActions";
import ToolError from "@/features/tools/shared/ToolError";
import ToolOutput from "@/features/tools/shared/ToolOutput";

import useTool from "@/hooks/useTool";

import { validateHashInput } from "@/lib/validators/hash";
import { generateHash } from "@/lib/encoding/hash";
import { INPUT_LIMITS } from "@/lib/constants";

const ALGORITHMS = [
	"SHA-1",
	"SHA-256",
	"SHA-384",
	"SHA-512"
];

export default function HashGenerator() {
	const [algorithm, setAlgorithm] = useState("SHA-256");
	const requestId = useRef(0);

	const {
		input,
		handleInputChange,

		output,
		setOutput,

		error,
		setError,

		copied,

		resetStatus,
		resetFeedback,

		handleClear,
		handleCopy,
	} = useTool();

	useEffect(() => () => {
		requestId.current += 1;
	}, []);

	const handleGenerate = async () => {
		const id = ++requestId.current;
		resetStatus();

		const result = validateHashInput(input);

		if (!result.success) {
			setError(result.error);
			return;
		}

		try {
			const hash = await generateHash(result.value, algorithm);
			if (id !== requestId.current) return;
			setOutput(hash);
		} catch (err) {
			if (id !== requestId.current) return;
			console.error(err);
			setError("Failed to generate hash.");
		}
	};

	const handleInputChangeWithInvalidation = (value) => {
		requestId.current += 1;
		handleInputChange(value);
	};

	const onKeyDown = (event) => {
		if (event.nativeEvent.isComposing) return;

		if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
			event.preventDefault();
			handleGenerate();
		}

		if (event.key === "Escape") {
			requestId.current += 1;
			handleClear();
		}
	};

	const handleClearTool = () => {
		requestId.current += 1;
		handleClear();
		setAlgorithm("SHA-256");
	};

	return (
		<ToolLayout
			title="Hash Generator"
			description="Generate SHA-1, SHA-256, SHA-384, and SHA-512 hashes from text."
			category="Generators"
		>
			<div className="mb-4">
				<Select
					value={algorithm}
					onValueChange={(value) => {
						requestId.current += 1;
						setAlgorithm(value);
						resetFeedback();
					}}
				>
					<SelectTrigger aria-label="Algorithm">
						<SelectValue />
					</SelectTrigger>

					<SelectContent>
						{ALGORITHMS.map((algo) => (
							<SelectItem
								key={algo}
								value={algo}
							>
								{algo}
							</SelectItem>
						))}
					</SelectContent>
				</Select>
			</div>

			<ToolInput
				value={input}
				onChange={handleInputChangeWithInvalidation}
				onKeyDown={onKeyDown}
				placeholder="Enter text to hash..."
				maxLength={INPUT_LIMITS.DEFAULT}
				extraText={true}
			/>

			<ToolActions
				actions={[
					{
						label: "Generate",
						onClick: handleGenerate
					},
					{
						label: "Clear",
						icon: Trash2,
						variant: "outline",
						onClick: handleClearTool
					}
				]}
			/>

			<ToolError error={error} />

			<ToolOutput
				output={output}
				placeholder="Generated hash"
				copied={copied}
				onCopy={handleCopy}
			/>
		</ToolLayout>
	);
}