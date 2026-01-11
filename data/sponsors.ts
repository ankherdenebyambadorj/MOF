export interface Sponsor {
  id: string
  name: string
  logo: string
  website: string
  tier: "platinum" | "gold" | "silver"
}

export const sponsors: Sponsor[] = [
  {
    id: "1",
    name: "Sponsor One",
    logo: "/automotive-company-logo.png",
    website: "https://example.com",
    tier: "platinum",
  },
  {
    id: "2",
    name: "Sponsor Two",
    logo: "/tire-company-logo.jpg",
    website: "https://example.com",
    tier: "gold",
  },
  {
    id: "3",
    name: "Sponsor Three",
    logo: "/energy-drink-logo.jpg",
    website: "https://example.com",
    tier: "gold",
  },
  {
    id: "4",
    name: "Sponsor Four",
    logo: "/equipment-manufacturer-logo.jpg",
    website: "https://example.com",
    tier: "silver",
  },
]
