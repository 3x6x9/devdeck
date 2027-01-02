"use client";

import { useConsent } from "@/hooks/useConsent";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ShieldCheck } from "lucide-react";

export default function ConsentBanner() {
	const {
		loaded,
		consent,
		error,
		accept,
		reject,
	} = useConsent();

	if (!loaded) {
		return null;
	}

	if (consent) {
		return null;
	}

	return (
		<div className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-4">
			<Card className="max-w-xl shadow-lg">
				<CardContent className="space-y-4 p-6">
					<div className="space-y-2">
						<h2 className="font-semibold">
							Help improve DevDeck
						</h2>

						<div className="flex items-start gap-3 rounded-lg border border-primary/20 bg-primary/5 p-4">
							<ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
							<div className="space-y-1">
								<p className="font-semibold text-foreground">
									Privacy-friendly and anonymized analytics.
								</p>
								<p className="text-sm font-medium text-foreground">
									No advertising cookies or personal profiles are created.
								</p>
							</div>
						</div>

						<p className="text-sm text-muted-foreground">
							DevDeck uses analytics to understand which tools are used most often.
						</p>
						<p className="text-sm text-muted-foreground">
							Accept to enable Vercel Web Analytics and Speed Insights
							for usage and performance measurement. Your choice is
							saved for this tab session. Learn more about{" "}
							<a
								href="https://vercel.com/docs/analytics"
								target="_blank"
								rel="noopener noreferrer"
								className="font-medium text-primary underline underline-offset-4"
							>
								Vercel Analytics
							</a>
							{" or "}
							<a
								href="https://vercel.com/docs/speed-insights"
								target="_blank"
								rel="noopener noreferrer"
								className="font-medium text-primary underline underline-offset-4"
							>
								Speed Insights
							</a>
							{"."}
						</p>
					</div>

					{error && (
						<p role="alert" className="text-sm text-destructive">
							{error}
						</p>
					)}

					<div className="flex justify-end gap-2">
						<Button
							variant="outline"
							onClick={reject}
						>
							Decline
						</Button>

						<Button onClick={accept}>
							Accept
						</Button>
					</div>
				</CardContent>
			</Card>
		</div>
	);
}