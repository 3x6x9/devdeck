"use client";

import { createContext, useContext, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import {
	tools,
	getFeaturedTools,
	getToolCategories,
	getCategorySlug
} from "@/data/tools";
import ToolCard from "@/features/dashboard/ToolCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const featuredTools = getFeaturedTools();
const categories = ["All", ...getToolCategories()];
const DashboardSearchContext = createContext(null);

export function DashboardSearchProvider({ children, initialCategory = "All" }) {
	const [query, setQuery] = useState("");
	const [category, setCategory] = useState(initialCategory);
	const router = useRouter();

	function navigateCategory(nextCategory) {
		setQuery("");
		setCategory(nextCategory);
		router.push(nextCategory === "All" ? "/" : `/${getCategorySlug(nextCategory)}`, {
			scroll: false
		});
	}

	return (
		<DashboardSearchContext.Provider
			value={{ query, setQuery, category, navigateCategory }}
		>
			{children}
		</DashboardSearchContext.Provider>
	);
}

export function DashboardSearchInput({ className = "" }) {
	const { query, setQuery, category } =
		useContext(DashboardSearchContext);

	if (category !== "All") {
		return null;
	}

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
				onChange={(event) => {
					setQuery(event.target.value);
				}}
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
	const { query, setQuery, category, navigateCategory } =
		useContext(DashboardSearchContext);
	const normalizedQuery = query.trim().toLowerCase();
	const matchingTools = tools.filter((tool) => {
		const matchesCategory = category === "All" || tool.category === category;
		const matchesQuery =
			!normalizedQuery ||
			[
				tool.title,
				tool.description,
				tool.category,
				tool.id,
				...tool.tags
			]
				.join(" ")
				.toLowerCase()
				.includes(normalizedQuery);

		return matchesCategory && matchesQuery;
	});

	return (
		<>
			{normalizedQuery || category !== "All" ? (
				<section aria-labelledby="dashboard-search-results">
					<div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
						<div>
							<p className="mb-1 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
								{normalizedQuery ? "Search" : "Browse"}
							</p>
							<h2 id="dashboard-search-results" className="text-2xl font-semibold tracking-tight">
								{normalizedQuery ? `Results (${matchingTools.length})` : `${category} tools`}
							</h2>
						</div>
						<CategoryFilters category={category} navigateCategory={navigateCategory} />
					</div>
					<p className="sr-only" role="status">
						{matchingTools.length > 0
							? `${matchingTools.length} tools found.`
							: normalizedQuery
								? `No tools found for ${query}.`
								: `No tools found in ${category}.`}
					</p>
					{matchingTools.length > 0 ? (
						<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
							{matchingTools.map((tool) => (
								<ToolCard key={tool.id} tool={tool} />
							))}
						</div>
					) : (
						<div className="rounded-2xl border border-dashed bg-card/40 px-6 py-14 text-center">
							<p className="font-medium">No matching tools</p>
							<p className="mt-1 text-sm text-muted-foreground">
								Try another keyword or clear your filters.
							</p>
							<Button
								type="button"
								variant="outline"
								className="mt-5"
								onClick={() => {
									setQuery("");
									navigateCategory("All");
								}}
							>
								Show all tools
							</Button>
						</div>
					)}
				</section>
			) : (
				<>
					<section className="mb-12">
						<div className="mb-5">
							<p className="mb-1 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
								Quick start
							</p>
							<h2 className="text-2xl font-semibold tracking-tight">Featured</h2>
						</div>
						<div className="grid gap-4 sm:grid-cols-2">
							{featuredTools.map((tool) => (
								<ToolCard key={tool.id} tool={tool} />
							))}
						</div>
					</section>

					<section>
						<div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
							<div>
								<p className="mb-1 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
									Library
								</p>
								<h2 className="text-2xl font-semibold tracking-tight">All tools</h2>
							</div>
							<CategoryFilters category={category} navigateCategory={navigateCategory} />
						</div>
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

function CategoryFilters({ category, navigateCategory }) {
	return (
		<div className="no-scrollbar flex max-w-full gap-2 overflow-x-auto pb-1" aria-label="Tool categories">
			{categories.map((item) => (
				<Button
					key={item}
					type="button"
					variant={category === item ? "default" : "outline"}
					size="sm"
					onClick={() => navigateCategory(item)}
					aria-pressed={category === item}
					className="shrink-0 rounded-full"
				>
					{item}
				</Button>
			))}
		</div>
	);
}
