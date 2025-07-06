// lib/sanity.ts
// Utility functions for Sanity CMS integration

const SANITY_PROJECT_ID = import.meta.env.SANITY_PROJECT_ID;
const SANITY_DATASET = import.meta.env.SANITY_DATASET || "production";
const SANITY_API_VERSION = "2023-05-03";

// Type definitions based on your actual Sanity schema
export interface SanityImage {
	asset: {
		_id: string;
		url: string;
	};
	alt?: string;
}

export interface SanityAuthor {
	_id: string;
	name: string;
	slug: {
		current: string;
	};
	image?: SanityImage;
}

export interface SanityCategory {
	_id: string;
	title: string;
	slug?: {
		current: string;
	};
}

export interface SanityPost {
	_id?: string;
	title: string;
	slug: {
		current: string;
	};
	publishedAt: string;
	mainImage?: SanityImage;
	body?: any[];
	categories?: SanityCategory[];
	authorName?: string;
	authorImage?: string;
}

// Generate Sanity image URL from asset reference
export function urlFor(source: SanityImage | undefined): string {
	if (!source?.asset) return "";

	// If URL is already provided, use it
	if (source.asset.url) {
		return source.asset.url;
	}

	// Otherwise construct from _ref if available
	const ref = (source.asset as any)._ref;
	if (ref) {
		const [_file, id, extension] = ref.split("-");
		return `https://cdn.sanity.io/images/${SANITY_PROJECT_ID}/${SANITY_DATASET}/${id}.${extension}`;
	}

	return "";
}

// Generate Sanity image URL with transformations
export function urlForWithTransforms(source: SanityImage | undefined, width?: number, height?: number, quality: number = 80): string {
	const baseUrl = urlFor(source);
	if (!baseUrl) return "";

	const params = new URLSearchParams();
	if (width) params.append("w", width.toString());
	if (height) params.append("h", height.toString());
	params.append("q", quality.toString());
	params.append("auto", "format");

	if (params.toString()) {
		return `${baseUrl}?${params.toString()}`;
	}

	return baseUrl;
}

// Generic Sanity fetch function
export async function sanityFetch<T = any>(query: string): Promise<T> {
	try {
		const url = `https://${SANITY_PROJECT_ID}.api.sanity.io/v${SANITY_API_VERSION}/data/query/${SANITY_DATASET}?query=${encodeURIComponent(query)}`;

		const response = await fetch(url, {
			headers: {
				"Cache-Control": "max-age=300", // Cache for 5 minutes
			},
		});

		if (!response.ok) {
			throw new Error(`Sanity fetch error: ${response.status} ${response.statusText}`);
		}

		const data = await response.json();
		return data.result;
	} catch (error) {
		console.error("Error fetching from Sanity:", error);
		throw error;
	}
}

// Predefined queries matching your existing structure
export const queries = {
	// Get all published posts (matching your old API structure)
	allPosts: `*[_type == "post"] | order(publishedAt desc) {
    title, 
    slug, 
    categories[]->{ title, _id },
    mainImage{ asset->{ _id, url }, alt },
    body, 
    publishedAt,
    "authorName": author->name,
    "authorImage": author->image.asset->url
  }`,

	// Get posts with pagination
	postsPaginated: (start: number, end: number) => `*[_type == "post"] | order(publishedAt desc) [${start}...${end}] {
    title, 
    slug, 
    categories[]->{ title, _id },
    mainImage{ asset->{ _id, url }, alt },
    body, 
    publishedAt,
    "authorName": author->name,
    "authorImage": author->image.asset->url
  }`,

	// Get posts by category
	postsByCategory: (
		categoryId: string,
		start: number = 0,
		end: number = 100,
	) => `*[_type == "post" && references("${categoryId}")] | order(publishedAt desc) [${start}...${end}] {
    title, 
    slug, 
    categories[]->{ title, _id },
    mainImage{ asset->{ _id, url }, alt },
    body, 
    publishedAt,
    "authorName": author->name,
    "authorImage": author->image.asset->url
  }`,

	// Get single post by slug
	postBySlug: (slug: string) => `*[_type == "post" && slug.current == "${slug}"][0] {
    title, 
    slug, 
    categories[]->{ title, _id, slug },
    mainImage{ asset->{ _id, url }, alt },
    body, 
    publishedAt,
    "authorName": author->name,
    "authorImage": author->image.asset->url,
    author->{ name, slug, image, bio }
  }`,

	// Count total posts
	totalPostsCount: `count(*[_type == "post"])`,

	// Count posts by category
	postCountByCategory: (categoryId: string) => `count(*[_type == "post" && references("${categoryId}")])`,

	// Get all categories
	allCategories: `*[_type == "category"] | order(title asc) {
    _id,
    title,
    slug,
    description
  }`,
};

// Helper function for transforming post data to match your Entry component expectations
export function transformPost(post: SanityPost) {
	return {
		id: post._id || "",
		slug: post.slug?.current || "",
		title: post.title || "",
		description: extractExcerpt(post.body as any[]) || "", // Extract from body since posts don't have excerpt
		pubDate: post.publishedAt,
		author: post.authorName || "Unknown",
		image: urlFor(post.mainImage),
		alt: post.mainImage?.alt || post.title || "",
		categories: post.categories || [],
	};
}

// Extract excerpt from Sanity's block content
export function extractExcerpt(body: any[], maxLength: number = 150): string {
	if (!body || !Array.isArray(body)) return "";

	// Find the first text block
	const textBlock = body.find((block) => block._type === "block" && block.children);

	if (!textBlock || !textBlock.children) return "";

	// Extract plain text from all children
	const text = textBlock.children
		.filter((child: any) => child._type === "span" && child.text)
		.map((child: any) => child.text)
		.join(" ");

	// Truncate to maxLength
	if (text.length <= maxLength) return text;

	const truncated = text.substring(0, maxLength);
	const lastSpace = truncated.lastIndexOf(" ");

	return lastSpace > 0 ? truncated.substring(0, lastSpace) + "..." : truncated + "...";
}

// Date formatting helper
export function formatDate(dateString: string, locale: string = "en-US"): string {
	const date = new Date(dateString);
	return date.toLocaleDateString(locale, {
		year: "numeric",
		month: "long",
		day: "numeric",
	});
}

// Pagination helper
export interface PaginationOptions {
	page?: number;
	limit?: number;
	category?: string;
}

export async function fetchPostsWithPagination(options: PaginationOptions = {}) {
	const { page = 1, limit = 9, category } = options;
	const start = (page - 1) * limit;
	const end = start + limit;

	try {
		let postsQuery: string;
		let countQuery: string;

		if (category && category !== "all") {
			postsQuery = queries.postsByCategory(category, start, end);
			countQuery = queries.postCountByCategory(category);
		} else {
			postsQuery = queries.postsPaginated(start, end);
			countQuery = queries.totalPostsCount;
		}

		const [posts, totalCount] = await Promise.all([sanityFetch<SanityPost[]>(postsQuery), sanityFetch<number>(countQuery)]);

		const totalPages = Math.ceil(totalCount / limit);
		const hasMore = page < totalPages;

		return {
			posts: posts.map(transformPost),
			totalPages,
			currentPage: page,
			totalCount,
			hasMore,
			category: category || "all",
		};
	} catch (error) {
		console.error("Error fetching posts with pagination:", error);
		throw error;
	}
}
