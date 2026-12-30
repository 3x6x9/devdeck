import Link from "next/link";
import { cn } from "@/lib/utils";

const ACCENT_GLOW_CLASSES = {
	emerald: "bg-emerald-400/30 dark:bg-emerald-500",
	cyan: "bg-cyan-400/30 dark:bg-cyan-500",
	violet: "bg-violet-400/30 dark:bg-violet-500",
	orange: "bg-orange-400/30 dark:bg-orange-500",
	red: "bg-red-400/30 dark:bg-red-500",
	purple: "bg-purple-400/30 dark:bg-purple-500",
	yellow: "bg-yellow-400/30 dark:bg-yellow-500",
	pink: "bg-pink-400/30 dark:bg-pink-500",
	rose: "bg-rose-400/30 dark:bg-rose-500",
	lime: "bg-lime-400/30 dark:bg-lime-500",
	blue: "bg-blue-400/30 dark:bg-blue-500",
	sky: "bg-sky-400/30 dark:bg-sky-500",
	fuchsia: "bg-fuchsia-400/30 dark:bg-fuchsia-500",
	stone: "bg-stone-400/30 dark:bg-stone-500",
	indigo: "bg-indigo-400/30 dark:bg-indigo-500",
};

export default function ToolCard({ tool }) {
	const isAvailable = tool.status === "available";
	const Wrapper = isAvailable ? Link : "div";
	const wrapperProps = isAvailable
		? { href: tool.href }
		: {};

	return (
		<Wrapper
			{...wrapperProps}
			className={cn(
				"group relative isolate overflow-hidden rounded-2xl border p-5 transition-all duration-200",
				// LIGHT MODE (default)
				"bg-white border-zinc-200 hover:-translate-y-1 hover:border-zinc-300 hover:shadow-xl hover:shadow-black/5",
				// DARK MODE
				"dark:bg-zinc-900/50 dark:border-zinc-800 dark:hover:-translate-y-1 dark:hover:border-zinc-700 dark:hover:bg-zinc-900/80 dark:hover:shadow-xl dark:hover:shadow-black/30",
				!isAvailable && "pointer-events-none opacity-60"
			)}
		>
			{/* Accent glow */}
			<div
				className={cn("absolute -right-10 -top-10 h-28 w-28 rounded-full blur-2xl transition-all duration-300",
					"opacity-20 group-hover:scale-125 group-hover:opacity-60 dark:opacity-10 dark:group-hover:opacity-30",
					ACCENT_GLOW_CLASSES[tool.accent] ?? "bg-zinc-300/40 dark:bg-zinc-500")}
			/>

			<div className="relative">
				<div className="flex items-center gap-2">
					{tool.icon && (
						<div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-border bg-background/80">
							<tool.icon className="h-4 w-4 text-foreground" />
						</div>
					)}
					<div className="min-w-0">
						<h3 className="truncate font-semibold">{tool.title}</h3>
						<p className="mt-0.5 text-xs text-muted-foreground">{tool.category}</p>
					</div>
				</div>

				<p className="mt-4 min-h-10 text-sm leading-5 text-muted-foreground">
					{tool.description}
				</p>

				<div className="mt-4 text-sm text-foreground transition-all group-hover:text-foreground">
					{isAvailable ? "Open tool →" : "Coming soon"}
				</div>
			</div>
		</Wrapper>
	);
}