export interface GalleryItem {
  id: string
  title: string
  description: string
  type: "photo" | "video"
  url: string
  thumbnail: string
  category: string
  date: string
}

export const galleryItems: GalleryItem[] = [
  {
    id: "1",
    title: "Gobi Desert Race Action",
    description: "Intense racing moments from the 2024 Gobi Desert Challenge",
    type: "photo",
    url: "/off-road-vehicles-racing-through-gobi-desert-lands.jpg",
    thumbnail: "/off-road-vehicles-racing-through-gobi-desert-lands.jpg",
    category: "Racing",
    date: "2024-06-15",
  },
  {
    id: "2",
    title: "Steppe Rally Highlights",
    description: "High-speed action across the Mongolian grasslands",
    type: "photo",
    url: "/rally-cars-on-mongolian-steppe-grasslands.jpg",
    thumbnail: "/rally-cars-on-mongolian-steppe-grasslands.jpg",
    category: "Rally",
    date: "2024-05-20",
  },
  {
    id: "3",
    title: "Mountain Trail Challenge",
    description: "Trucks conquering the toughest mountain terrain",
    type: "photo",
    url: "/off-road-trucks-climbing-mountain-trails.jpg",
    thumbnail: "/off-road-trucks-climbing-mountain-trails.jpg",
    category: "Trail",
    date: "2024-07-10",
  },
  {
    id: "4",
    title: "Desert Competition Overview",
    description: "Comprehensive coverage of desert racing events",
    type: "photo",
    url: "/desert-racing-competition.jpg",
    thumbnail: "/desert-racing-competition.jpg",
    category: "Racing",
    date: "2024-06-20",
  },
  {
    id: "5",
    title: "Grassland Rally Series",
    description: "Best moments from the grassland racing series",
    type: "photo",
    url: "/grassland-rally-racing.jpg",
    thumbnail: "/grassland-rally-racing.jpg",
    category: "Rally",
    date: "2024-04-15",
  },
  {
    id: "6",
    title: "Ice Racing on Lake Khövsgöl",
    description: "Spectacular winter racing on frozen lake",
    type: "photo",
    url: "/ice-racing-frozen-lake.jpg",
    thumbnail: "/ice-racing-frozen-lake.jpg",
    category: "Ice",
    date: "2024-02-05",
  },
]
