import { sitemapPages } from "@/lib/sitemap-pages";
import { getCategorySlug, getToolCategories } from "@/data/tools";

const BASE_URL = process.env.SITE_URL.replace(/\/+$/, "");

export default function sitemap() {
	const categoryPages = getToolCategories().map((category) => ({
		route: `/${getCategorySlug(category)}`,
		lastModified: new Date(),
		changeFrequency: "weekly"
	}));

	return [...sitemapPages, ...categoryPages].map((page) => ({
		url: `${BASE_URL}${page.route}`,
		lastModified: page.lastModified,
		changeFrequency: page.changeFrequency,
		priority: page.route === "/" ? 1 : 0.8
	}));
}
