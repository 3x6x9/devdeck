"use client";

import { useEffect, useRef, useState } from "react";

export default function useTool() {
	const [input, setInput] = useState("");
	const [output, setOutputState] = useState("");
	const [error, setError] = useState("");
	const [copied, setCopied] = useState(false);

	const copyTimeout = useRef(null);
	const outputRevision = useRef(0);
	const copyRequest = useRef(0);

	const setOutput = (value) => {
		outputRevision.current += 1;
		copyRequest.current += 1;
		if (copyTimeout.current) {
			clearTimeout(copyTimeout.current);
			copyTimeout.current = null;
		}
		setCopied(false);
		setOutputState(value);
	};

	const resetStatus = () => {
		setError("");
		setCopied(false);
	}

	const resetFeedback = () => {
		resetStatus();
		setOutput("");
	};

	const handleInputChange = (value) => {
		setInput(value);
		resetFeedback();
	};

	const inputExceedsLimit = (maxLength) => {
		if (input.length <= maxLength) return false;

		setError(
			`Input cannot exceed ${maxLength.toLocaleString()} characters.`
		);
		setOutput("");
		return true;
	};

	const handleClear = () => {
		if (copyTimeout.current) {
			clearTimeout(copyTimeout.current);
			copyTimeout.current = null;
		}

		setInput("");
		resetFeedback();
	};

	const handleCopy = async () => {
		if (!output) return;

		const request = ++copyRequest.current;
		const revision = outputRevision.current;
		const copiedOutput = output;

		try {
			await navigator.clipboard.writeText(copiedOutput);
			if (
				request !== copyRequest.current ||
				revision !== outputRevision.current
			) return;

			setError("");
			setCopied(true);

			if (copyTimeout.current) {
				clearTimeout(copyTimeout.current);
			}

			copyTimeout.current = setTimeout(() => {
				if (
					request === copyRequest.current &&
					revision === outputRevision.current
				) {
					setCopied(false);
					copyTimeout.current = null;
				}
			}, 2000);

		} catch (err) {
			if (
				request !== copyRequest.current ||
				revision !== outputRevision.current
			) return;

			console.error(err);
			setCopied(false);
			setError("Failed to copy output.");
		}
	};

	const handleKeyDown = (onSubmit) => (e) => {
		if (e.nativeEvent.isComposing) return;

		if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
			e.preventDefault();
			onSubmit();
		}

		if (e.key === "Escape") {
			handleClear();
		}
	};

	useEffect(() => {
		return () => {
			if (copyTimeout.current) {
				clearTimeout(copyTimeout.current);
			}
		};
	}, []);

	return {
		input,
		handleInputChange,
		inputExceedsLimit,

		output,
		setOutput,

		error,
		setError,

		copied,
		setCopied,

		resetStatus,
		resetFeedback,

		handleClear,
		handleCopy,
		handleKeyDown
	};
}