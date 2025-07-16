// src/lib/technologies.ts
// Technology-related utility functions

import { sanityFetch } from "./sanity-config";

export interface Technology {
	_id: string;
	name: string;
	iconName: string;
	description: string;
	features?: {
		title: string;
		description: string;
	}[];
	categories?: {
		_id: string;
		title: string;
	}[];
}

export interface TechnologyCategory {
	_id: string;
	title: string;
	technologies: Technology[];
}

export interface TransformedTechnology {
	id: string;
	name: string;
	iconName: string;
	description: string;
	features: {
		title: string;
		description: string;
	}[];
	categories: {
		id: string;
		title: string;
	}[];
}

export interface TransformedTechnologyCategory {
	id: string;
	title: string;
	technologies: TransformedTechnology[];
}

// Queries for technologies
export const technologyQueries = {
	// Get all technologies
	allTechnologies: `*[_type == "technology"] | order(name asc) {
		_id,
		name,
		iconName,
		description,
		features,
		categories[]-> {
			_id,
			title
		}
	}`,

	// Get all technology categories with their technologies
	allCategoriesWithTechnologies: `*[_type == "technologyCategory"] | order(title asc) {
		_id,
		title,
		technologies[]-> {
			_id,
			name,
			iconName,
			description,
			features
		}
	}`,

	// Get single technology by ID
	technologyById: (id: string) => `*[_type == "technology" && _id == "${id}"][0] {
		_id,
		name,
		iconName,
		description,
		features,
		categories[]-> {
			_id,
			title
		}
	}`,

	// Get technologies by category
	technologiesByCategory: (categoryId: string) => `*[_type == "technology" && references("${categoryId}")] | order(name asc) {
		_id,
		name,
		iconName,
		description,
		features
	}`,

	// Get single category by ID
	categoryById: (id: string) => `*[_type == "technologyCategory" && _id == "${id}"][0] {
		_id,
		title,
		technologies[]-> {
			_id,
			name,
			iconName,
			description,
			features
		}
	}`,

	// Get featured technologies (you can modify this based on your needs)
	featuredTechnologies: `*[_type == "technology"] | order(name asc) [0...12] {
		_id,
		name,
		iconName,
		description,
		features
	}`,
};

// Transform technology data
export function transformTechnology(technology: Technology): TransformedTechnology {
	return {
		id: technology._id,
		name: technology.name || "Unknown Technology",
		iconName: technology.iconName || "ph:gear",
		description: technology.description || "",
		features: technology.features || [],
		categories:
			technology.categories?.map((cat) => ({
				id: cat._id,
				title: cat.title,
			})) || [],
	};
}

// Transform technology category data
export function transformTechnologyCategory(category: TechnologyCategory): TransformedTechnologyCategory {
	return {
		id: category._id,
		title: category.title || "Unknown Category",
		technologies: category.technologies?.map(transformTechnology) || [],
	};
}

// Fetch all technologies
export async function fetchAllTechnologies(): Promise<TransformedTechnology[]> {
	try {
		const technologies = await sanityFetch<Technology[]>(technologyQueries.allTechnologies);
		return technologies.map(transformTechnology);
	} catch (error) {
		console.error("Error fetching technologies:", error);
		throw error;
	}
}

// Fetch all technology categories with their technologies
export async function fetchAllCategoriesWithTechnologies(): Promise<TransformedTechnologyCategory[]> {
	try {
		const categories = await sanityFetch<TechnologyCategory[]>(technologyQueries.allCategoriesWithTechnologies);
		return categories.map(transformTechnologyCategory);
	} catch (error) {
		console.error("Error fetching technology categories:", error);
		throw error;
	}
}

// Fetch single technology by ID
export async function fetchTechnologyById(id: string): Promise<TransformedTechnology | null> {
	try {
		const technology = await sanityFetch<Technology>(technologyQueries.technologyById(id));
		return technology ? transformTechnology(technology) : null;
	} catch (error) {
		console.error("Error fetching technology:", error);
		throw error;
	}
}

