export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  property: string;
  quote: string;
  rating: number;
  location: string;
  isVerified?: boolean;
}

export const testimonialsData: TestimonialItem[] = [
  {
    id: "amber-woods-review",
    name: "Management Team",
    role: "Property Owner & Managing Director",
    company: "Amber Woods Resort",
    property: "Amber Woods Resort — Wayanad",
    quote:
      "KODE Productions delivered visual work that exceeded our highest expectations. Their drone shots and golden hour room lighting completely transformed how guests perceive our resort. Inquiries through our direct channels saw an immediate uptick following the release.",
    rating: 5,
    location: "Wayanad, Kerala",
    isVerified: true,
  },
  {
    id: "silent-slopes-review",
    name: "Hospitality Director",
    role: "Director of Operations",
    company: "Silent Slopes Retreats",
    property: "Silent Slopes Resort",
    quote:
      "Working with Muhammed and the KODE team was seamless. They understood the soul of our eco-resort immediately without needing hand-holding. The video reels and high-res property assets they delivered are by far the highest quality we have ever had.",
    rating: 5,
    location: "Western Ghats, Kerala",
    isVerified: true,
  },
  {
    id: "terrawoods-review",
    name: "Marketing Lead",
    role: "Head of Sales & Marketing",
    company: "Terrawoods Real Estate",
    property: "Terrawoods Luxury Living",
    quote:
      "The architectural visuals and drone cinematography produced by KODE gave our luxury villas a truly international presence. Their ability to unite creative filmmaking with commercial sales objectives sets them completely apart from regular agencies.",
    rating: 5,
    location: "Kerala",
    isVerified: true,
  },
];

