// src/actions/index.ts
import { defineAction } from "astro:actions";
import { z } from "astro:schema";

// Sanity configuration
const SANITY_PROJECT_ID = import.meta.env.SANITY_PROJECT_ID;
const SANITY_DATASET = import.meta.env.SANITY_DATASET || "production";
const SANITY_API_VERSION = "2023-05-03";

// Helper functions
function getImageUrl(image: any): string {
	if (!image?.asset) return "";

	if (image.asset.url) {
		return image.asset.url;
	}

	if (image.asset._ref) {
		const ref = image.asset._ref;
		const [_file, id, extension] = ref.split("-");
		return `https://cdn.sanity.io/images/${SANITY_PROJECT_ID}/${SANITY_DATASET}/${id}.${extension}`;
	}

	return "";
}

function extractExcerpt(body: any[], maxLength: number = 150): string {
	if (!body || !Array.isArray(body)) return "";

	const textBlock = body.find((block) => block._type === "block" && block.children);
	if (!textBlock?.children) return "";

	const text = textBlock.children
		.filter((child: any) => child._type === "span" && child.text)
		.map((child: any) => child.text)
		.join(" ");

	if (text.length <= maxLength) return text;

	const truncated = text.substring(0, maxLength);
	const lastSpace = truncated.lastIndexOf(" ");
	return lastSpace > 0 ? truncated.substring(0, lastSpace) + "..." : truncated + "...";
}

export const server = {
	loadMorePosts: defineAction({
		accept: "form",
		input: z.object({
			page: z.number().min(1),
			limit: z.number().min(1).max(50).default(9),
		}),
		handler: async ({ page, limit }) => {
			try {
				const start = (page - 1) * limit;
				const end = start + limit;

				// Query for posts
				const postsQuery = `*[_type == "post"] | order(publishedAt desc) [${start}...${end}] {
          title, 
          slug, 
          categories[]->{ title, _id },
          mainImage{ asset->{ _id, url }, alt },
          body, 
          publishedAt,
          "authorName": author->name,
          "authorImage": author->image.asset->url
        }`;

				const totalCountQuery = `count(*[_type == "post"])`;

				const baseUrl = `https://${SANITY_PROJECT_ID}.api.sanity.io/v${SANITY_API_VERSION}/data/query/${SANITY_DATASET}`;

				const [postsResponse, countResponse] = await Promise.all([
					fetch(`${baseUrl}?query=${encodeURIComponent(postsQuery)}`),
					fetch(`${baseUrl}?query=${encodeURIComponent(totalCountQuery)}`),
				]);

				if (!postsResponse.ok || !countResponse.ok) {
					throw new Error(`HTTP error! Posts: ${postsResponse.status}, Count: ${countResponse.status}`);
				}

				const [postsData, countData] = await Promise.all([postsResponse.json(), countResponse.json()]);

				const posts = postsData.result || [];
				const totalCount = countData.result || 0;
				const hasMore = end < totalCount;

				// Transform posts
				const transformedPosts = posts.map((post: any) => ({
					slug: post.slug?.current || "",
					title: post.title || "",
					description: extractExcerpt(post.body) || "",
					pubDate: post.publishedAt,
					authorName: post.authorName || "Unknown",
					image: getImageUrl(post.mainImage),
					alt: post.mainImage?.alt || post.title || "",
					categories: post.categories || [],
				}));

				return {
					posts: transformedPosts,
					hasMore,
					totalCount,
					currentPage: page,
				};
			} catch (error) {
				console.error("Failed to load more posts:", error);
				throw new Error("Failed to load posts");
			}
		},
	}),
};
