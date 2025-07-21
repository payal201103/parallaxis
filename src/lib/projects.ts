// src/lib/projects.ts
// Project-related utility functions

import { sanityFetch, getImageUrl } from "./sanity-config";

export interface SanityProject {
	_id: string;
	title: string;
	slug: {
		current: string;
	};
	descriptionTitle?: string;
	description: string;
	body?: any[]; // Changed from descriptionMarkdown
	url?: string;
	repository?: string;
	mainImage?: {
		asset?: {
			_ref?: string;
			url?: string;
		};
		alt?: string;
	};
	additionalImages?: Array<{
		asset?: {
			_ref?: string;
			url?: string;
		};
		alt?: string;
	}>;
	technologies?: Array<{
		_id: string;
		name: string;
		slug: string;
		iconName: string;
	}>;
	order?: number;
}

export interface TransformedProject {
	id: string;
	slug: string;
	title: string;
	descriptionTitle?: string;
	description: string;
	body?: any[]; // Changed from descriptionMarkdown
	url?: string;
	repository?: string;
	image: {
		source: string;
		alt: string;
	};
	additionalImages: Array<{
		source: string;
		alt: string;
	}>;
	technologies: Array<{
		id: string;
		name: string;
		slug: string;
		iconName: string;
	}>;
	order: number;
}

// Queries for projects
export const projectQueries = {
	// Get all projects ordered by order field
	allProjects: `*[_type == "project"] | order(order asc) {
		_id,
		title,
		slug,
		descriptionTitle,
		description,
		body,
		url,
		repository,
		mainImage {
			asset->{
				_id,
				url
			},
			alt
		},
		additionalImages[] {
			asset->{
				_id,
				url
			},
			alt
		},
		technologies[]-> {
			_id,
			name,
			slug,
			iconName
		},
		order
	}`,

	// Get featured projects (first N projects)
	featuredProjects: (limit: number = 6) => `*[_type == "project"] | order(order asc) [0...${limit}] {
		_id,
		title,
		slug,
		descriptionTitle,
		description,
		body,
		url,
		repository,
		mainImage {
			asset->{
				_id,
				url
			},
			alt
		},
		additionalImages[] {
			asset->{
				_id,
				url
			},
			alt
		},
		technologies[]-> {
			_id,
			name,
			slug,
			iconName
		},
		order
	}`,

	// Get single project by slug
	projectBySlug: (slug: string) => `*[_type == "project" && slug.current == "${slug}"][0] {
		_id,
		title,
		slug,
		descriptionTitle,
		description,
		body,
		url,
		repository,
		mainImage {
			asset->{
				_id,
				url
			},
			alt
		},
		additionalImages[] {
			asset->{
				_id,
				url
			},
			alt
		},
		technologies[]-> {
			_id,
			name,
			slug,
			iconName,
			description
		},
		order
	}`,

	// Get single project by ID
	projectById: (id: string) => `*[_type == "project" && _id == "${id}"][0] {
		_id,
		title,
		slug,
		descriptionTitle,
		description,
		body,
		url,
		repository,
		mainImage {
			asset->{
				_id,
				url
			},
			alt
		},
		additionalImages[] {
			asset->{
				_id,
				url
			},
			alt
		},
		technologies[]-> {
			_id,
			name,
			slug,
			iconName,
			description
		},
		order
	}`,

	// Count total projects
	totalProjectsCount: `count(*[_type == "project"])`,
};

// Transform project data
export function transformProject(project: SanityProject): TransformedProject {
	return {
		id: project._id,
		slug: project.slug?.current || "",
		title: project.title || "Untitled Project",
		descriptionTitle: project.descriptionTitle,
		description: project.description || "",
		body: project.body, // Changed from descriptionMarkdown
		url: project.url,
		repository: project.repository,
		image: {
			source: getImageUrl(project.mainImage) || "/placeholder-project.jpg",
			alt: project.mainImage?.alt || project.title || "Project image",
		},
		additionalImages:
			project.additionalImages?.map((img) => ({
				source: getImageUrl(img) || "/placeholder-project.jpg",
				alt: img.alt || project.title || "Project image",
			})) || [],
		technologies:
			project.technologies?.map((tech) => ({
				id: tech._id,
				name: tech.name,
				slug: tech.slug,
				iconName: tech.iconName,
			})) || [],
		order: project.order || 999,
	};
}

// Fetch all projects
export async function fetchAllProjects(): Promise<TransformedProject[]> {
	try {
		const projects = await sanityFetch<SanityProject[]>(projectQueries.allProjects);
		return projects.map(transformProject);
	} catch (error) {
		console.error("Error fetching projects:", error);
		return []; // Return empty array on error to prevent page crashes
	}
}

// Fetch featured projects for homepage
export async function fetchFeaturedProjects(limit: number = 6): Promise<TransformedProject[]> {
	try {
		const projects = await sanityFetch<SanityProject[]>(projectQueries.featuredProjects(limit));
		return projects.map(transformProject);
	} catch (error) {
		console.error("Error fetching featured projects:", error);
		return []; // Return empty array on error to prevent page crashes
	}
}

// Fetch single project by slug
export async function fetchProjectBySlug(slug: string): Promise<TransformedProject | null> {
	try {
		const project = await sanityFetch<SanityProject>(projectQueries.projectBySlug(slug));
		return project ? transformProject(project) : null;
	} catch (error) {
		console.error("Error fetching project by slug:", error);
		return null;
	}
}

// Fetch single project by ID
export async function fetchProjectById(id: string): Promise<TransformedProject | null> {
	try {
		const project = await sanityFetch<SanityProject>(projectQueries.projectById(id));
		return project ? transformProject(project) : null;
	} catch (error) {
		console.error("Error fetching project by ID:", error);
		return null;
	}
}

// Get total projects count
export async function fetchProjectsCount(): Promise<number> {
	try {
		return await sanityFetch<number>(projectQueries.totalProjectsCount);
	} catch (error) {
		console.error("Error fetching projects count:", error);
		return 0;
	}
}
