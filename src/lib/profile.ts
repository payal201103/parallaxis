import { sanityFetch, getImageUrl } from "./sanity-config";

export interface SanityProfile {
  _id: string;
  name: string;
  title: string;
  email: string;
  phone: string;
  slug?: {
    _type: "slug";
    current: string;
  }; 
  photo?: {
    asset?: {
      _ref?: string;
      url?: string;
    };
    alt?: string;
  };
  bio?: string;
  socialLinks?: {
    linkedin?: string;
    github?: string;
  };
}

export interface TransformedProfile {
  id: string;
  name: string;
  title: string;
  email: string;
  phone: string;
  slug: string; // Added slug field
  photo: string;
  photoAlt: string;
  bio?: string;
  socialLinks: {
    linkedin?: string;
    github?: string;
  };
}

export const profileQueries = {
  mainProfile: `*[_type == "profile"][0] {
    _id,
    name,
    title,
    email,
    phone,
    slug,
    photo {
      asset->{
        _id,
        url
      },
      alt
    },
    bio,
    socialLinks {
      linkedin,
      github,
    }
  }`,

  profileById: (id: string) => `*[_type == "profile" && _id == "${id}"][0] {
    _id,
    name,
    title,
    email,
    phone,
    slug,
    photo {
      asset->{
        _id,
        url
      },
      alt
    },
    bio,
    socialLinks {
      linkedin,
      github,
    }
  }`,

  profileBySlug: (slug: string) => `*[_type == "profile" && slug.current == "${slug}"][0] {
    _id,
    name,
    title,
    email,
    phone,
    slug,
    photo {
      asset->{
        _id,
        url
      },
      alt
    },
    bio,
    socialLinks {
      linkedin,
      github,
    }
  }`,

  allProfiles: `*[_type == "profile"] | order(name asc) {
    _id,
    name,
    title,
    email,
    phone,
    slug,
    photo {
      asset->{
        _id,
        url
      },
      alt
    },
    bio,
    socialLinks {
      linkedin,
      github,
    }
  }`,

  totalProfilesCount: `count(*[_type == "profile"])`,
};

function createSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function transformProfile(profile: SanityProfile): TransformedProfile {
  const slug = profile.slug?.current || createSlug(profile.name || "john-doe");

  return {
    id: profile._id,
    name: profile.name || "John Doe",
    title: profile.title || "Full Stack Developer",
    email: profile.email || "contact@example.com",
    phone: profile.phone || "+1 (555) 123-4567",
    slug: slug,
    photo: getImageUrl(profile.photo) || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    photoAlt: profile.photo?.alt || `${profile.name} Profile Photo` || "Profile Photo",
    bio: profile.bio,
    socialLinks: {
      linkedin: profile.socialLinks?.linkedin,
      github: profile.socialLinks?.github,
    },
  };
}

export async function fetchMainProfile(): Promise<TransformedProfile | null> {
  try {
    const profile = await sanityFetch<SanityProfile>(profileQueries.mainProfile);
    return profile ? transformProfile(profile) : null;
  } catch (error) {
    console.error("Error fetching main profile:", error);
    return null;
  }
}

export async function fetchProfileById(id: string): Promise<TransformedProfile | null> {
  try {
    const profile = await sanityFetch<SanityProfile>(profileQueries.profileById(id));
    return profile ? transformProfile(profile) : null;
  } catch (error) {
    console.error("Error fetching profile by ID:", error);
    return null;
  }
}

export async function fetchProfileBySlug(slug: string): Promise<TransformedProfile | null> {
  try {
    const profile = await sanityFetch<SanityProfile>(profileQueries.profileBySlug(slug));
    return profile ? transformProfile(profile) : null;
  } catch (error) {
    console.error("Error fetching profile by slug:", error);
    return null;
  }
}

export async function fetchAllProfiles(): Promise<TransformedProfile[]> {
  try {
    const profiles = await sanityFetch<SanityProfile[]>(profileQueries.allProfiles);
    return profiles.map(transformProfile);
  } catch (error) {
    console.error("Error fetching profiles:", error);
    return [];
  }
}

export async function fetchProfilesCount(): Promise<number> {
  try {
    return await sanityFetch<number>(profileQueries.totalProfilesCount);
  } catch (error) {
    console.error("Error fetching profiles count:", error);
    return 0;
  }
}

export async function getProfileWithFallback(): Promise<TransformedProfile> {
  const profile = await fetchMainProfile();

  if (profile) {
    return profile;
  }

  return {
    id: "fallback",
    name: "John Doe",
    title: "Full Stack Developer",
    email: "john.doe@example.com",
    phone: "+1 (555) 123-4567",
    slug: "john-doe",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    photoAlt: "Profile Photo",
    bio: "Passionate developer with 5+ years of experience in creating innovative web solutions. I love working with modern technologies and building user-friendly applications.",
    socialLinks: {
      linkedin: "https://linkedin.com/in/johndoe",
      github: "https://github.com/johndoe",
    },
  };
}