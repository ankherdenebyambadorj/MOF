export interface Post {
  id: string
  title: string
  excerpt: string
  content: string
  date: string
  author: string
  image: string
  category: string
}

export const posts: Post[] = [
  {
    id: "1",
    title: "MOF Announces 2025 Competition Calendar",
    excerpt: "The Mongolian Off-Road Federation unveils an exciting lineup of events for the 2025 season.",
    content: "Full content here...",
    date: "2025-01-05",
    author: "MOF Admin",
    image: "/off-road-competition-announcement.jpg",
    category: "News",
  },
  {
    id: "2",
    title: "New Safety Regulations for 2025 Season",
    excerpt: "Important updates to safety requirements for all competitors.",
    content: "Full content here...",
    date: "2025-01-03",
    author: "Safety Committee",
    image: "/motorsport-safety-equipment.jpg",
    category: "Regulations",
  },
  {
    id: "3",
    title: "Registration Now Open for Gobi Challenge",
    excerpt: "Sign up now for Mongolia's premier desert racing event.",
    content: "Full content here...",
    date: "2024-12-28",
    author: "MOF Admin",
    image: "/desert-racing-registration.jpg",
    category: "Announcements",
  },
]
