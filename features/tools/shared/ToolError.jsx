"use client";

import {
	Alert,
	AlertDescription,
	AlertTitle,
} from "@/components/ui/alert";

export default function ToolError({ error, id }) {
	if (!error) return null;

	return (
		<Alert id={id} variant="destructive">
			<AlertTitle>Error</AlertTitle>
			<AlertDescription>{error}</AlertDescription>
		</Alert>
	);
}
