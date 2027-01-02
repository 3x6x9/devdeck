"use client";

import { useMemo, useState } from "react";
import { Copy, RotateCcw } from "lucide-react";

import ToolLayout from "@/features/tools/ToolLayout";
import ToolActions from "@/features/tools/shared/ToolActions";
import ToolError from "@/features/tools/shared/ToolError";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { INPUT_LIMITS } from "@/lib/constants";
import { testRegex } from "@/lib/analysis/regex";

const FLAG_OPTIONS = [
	{ flag: "g", label: "global", title: "Find all matches" },
	{ flag: "i", label: "ignore case", title: "Case-insensitive matching" },
	{ flag: "m", label: "multiline", title: "^ and $ match line boundaries" },
	{ flag: "s", label: "dotAll", title: ". matches newline characters" },
	{ flag: "u", label: "unicode", title: "Enable Unicode mode" }
];

export default function RegexTester() {
	const [pattern, setPattern] = useState("\\b([\\w.-]+)@([\\w.-]+\\.\\w+)\\b");
	const [text, setText] = useState(
		"Contact support@example.com or billing@example.org for help.\nNot an email: devdeck"
	);
	const [flags, setFlags] = useState({ g: true, i: false, m: false, s: false, u: true });
	const [copied, setCopied] = useState(false);
	const [copyError, setCopyError] = useState("");

	const flagString = useMemo(
		() => FLAG_OPTIONS.map(({ flag }) => (flags[flag] ? flag : "")).join(""),
		[flags]
	);

	const result = useMemo(() => {
		if (text.length > INPUT_LIMITS.REGEX) {
			return { matches: [], error: `Test text cannot exceed ${INPUT_LIMITS.REGEX.toLocaleString()} characters.` };
		}
		if (pattern.length > 500) {
			return { matches: [], error: "Regex pattern cannot exceed 500 characters." };
		}
		return testRegex(pattern, text, flagString);
	}, [pattern, text, flagString]);

	const highlightedText = useMemo(() => {
		if (!text || result.error || result.matches.length === 0) return null;

		const segments = [];
		let cursor = 0;

		result.matches.forEach((match, index) => {
			if (match.start === match.end || match.start < cursor) return;
			if (match.start > cursor) {
				segments.push(text.slice(cursor, match.start));
			}
			segments.push(
				<mark
					key={`${match.start}-${match.end}-${index}`}
					className="rounded-sm bg-primary/20 px-0.5 text-foreground"
				>
					{text.slice(match.start, match.end)}
				</mark>
			);
			cursor = match.end;
		});

		if (cursor < text.length) segments.push(text.slice(cursor));
		return segments;
	}, [text, result]);

	const toggleFlag = (flag) => {
		setCopied(false);
		setCopyError("");
		setFlags((current) => ({ ...current, [flag]: !current[flag] }));
	};

	const handleCopy = async () => {
		try {
			await navigator.clipboard.writeText(`/${pattern}/${flagString}`);
			setCopied(true);
			setCopyError("");
			window.setTimeout(() => setCopied(false), 2000);
		} catch (error) {
			console.error(error);
			setCopyError("Failed to copy regular expression.");
		}
	};

	const handleClear = () => {
		setPattern("");
		setText("");
		setCopied(false);
		setCopyError("");
	};

	return (
		<ToolLayout
			title="Regex Tester"
			description="Test JavaScript regular expressions and inspect matches and capture groups."
			category="Utilities"
		>
			<div className="space-y-2">
				<label htmlFor="regex-pattern" className="text-sm font-medium text-muted-foreground">
					Pattern
				</label>
				<div className="flex items-center rounded-md border border-input bg-transparent focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50">
					<span className="pl-3 font-mono text-muted-foreground">/</span>
					<Input
						id="regex-pattern"
						value={pattern}
						onChange={(event) => setPattern(event.target.value)}
						placeholder="Enter a regular expression..."
						className="border-0 shadow-none focus-visible:ring-0"
						maxLength={500}
					/>
					<span className="pr-3 font-mono text-muted-foreground">/{flagString}</span>
				</div>
				<p className="text-right text-xs text-muted-foreground">
					{pattern.length.toLocaleString()} / 500
				</p>
			</div>

			<div className="flex flex-wrap gap-x-5 gap-y-3">
				{FLAG_OPTIONS.map(({ flag, label, title }) => (
					<label key={flag} className="flex items-center gap-2 text-sm" title={title}>
						<Checkbox
							checked={flags[flag]}
							onCheckedChange={() => toggleFlag(flag)}
							aria-label={title}
						/>
						<span className="font-mono">{flag}</span>
						<span className="text-muted-foreground">{label}</span>
					</label>
				))}
			</div>

			<div className="space-y-2">
				<label htmlFor="regex-test-text" className="text-sm font-medium text-muted-foreground">
					Test text
				</label>
				<Textarea
					id="regex-test-text"
					value={text}
					onChange={(event) => setText(event.target.value)}
					placeholder="Enter text to test..."
					className="min-h-40 resize-y font-mono"
					maxLength={INPUT_LIMITS.REGEX}
				/>
				<p className="text-right text-xs text-muted-foreground">
					{text.length.toLocaleString()} / {INPUT_LIMITS.REGEX.toLocaleString()}
				</p>
			</div>

			<ToolActions
				actions={[
					{
						label: copied ? "Copied" : "Copy regex",
						icon: Copy,
						onClick: handleCopy,
						disabled: !pattern
					},
					{
						label: "Clear",
						icon: RotateCcw,
						variant: "outline",
						onClick: handleClear
					}
				]}
			/>

			<ToolError error={result.error || copyError} />

			<div className="grid gap-4 lg:grid-cols-2">
				<Card>
					<CardContent className="p-4">
						<div className="mb-3 flex items-center justify-between">
							<span className="text-sm font-medium text-muted-foreground">Matches</span>
							<Badge variant="secondary">
								{result.matches.length}
							</Badge>
						</div>
						<div className="max-h-72 overflow-auto whitespace-pre-wrap break-words font-mono text-sm">
							{result.error
								? ""
								: highlightedText || (
									<span className="text-muted-foreground">
										{text ? "No matches" : "Enter test text"}
									</span>
								)}
						</div>
					</CardContent>
				</Card>

				<Card>
					<CardContent className="p-4">
						<div className="mb-3 flex items-center justify-between">
							<span className="text-sm font-medium text-muted-foreground">Match details</span>
						</div>
						{result.matches.length > 0 ? (
							<div className="max-h-72 space-y-3 overflow-auto">
								{result.matches.map((match, index) => (
									<div key={`${match.index}-${index}`} className="rounded-md border p-3 text-sm">
										<div className="flex items-center justify-between gap-3">
											<span className="break-all font-mono">{match.text || "(empty)"}</span>
											<Badge variant="outline">{match.index}-{match.end}</Badge>
										</div>
										{match.captures.length > 0 && (
											<div className="mt-2 space-y-1 text-xs text-muted-foreground">
												{match.captures.map((capture, captureIndex) => (
													<div key={captureIndex} className="break-all font-mono">
														Group {captureIndex + 1}: {capture ?? "undefined"}
													</div>
												))}
											</div>
										)}
										{Object.keys(match.groups).length > 0 && (
											<div className="mt-2 space-y-1 text-xs text-muted-foreground">
												{Object.entries(match.groups).map(([name, capture]) => (
													<div key={name} className="break-all font-mono">
														{name}: {capture ?? "undefined"}
													</div>
												))}
											</div>
										)}
									</div>
								))}
							</div>
						) : (
							<p className="text-sm text-muted-foreground">
								{result.error ? "Fix the pattern to inspect matches." : "Match details will appear here."}
							</p>
						)}
					</CardContent>
				</Card>
			</div>
		</ToolLayout>
	);
}