// Fetch technologies by category
export async function fetchTechnologiesByCategory(categoryId: string): Promise<TransformedTechnology[]> {
	try {
		const technologies = await sanityFetch<Technology[]>(technologyQueries.technologiesByCategory(categoryId));
		return technologies.map(transformTechnology);
	} catch (error) {
		console.error("Error fetching technologies by category:", error);
		throw error;
	}
}

// Fetch single category by ID
export async function fetchCategoryById(id: string): Promise<TransformedTechnologyCategory | null> {
	try {
		const category = await sanityFetch<TechnologyCategory>(technologyQueries.categoryById(id));
		return category ? transformTechnologyCategory(category) : null;
	} catch (error) {
		console.error("Error fetching category:", error);
		throw error;
	}
}

// Fetch featured technologies
export async function fetchFeaturedTechnologies(): Promise<TransformedTechnology[]> {
	try {
		const technologies = await sanityFetch<Technology[]>(technologyQueries.featuredTechnologies);
		return technologies.map(transformTechnology);
	} catch (error) {
		console.error("Error fetching featured technologies:", error);
		throw error;
	}
}

// Icon mapping for technology cards
export const technologyIconMap: { [key: string]: string } = {
	// Frontend Technologies
	react: "logos:react",
	vue: "logos:vue",
	angular: "logos:angular-icon",
	svelte: "logos:svelte-icon",
	nextjs: "logos:nextjs-icon",
	nuxt: "logos:nuxt-icon",
	astro: "logos:astro-icon",

	// Backend Technologies
	laravel: "logos:laravel",
	nodejs: "logos:nodejs-icon",
	express: "simple-icons:express",
	fastify: "simple-icons:fastify",
	nestjs: "logos:nestjs",
	python: "logos:python",
	django: "logos:django-icon",
	flask: "simple-icons:flask",
	fastapi: "simple-icons:fastapi",

	// Databases
	postgresql: "logos:postgresql",
	mysql: "logos:mysql-icon",
	mongodb: "logos:mongodb-icon",
	redis: "logos:redis",
	sqlite: "logos:sqlite",
	firebase: "logos:firebase",
	supabase: "logos:supabase-icon",

	// Cloud & DevOps
	aws: "logos:aws",
	gcp: "logos:google-cloud",
	azure: "logos:microsoft-azure",
	docker: "logos:docker-icon",
	kubernetes: "logos:kubernetes",
	terraform: "logos:terraform-icon",
	github: "logos:github-icon",
	gitlab: "logos:gitlab",

	// Languages
	javascript: "logos:javascript",
	typescript: "logos:typescript-icon",
	go: "logos:go",
	rust: "logos:rust",
	java: "logos:java",
	csharp: "logos:c-sharp",
	php: "logos:php",

    // CMS
	webflow: "logos:webflow",
	wordpress: "logos:wordpress-icon",

	// Mobile
	reactnative: "logos:react",
	flutter: "logos:flutter",
	swift: "logos:swift",
	kotlin: "logos:kotlin",

	// Tools & Others
	vscode: "logos:visual-studio-code",
	figma: "logos:figma",
	photoshop: "logos:adobe-photoshop",
	illustrator: "logos:adobe-illustrator",
	git: "logos:git-icon",
	webpack: "logos:webpack",
	vite: "logos:vitejs",
	tailwind: "logos:tailwindcss-icon",
	sass: "logos:sass",

	// Default fallbacks using simple geometric icons that are more likely to be available
	frontend: "tabler:code",
	backend: "tabler:server",
	database: "tabler:database",
	cloud: "tabler:cloud",
	mobile: "tabler:device-mobile",
	design: "tabler:palette",
	devops: "tabler:settings",
	default: "tabler:code",
};

// Helper function to get icon name with fallback
export function getTechnologyIcon(iconName: string): string {
	return technologyIconMap[iconName.toLowerCase()] || technologyIconMap.default;
}
