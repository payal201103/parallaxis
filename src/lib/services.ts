// src/lib/services.ts
// Service-related utility functions

import { sanityFetch } from "./sanity-config";

export interface Service {
	_id: string;
	title: string;
	slug: {
		current: string;
	};
	description: string;
	iconKey: string;
	features: string[];
	order: number;
}

export interface TransformedService {
	id: string;
	title: string;
	slug: string;
	description: string;
	iconKey: string;
	features: string[];
	order: number;
}

// Queries for services
export const serviceQueries = {
	// Get all services ordered by order field
	allServices: `*[_type == "service"] | order(order asc) {
		_id,
		title,
		slug,
		description,
		iconKey,
		features,
		order
	}`,

	// Get single service by slug
	serviceBySlug: (slug: string) => `*[_type == "service" && slug.current == "${slug}"][0] {
		_id,
		title,
		slug,
		description,
		iconKey,
		features,
		order
	}`,

	// Get featured services (you can modify this based on your needs)
	featuredServices: `*[_type == "service"] | order(order asc) [0...6] {
		_id,
		title,
		slug,
		description,
		iconKey,
		features,
		order
	}`,
};

// Transform service data
export function transformService(service: Service): TransformedService {
	return {
		id: service._id,
		title: service.title,
		slug: service.slug?.current || "",
		description: service.description || "",
		iconKey: service.iconKey || "code",
		features: service.features || [],
		order: service.order || 0,
	};
}

// Fetch all services
export async function fetchAllServices(): Promise<TransformedService[]> {
	try {
		const services = await sanityFetch<Service[]>(serviceQueries.allServices);
		return services.map(transformService);
	} catch (error) {
		console.error("Error fetching services:", error);
		throw error;
	}
}

// Fetch single service by slug
export async function fetchServiceBySlug(slug: string): Promise<TransformedService | null> {
	try {
		const service = await sanityFetch<Service>(serviceQueries.serviceBySlug(slug));
		return service ? transformService(service) : null;
	} catch (error) {
		console.error("Error fetching service:", error);
		throw error;
	}
}

// Fetch featured services
export async function fetchFeaturedServices(): Promise<TransformedService[]> {
	try {
		const services = await sanityFetch<Service[]>(serviceQueries.featuredServices);
		return services.map(transformService);
	} catch (error) {
		console.error("Error fetching featured services:", error);
		throw error;
	}
}

// Icon mapping for service cards
export const serviceIconMap: { [key: string]: string } = {
	code: "ph:code",
	mobile: "ph:device-mobile",
	cloud: "ph:cloud",
	design: "ph:palette",
	ecommerce: "ph:shopping-cart",
	api: "ph:plug",
	database: "ph:database",
	security: "ph:shield-check",
	analytics: "ph:chart-line",
	waypoints: "ph:map-pin",
	grid2plus: "ph:grid-four",
	website: "ph:globe",
	saas: "ph:rocket",
	cms: "ph:article",
	uiux: "ph:figma-logo",
	default: "ph:gear",
};
