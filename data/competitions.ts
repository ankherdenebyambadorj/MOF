export interface Competition {
  id: string
  title: string
  date: string
  location: string
  category: string
  description: string
  image: string
  status: "upcoming" | "ongoing" | "completed"
}

export const competitions: Competition[] = [
  {
    id: "1",
    title: "Gobi Desert Challenge 2025",
    date: "2025-06-15",
    location: "Gobi Desert, Mongolia",
    category: "Desert Rally",
    description:
      "The most prestigious desert racing event in Mongolia. Navigate through 500km of challenging desert terrain.",
    image: "/desert-racing-competition.jpg",
    status: "upcoming",
  },
  {
    id: "2",
    title: "Steppe Rally Championship - Round 1",
    date: "2025-04-20",
    location: "Central Mongolia",
    category: "Rally",
    description: "First round of the annual championship series featuring high-speed grassland racing.",
    image: "/grassland-rally-racing.jpg",
    status: "upcoming",
  },
  {
    id: "3",
    title: "Mountain Trail Series",
    date: "2025-07-10",
    location: "Khangai Mountains",
    category: "Trail Racing",
    description: "Technical mountain trail competition testing both driver skill and vehicle capability.",
    image: "/mountain-trail-off-road.jpg",
    status: "upcoming",
  },
  {
    id: "4",
    title: "Winter Ice Rally",
    date: "2025-02-05",
    location: "Lake Khövsgöl",
    category: "Ice Rally",
    description: "Unique ice racing experience on Mongolia's frozen northern lake.",
    image: "/ice-racing-frozen-lake.jpg",
    status: "completed",
  },
]
