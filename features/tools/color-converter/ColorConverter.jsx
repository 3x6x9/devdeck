"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Trash2 } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import ToolLayout from "@/features/tools/ToolLayout";
import ToolActions from "@/features/tools/shared/ToolActions";
import ToolError from "@/features/tools/shared/ToolError";
import { convertColor } from "@/lib/formatting/color";

const COLOR_FORMATS = [
	{ key: "hex", label: "HEX" },
	{ key: "rgb", label: "RGB" },
	{ key: "hsl", label: "HSL" }
];

export default function ColorConverter() {
	const [input, setInput] = useState("#3498db");
	const [result, setResult] = useState(null);
	const [error, setError] = useState("");
	const [copiedFormat, setCopiedFormat] = useState("");
	const copyTimeout = useRef(null);

	useEffect(() => {
		return () => {
			if (copyTimeout.current) clearTimeout(copyTimeout.current);
		};
	}, []);

	const clearCopiedStatus = () => {
		if (copyTimeout.current) {
			clearTimeout(copyTimeout.current);
			copyTimeout.current = null;
		}
		setCopiedFormat("");
	};

	const convert = (value = input) => {
		setError("");
		setResult(null);
		clearCopiedStatus();

		try {
			setResult(convertColor(value));
		} catch (conversionError) {
			setError(conversionError.message);
		}
	};

	const handleInputChange = (value) => {
		setInput(value);
		setResult(null);
		setError("");
		clearCopiedStatus();
	};

	const handleClear = () => {
		setInput("");
		setResult(null);
		setError("");
		clearCopiedStatus();
	};

	const handleCopy = async (key, value) => {
		try {
			await navigator.clipboard.writeText(value);
			setError("");
			setCopiedFormat(key);
			if (copyTimeout.current) clearTimeout(copyTimeout.current);
			copyTimeout.current = setTimeout(() => {
				setCopiedFormat("");
				copyTimeout.current = null;
			}, 2000);
		} catch (copyError) {
			console.error(copyError);
			setCopiedFormat("");
			setError("Failed to copy color value.");
		}
	};

	const handleKeyDown = (event) => {
		if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
			event.preventDefault();
			convert();
		} else if (event.key === "Escape") {
			handleClear();
		}
	};

	return (
		<ToolLayout
			title="Color Converter"
			description="Convert colors between HEX, RGB, and HSL formats."
			category="Utilities"
		>
			<Card className="space-y-5 p-5">
				<div className="space-y-2">
					<label htmlFor="color-value" className="text-sm font-medium">
						Color value
					</label>
					<div className="flex gap-3">
						<Input
							id="color-value"
							value={input}
							onChange={(event) => handleInputChange(event.target.value)}
							onKeyDown={handleKeyDown}
							placeholder="#3498db, rgb(52, 152, 219), or hsl(204, 70%, 53%)"
							maxLength={80}
							className="font-mono"
						/>
						<div className="flex shrink-0 items-center gap-2 rounded-md border border-input px-2">
							<label htmlFor="color-picker" className="text-xs text-muted-foreground">
								Pick
							</label>
							<input
								id="color-picker"
								type="color"
								value={result?.picker || "#3498db"}
								onChange={(event) => {
									handleInputChange(event.target.value);
									convert(event.target.value);
								}}
								aria-label="Choose a color"
								className="h-7 w-8 cursor-pointer border-0 bg-transparent p-0"
							/>
						</div>
					</div>
					<p className="text-xs text-muted-foreground">
						Accepts 3, 4, 6, or 8-digit HEX and CSS rgb()/hsl() values, including alpha.
					</p>
				</div>

				<ToolError error={error} />

				<ToolActions
					actions={[
						{ label: "Convert", onClick: () => convert() },
						{
							label: "Clear",
							icon: Trash2,
							variant: "outline",
							onClick: handleClear
						}
					]}
				/>
			</Card>

			{result && (
				<Card className="space-y-5 p-5">
					<div className="flex items-center gap-4">
						<div
							role="img"
							aria-label="Color preview"
							className="h-16 w-16 shrink-0 rounded-lg border border-foreground/10"
							style={{ backgroundColor: result.preview }}
						/>
						<div>
							<p className="text-sm font-medium">Color preview</p>
							<p className="text-xs text-muted-foreground">
								{result.preview}
							</p>
						</div>
					</div>

					<div className="space-y-3">
						{COLOR_FORMATS.map(({ key, label }) => (
							<div
								key={key}
								className="flex items-center justify-between gap-3 rounded-md border border-border p-3"
							>
								<div className="min-w-0">
									<p className="text-xs text-muted-foreground">{label}</p>
									<code className="break-all text-sm">{result[key]}</code>
								</div>
								<Button
									type="button"
									variant="ghost"
									size="sm"
									onClick={() => handleCopy(key, result[key])}
									aria-label={`Copy ${label} value`}
								>
									{copiedFormat === key ? (
										<Check className="h-4 w-4" />
									) : (
										<Copy className="h-4 w-4" />
									)}
								</Button>
							</div>
						))}
					</div>
				</Card>
			)}
		</ToolLayout>
	);
}
