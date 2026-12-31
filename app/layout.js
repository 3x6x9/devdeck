import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";
import { Inter, JetBrains_Mono } from "next/font/google";
import ConsentBanner from "@/components/analytics/ConsentBanner";
import ConsentProvider from "@/components/analytics/ConsentProvider";
import AnalyticsProvider from "@/components/analytics/AnalyticsProvider";

export const metadata = {
	metadataBase: new URL(process.env.SITE_URL),
	title: {
		template: "DevDeck | %s",
		default: "DevDeck"
	},
	description: "Modern developer utilities. Fast, private, and free.",
	openGraph: {
		type: "website",
		siteName: "DevDeck",
		title: "DevDeck",
		description: "Modern developer utilities. Fast, private, and free."
	},
	twitter: {
		card: "summary_large_image",
		title: "DevDeck",
		description: "Modern developer utilities. Fast, private, and free."
	}
};

const inter = Inter({
	variable: "--font-inter",
	subsets: ["latin"]
});

const jetBrainsMono = JetBrains_Mono({
	subsets: ["latin"],
	variable: "--font-jetbrains-mono",
	display: "swap"
});

export default function RootLayout({ children }) {
	return (
		<html lang="en"
		      className={`${inter.variable} ${jetBrainsMono.variable} h-full antialiased`}
		      suppressHydrationWarning
		>
			<body className="min-h-full flex flex-col">
				<ThemeProvider>
					<ConsentProvider>
						{children}
						<AnalyticsProvider />
						<ConsentBanner />
					</ConsentProvider>
				</ThemeProvider>
			</body>
		</html>
	);
}