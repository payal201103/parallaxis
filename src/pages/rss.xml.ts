// src/pages/rss.xml.ts
import rss from "@astrojs/rss";
import { sanityFetch, getImageUrl } from "@/lib/sanity-config";

// Helper function to extract excerpt from Sanity blocks
function extractExcerpt(body: any[], maxLength: number = 160): string {
	if (!body || !Array.isArray(body)) return "";

	const textBlock = body.find((block: any) => block._type === "block" && block.children);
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

// Convert Sanity blocks to HTML for RSS content
function convertBlocksToHTML(body: any[]): string {
	if (!body || !Array.isArray(body)) return "";

	return body
		.map((block: any) => {
			if (!block._type) return "";

			switch (block._type) {
				case "block":
					if (!block.children) return "";

					const text = block.children
						.map((child: any) => {
							if (child._type !== "span") return "";
							let content = child.text || "";

							// Apply marks (bold, italic, etc.)
							if (child.marks && child.marks.length > 0) {
								child.marks.forEach((mark: string) => {
									switch (mark) {
										case "strong":
											content = `<strong>${content}</strong>`;
											break;
										case "em":
											content = `<em>${content}</em>`;
											break;
										case "code":
											content = `<code>${content}</code>`;
											break;
									}
								});
							}

							return content;
						})
						.join("");

					// Apply block styles
					switch (block.style) {
						case "h1":
							return `<h1>${text}</h1>`;
						case "h2":
							return `<h2>${text}</h2>`;
						case "h3":
							return `<h3>${text}</h3>`;
						case "h4":
							return `<h4>${text}</h4>`;
						case "blockquote":
							return `<blockquote>${text}</blockquote>`;
						default:
							return `<p>${text}</p>`;
					}

				case "image":
					const imageUrl = getImageUrl(block);
					if (!imageUrl) return "";
					return `<img src="${imageUrl}" alt="${block.alt || ""}" />`;

				default:
					return "";
			}
		})
		.join("\n");
}

export async function GET(context: any) {
	try {
		// Query to get all published posts from Sanity
		const query = `*[_type == "post" && defined(publishedAt)] | order(publishedAt desc) {
			title,
			slug,
			publishedAt,
			excerpt,
			body,
			mainImage {
				asset->{
					_id,
					url
				},
				alt
			},
			"authorName": author->name,
			"authorSlug": author->slug.current
		}`;

		const posts = await sanityFetch(query);

		return rss({
			// Site metadata
			title: "Parallaxis Innovations Blog",
			description:
				"Latest insights and updates in tech industry from Parallaxis Innovations - Expert web development, mobile apps, and digital solutions.",
			site: context.site || "https://parallaxis.in",

			// Optional: Add custom XML namespaces
			xmlns: {
				media: "http://search.yahoo.com/mrss/",
				atom: "http://www.w3.org/2005/Atom",
			},

			// Convert posts to RSS items
			items: posts.map((post: any) => {
				const description = post.excerpt || extractExcerpt(post.body);
				const content = convertBlocksToHTML(post.body);
				const imageUrl = getImageUrl(post.mainImage);

				return {
					title: post.title,
					pubDate: new Date(post.publishedAt),
					description: description,
					content: content, // Full HTML content for RSS readers that support it
					link: `/blog/${post.slug.current}/`,

					// Optional: Add author information
					author: post.authorName || "Parallaxis Innovations",

					// Optional: Add categories/tags if you have them
					// categories: post.categories?.map((cat: any) => cat.title) || [],

					// Optional: Add featured image for rich RSS readers
					...(imageUrl && {
						customData: `<media:content url="${imageUrl}" type="image/jpeg" />`,
					}),
				};
			}),

			// Optional: Add custom XML elements
			customData: `
				<language>en-us</language>
				<managingEditor>contact@parallaxis.in (Parallaxis Innovations)</managingEditor>
				<webMaster>contact@parallaxis.in (Parallaxis Innovations)</webMaster>
				<lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
				<atom:link href="${context.site || "https://parallaxis.in"}/rss.xml" rel="self" type="application/rss+xml" />
			`,

			// Styling for browsers
			stylesheet: "/rss-styles.xsl", // Optional: Create this file for better browser display
		});
	} catch (error) {
		console.error("Error generating RSS feed:", error);

		// Return minimal RSS feed on error
		return rss({
			title: "Parallaxis Innovations Blog",
			description: "Latest insights and updates in tech industry",
			site: context.site || "https://parallaxis.in",
			items: [],
		});
	}
}
