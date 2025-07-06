// src/lib/sanity-config.ts
// Centralized Sanity configuration

export const sanityConfig = {
	projectId: process.env.SANITY_PROJECT_ID || import.meta.env.SANITY_PROJECT_ID || import.meta.env.PUBLIC_SANITY_PROJECT_ID,
	dataset: process.env.SANITY_DATASET || import.meta.env.SANITY_DATASET || import.meta.env.PUBLIC_SANITY_DATASET || "production",
	apiVersion: "2023-05-03",
};

// Validation function
export function validateSanityConfig(): boolean {
	if (!sanityConfig.projectId) {
		console.error("❌ SANITY_PROJECT_ID is not defined. Please check your .env file.");
		return false;
	}

	if (!sanityConfig.dataset) {
		console.error("❌ SANITY_DATASET is not defined. Please check your .env file.");
		return false;
	}

	return true;
}

// Helper function to get image URL
export function getImageUrl(image: any): string {
	if (!image?.asset) {
		console.log("🚫 No image asset found:", image);
		return "";
	}

	// If URL is already provided, use it
	if (image.asset.url) {
		console.log("✅ Using provided URL:", image.asset.url);
		return image.asset.url;
	}

	// Handle asset reference format
	if (image.asset._ref) {
		const ref = image.asset._ref;
		console.log("🔗 Processing image reference:", ref);

		// Parse the reference format: image-{id}-{dimensions}-{format}
		// Example: image-793def2b62667e40ce7b1353ab56fec22031f868-512x298-png
		const parts = ref.split("-");

		if (parts.length >= 3) {
			const assetId = parts.slice(1, -2).join("-"); // Get everything between 'image-' and dimensions
			const dimensions = parts[parts.length - 2]; // e.g., "512x298"
			const format = parts[parts.length - 1]; // e.g., "png"

			const generatedUrl = `https://cdn.sanity.io/images/${sanityConfig.projectId}/${sanityConfig.dataset}/${assetId}-${dimensions}.${format}`;
			console.log("🖼️ Generated URL:", generatedUrl);
			return generatedUrl;
		} else {
			console.error("❌ Invalid reference format:", ref);
		}
	}

	console.log("❌ Could not generate image URL for:", image);
	return "";
}

// Sanity fetch helper
export async function sanityFetch<T = any>(query: string): Promise<T> {
	if (!validateSanityConfig()) {
		throw new Error("Sanity configuration is invalid");
	}

	const url = `https://${sanityConfig.projectId}.api.sanity.io/v${sanityConfig.apiVersion}/data/query/${sanityConfig.dataset}?query=${encodeURIComponent(query)}`;

	const response = await fetch(url);

	if (!response.ok) {
		throw new Error(`Sanity fetch error: ${response.status} ${response.statusText}`);
	}

	const data = await response.json();
	return data.result;
}
