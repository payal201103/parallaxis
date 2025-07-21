// src/lib/services.ts
// Service-related utility functions

import { sanityFetch } from "./sanity-config";

export interface Technology {
	_id: string;
	name: string;
	slug: string;
	iconName: string;
	description: string;
	features: {
		title: string;
		description: string;
	}[];
	categories: {
		_id: string;
		title: string;
	}[];
}

export interface Service {
	_id: string;
	title: string;
	tagline: string;
	iconName: string;
	slug?: {
		current: string;
	};
	description: string;
	order: number;
	technologies: Technology[];
}

export interface TransformedService {
	id: string;
	title: string;
	tagline: string;
	iconName: string;
	slug: string;
	description: string;
	order: number;
	technologies: {
		id: string;
		name: string;
		slug: string;
		iconName: string;
		description: string;
		features: {
			title: string;
			description: string;
		}[];
		categories: string[];
	}[];
}

// Queries for services
export const serviceQueries = {
	// Get all services with technologies
	allServices: `*[_type == "service"] | order(order asc) {
		_id,
		title,
		tagline,
		iconName,
		slug,
		description,
		order,
		technologies[]-> {
			_id,
			name,
			slug,
			iconName,
			description,
			features,
			categories[]-> {
				_id,
				title
			}
		}
	}`,

	// Get single service by slug with technologies
	serviceBySlug: (slug: string) => `*[_type == "service" && slug.current == "${slug}"][0] {
		_id,
		title,
		tagline,
		slug,
		description,
		order,
		technologies[]-> {
			_id,
			name,
			slug,
			iconName,
			description,
			features,
			categories[]-> {
				_id,
				title
			}
		}
	}`,

	// Get featured services
	featuredServices: `*[_type == "service"] | order(order asc) [0...6] {
		_id,
		title,
		tagline,
		slug,
		description,
		order,
		technologies[]-> {
			_id,
			name,
			slug,
			iconName,
			description,
			features,
			categories[]-> {
				_id,
				title
			}
		}
	}`,
};

// Transform service data
export function transformService(service: Service): TransformedService {
	return {
		id: service._id,
		title: service.title,
		tagline: service.tagline || "",
		iconName: service.iconName || "ph:gears",
		slug: service.slug?.current || "",
		description: service.description || "",
		order: service.order || 0,
		technologies: (service.technologies || []).map((tech) => ({
			id: tech._id,
			name: tech.name,
			slug: tech.slug,
			iconName: tech.iconName,
			description: tech.description,
			features: tech.features || [],
			categories: (tech.categories || []).map((cat) => cat.title),
		})),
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
