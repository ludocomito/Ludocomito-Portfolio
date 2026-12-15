import type { Metadata } from "next"

export const SITE_URL = "https://ludocomito.dev"
export const SITE_NAME = "Ludovico Comito"
export const SITE_DESCRIPTION =
  "Exploring the intersection of artificial intelligence and science, with a focus on healthcare and biotech applications."

// Link-preview images live in public/og (1200x630 JPEG; see scripts/og-images.sh).
const OG_SIZE = { width: 1200, height: 630 }

export const HOME_OG_IMAGE = {
  url: "/og/home.jpg",
  ...OG_SIZE,
  alt: "Watercolor of a small figure climbing a hillside under an orange and blue swirling sky",
}

type PostMetadataInput = {
  slug: string
  title: string
  description: string
  image: string
  imageAlt: string
}

// Next replaces (rather than merges) a parent's openGraph/twitter objects,
// so every post spells out the full set.
export function postMetadata({ slug, title, description, image, imageAlt }: PostMetadataInput): Metadata {
  const url = `/blog/${slug}/`
  const images = [{ url: image, ...OG_SIZE, alt: imageAlt }]
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      siteName: SITE_NAME,
      title,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images,
    },
  }
}
