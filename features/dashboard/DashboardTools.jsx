"use client";

import { createContext, useContext, useState } from "react";
import { Search, X } from "lucide-react";
import { tools, getFeaturedTools } from "@/data/tools";
import ToolCard from "@/features/dashboard/ToolCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const featuredTools = getFeaturedTools();
const DashboardSearchContext = createContext(null);

export function DashboardSearchProvider({ children }) {
	const [query, setQuery] = useState("");

	return (
		<DashboardSearchContext.Provider value={{ query, setQuery }}>
			{children}
		</DashboardSearchContext.Provider>
	);
}

export function DashboardSearchInput({ className = "" }) {
	const { query, setQuery } = useContext(DashboardSearchContext);

	return (
		<div className={`relative mb-10 ${className}`}>
			<Search
				className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground"
				aria-hidden="true"
			/>
			<Input
				type="text"
				role="searchbox"
				value={query}
				onChange={(event) => setQuery(event.target.value)}
				placeholder="Search tools by name, category, or keyword..."
				aria-label="Search tools"
				className="h-12 pl-12 pr-12 text-base"
			/>
			{query && (
				<Button
					type="button"
					variant="ghost"
					size="icon"
					className="absolute right-1.5 top-1/2 -translate-y-1/2"
					onClick={() => setQuery("")}
					aria-label="Clear search"
				>
					<X aria-hidden="true" />
				</Button>
			)}
		</div>
	);
}

export default function DashboardTools() {
	const { query } = useContext(DashboardSearchContext);
	const normalizedQuery = query.trim().toLowerCase();
	const matchingTools = normalizedQuery
		? tools.filter((tool) =>
			[
				tool.title,
				tool.description,
				tool.category,
				tool.id,
				...tool.tags
			]
				.join(" ")
				.toLowerCase()
				.includes(normalizedQuery)
		)
		: tools;

	return (
		<>
			{normalizedQuery ? (
				<section aria-labelledby="dashboard-search-results">
					<h2
						id="dashboard-search-results"
						className="mb-4 text-sm uppercase tracking-widest text-muted-foreground"
					>
						Search results ({matchingTools.length})
					</h2>
					<p className="sr-only" role="status">
						{matchingTools.length > 0
							? `${matchingTools.length} tools found.`
							: `No tools found for ${query}.`}
					</p>
					{matchingTools.length > 0 ? (
						<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
							{matchingTools.map((tool) => (
								<ToolCard key={tool.id} tool={tool} />
							))}
						</div>
					) : (
						<p className="rounded-xl border border-dashed p-8 text-center text-muted-foreground">
							No tools found. Try a different name or keyword.
						</p>
					)}
				</section>
			) : (
				<>
					<section className="mb-10">
						<h2 className="mb-4 text-sm uppercase tracking-widest text-muted-foreground">
							Featured
						</h2>
						<div className="grid gap-4 sm:grid-cols-2">
							{featuredTools.map((tool) => (
								<ToolCard key={tool.id} tool={tool} />
							))}
						</div>
					</section>

					<section>
						<h2 className="mb-4 text-sm uppercase tracking-widest text-muted-foreground">
							Tools
						</h2>
						<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
							{tools.map((tool) => (
								<ToolCard key={tool.id} tool={tool} />
							))}
						</div>
					</section>
				</>
			)}
		</>
	);
}
