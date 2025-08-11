import { sanityFetch, getImageUrl } from "./sanity-config";

export interface SanityProfile {
  _id: string;
  name: string;
  title: string;
  subTitles?: string[];
  description?: string;
  jobTitle?: string;
  email: string;
  phone?: string;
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
    whatsapp?: string;
    phone?: string;
    email?: string;
    calendy?: string;
  };
  problems?: string[];
  solutions?: Array<{
    number: string;
    title: string;
    text: string;
  }>;
  services?: Array<{
    title: string;
    description: string;
    features?: string[];
    cta?: string;
    iconName?: string;
  }>;
  stats?: Array<{
    number: number;
    suffix?: string;
    label: string;
  }>;
}

export interface TransformedProfile {
  id: string;
  name: string;
  title: string;
  subTitles?: string[];
  description?: string;
  jobTitle?: string;
  email: string;
  phone?: string;
  slug: string;
  photo: string;
  photoAlt: string;
  bio?: string;
  socialLinks: {
    linkedin?: string;
    whatsapp?: string;
    phone?: string;
    email?: string;
    calendy?: string;
  };
  problems?: string[];
  solutions?: Array<{
    number: string;
    title: string;
    text: string;
  }>;
  services?: Array<{
    title: string;
    description: string;
    features?: string[];
    cta?: string;
    iconName?: string;
  }>;
  stats?: Array<{
    number: number;
    suffix?: string;
    label: string;
  }>;
}

export const profileQueries = {
  mainProfile: `*[_type == "profile"][0] {
    _id,
    name,
    title,
    subTitles,
    description,
    jobTitle,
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
      whatsapp,
      phone,
      email,
      calendy
    },
    problems,
    solutions[] {
      number,
      title,
      text
    },
    services[] {
      title,
      description,
      features,
      cta,
      iconName
    },
    stats[] {
      number,
      suffix,
      label
    }
  }`,

  profileById: (id: string) => `*[_type == "profile" && _id == "${id}"][0] {
    _id,
    name,
    title,
    subTitles,
    description,
    jobTitle,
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
      whatsapp,
      phone,
      email,
      calendy
    },
    problems,
    solutions[] {
      number,
      title,
      text
    },
    services[] {
      title,
      description,
      features,
      cta,
      iconName
    },
    stats[] {
      number,
      suffix,
      label
    }
  }`,

  profileBySlug: (slug: string) => `*[_type == "profile" && slug.current == "${slug}"][0] {
    _id,
    name,
    title,
    subTitles,
    description,
    jobTitle,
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
      whatsapp,
      phone,
      email,
      calendy
    },
    problems,
    solutions[] {
      number,
      title,
      text
    },
    services[] {
      title,
      description,
      features,
      cta,
      iconName
    },
    stats[] {
      number,
      suffix,
      label
    }
  }`,

  allProfiles: `*[_type == "profile"] | order(name asc) {
    _id,
    name,
    title,
    subTitles,
    description,
    jobTitle,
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
      whatsapp,
      phone,
      email,
      calendy
    },
    problems,
    solutions[] {
      number,
      title,
      text
    },
    services[] {
      title,
      description,
      features,
      cta,
      iconName
    },
    stats[] {
      number,
      suffix,
      label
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
    subTitles: profile.subTitles,
    description: profile.description,
    jobTitle: profile.jobTitle,
    email: profile.email || "contact@example.com",
    phone: profile.phone,
    slug: slug,
    photo: getImageUrl(profile.photo) || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    photoAlt: profile.photo?.alt || `${profile.name} Profile Photo` || "Profile Photo",
    bio: profile.bio,
    socialLinks: {
      linkedin: profile.socialLinks?.linkedin,
      whatsapp: profile.socialLinks?.whatsapp,
      phone: profile.socialLinks?.phone,
      email: profile.socialLinks?.email,
      calendy: profile.socialLinks?.calendy,
    },
    problems: profile.problems,
    solutions: profile.solutions,
    services: profile.services,
    stats: profile.stats,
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
    jobTitle: "Senior Developer",
    email: "john.doe@example.com",
    phone: "+1 (555) 123-4567",
    slug: "john-doe",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    photoAlt: "Profile Photo",
    bio: "Passionate developer with 5+ years of experience in creating innovative web solutions. I love working with modern technologies and building user-friendly applications.",
    socialLinks: {
      linkedin: "https://linkedin.com/in/johndoe",
      whatsapp: "https://wa.me/15551234567",
      phone: "tel:+15551234567",
      email: "mailto:john.doe@example.com",
      calendy: "https://calendly.com/johndoe"
    },
    problems: [
      "Outdated website design",
      "Poor user experience",
      "Slow loading times"
    ],
    solutions: [
      {
        number: "01",
        title: "Analysis & Planning",
        text: "We analyze your current setup and create a comprehensive development plan."
      },
      {
        number: "02",
        title: "Design & Development",
        text: "Build modern, responsive solutions using the latest technologies."
      },
      {
        number: "03",
        title: "Testing & Launch",
        text: "Thorough testing and smooth deployment to ensure everything works perfectly."
      }
    ],
    services: [
      {
        title: "Web Development",
        description: "Full-stack web applications using modern technologies",
        features: ["React/Next.js", "Node.js", "Database Design", "API Integration"],
        cta: "Get Started",
        iconName: "layout-dashboard"
      },
      {
        title: "Mobile Development",
        description: "Cross-platform mobile applications",
        features: ["React Native", "iOS/Android", "Push Notifications", "App Store Deployment"],
        cta: "Learn More",
        iconName: "smartphone"
      }
    ],
    stats: [
      {
        number: 100,
        suffix: "K+",
        label: "Users Impacted"
      },
      {
        number: 50,
        suffix: "+",
        label: "Projects Delivered"
      },
      {
        number: 8,
        suffix: "+",
        label: "Years Experience"
      },
      {
        number: 95,
        suffix: "%",
        label: "Client Satisfaction"
      }
    ]
  };
}