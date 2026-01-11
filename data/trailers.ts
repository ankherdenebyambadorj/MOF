export interface Trailer {
  id: string
  title: string
  description: string
  type: "video" | "image"
  mediaUrl: string
  thumbnailUrl: string
}

export const trailers: Trailer[] = [
  {
    id: "1",
    title: "Gobi Desert Challenge 2025",
    description: "Experience the ultimate off-road adventure across Mongolia's legendary Gobi Desert",
    type: "image",
    mediaUrl: "/off-road-vehicles-racing-through-gobi-desert-lands.jpg",
    thumbnailUrl: "/off-road-vehicles-racing-through-gobi-desert-lands.jpg",
  },
  {
    id: "2",
    title: "Steppe Rally Championship",
    description: "Mongolia's premier off-road racing series returns with more challenging terrain",
    type: "image",
    mediaUrl: "/rally-cars-on-mongolian-steppe-grasslands.jpg",
    thumbnailUrl: "/rally-cars-on-mongolian-steppe-grasslands.jpg",
  },
  {
    id: "3",
    title: "Mountain Trail Series 2025",
    description: "Conquer the rugged mountain trails of northern Mongolia",
    type: "image",
    mediaUrl: "/off-road-trucks-climbing-mountain-trails.jpg",
    thumbnailUrl: "/off-road-trucks-climbing-mountain-trails.jpg",
  },
]
