import { notFound } from "next/navigation";
import HomePage from "@/app/page";
import {
	getCategoryFromSlug,
	getCategorySlug,
	getToolCategories
} from "@/data/tools";

export function generateStaticParams() {
	return getToolCategories().map((category) => ({
		category: getCategorySlug(category)
	}));
}

export default async function CategoryPage({ params }) {
	const { category } = await params;
	const initialCategory = getCategoryFromSlug(category);

	if (!initialCategory) {
		notFound();
	}

	return <HomePage initialCategory={initialCategory} />;
}
