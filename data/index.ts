import { Ionicons } from "@expo/vector-icons";
import { ImageSourcePropType } from "react-native";

type Tag = {
  id: number;
  title: string;
};
export const tags: Tag[] = [
  {
    id: 1,
    title: "New Listings",
  },
  {
    id: 2,
    title: "Most Popular",
  },
  {
    id: 3,
    title: "Best Value",
  },
  {
    id: 4,
    title: "Premium Rooms",
  },
  {
    id: 5,
    title: "Private Rooms",
  },
  {
    id: 6,
    title: "Shared Rooms",
  },
];


type Amenity = {
  id: number;
  name: string;
  icon: React.ComponentProps<typeof Ionicons>["name"];
};

export const amenities: Amenity[] = [
  {
    id: 1,
    name: "WiFi",
    icon: "wifi-outline",
  },
  {
    id: 2,
    name: "Swimming Pool",
    icon: "water-outline",
  },
  {
    id: 3,
    name: "Air Conditioning",
    icon: "snow-outline",
  },
  {
    id: 4,
    name: "Parking",
    icon: "car-outline",
  },
  {
    id: 5,
    name: "Gym",
    icon: "barbell-outline",
  },
  {
    id: 6,
    name: "Restaurant",
    icon: "restaurant-outline",
  },
  {
    id: 7,
    name: "Pet Friendly",
    icon: "paw-outline",
  },
  {
    id: 8,
    name: "Spa & Wellness",
    icon: "flower-outline",
  },
  {
    id: 9,
    name: "TV",
    icon: "tv-outline",
  },
  {
    id: 10,
    name: "Kitchen",
    icon: "restaurant-outline",
  },
];

type House = {
  id: number;
  title: string;
  image: ImageSourcePropType;
  price: string;
  location: string;
  description: string;
  amenities: Amenity[];
};

export const homes: House[] = [
  {
    id: 1,
    title: "Single Student Room Near Campus",
    image: require("@/assets/images/houses/photo-1600585154340-be6161a56a0c Medium.jpeg"),
    price: "$180 / month",
    location: "Quito, Ecuador",
    amenities,
    description:
      "A comfortable single room ideal for students, located near major universities in Quito.",
  },
  {
    id: 2,
    title: "Modern Shared Dorm Room",
    image: require("@/assets/images/houses/photo-1599846801418-41948504b405.jpeg"),
    price: "$120 / month",
    location: "Guayaquil, Ecuador",
    amenities,
    description:
      "Affordable shared dorm room with modern furniture, perfect for students on a budget.",
  },
  {
    id: 4,
    title: "Private Furnished Student Room",
    image: require("@/assets/images/houses/lisa-anna-SI3FW0GfOAI-unsplash.jpg"),
    price: "$200 / month",
    location: "Cuenca, Ecuador",
    amenities,
    description:
      "Fully furnished private room for students seeking comfort and privacy in Cuenca.",
  },
  {
    id: 5,
    title: "Cozy Dormitory Room for Students",
    image: require("@/assets/images/houses/istvan-szitas-nfEb_V98kKY-unsplash.jpg"),
    price: "$150 / month",
    location: "Loja, Ecuador",
    amenities,
    description:
      "A cozy and quiet dorm room designed for focused study and student life.",
  },
  {
    id: 6,
    title: "Student Residence Room with Natural Light",
    image: require("@/assets/images/houses/chris-barker-cetZdcNio4Y-unsplash.jpg"),
    price: "$170 / month",
    location: "Ambato, Ecuador",
    amenities,
    description:
      "Bright student room with natural light, ideal for long study sessions.",
  },
  {
    id: 7,
    title: "Affordable Student Dorm Near University",
    image: require("@/assets/images/houses/photo-1600585154340-be6161a56a0c Medium.jpeg"),
    price: "$110 / month",
    location: "Riobamba, Ecuador",
    amenities,
    description:
      "Low-cost dormitory room located within walking distance of the university.",
  },
  {
    id: 8,
    title: "Premium Student Room in Residence Hall",
    image: require("@/assets/images/houses/istvan-szitas-nfEb_V98kKY-unsplash.jpg"),
    price: "$220 / month",
    location: "Manta, Ecuador",
    amenities,
    description:
      "Premium student room offering comfort and modern amenities in a residence hall.",
  },
  {
    id: 10,
    title: "Shared Student Room with Study Area",
    image: require("@/assets/images/houses/lisa-anna-SI3FW0GfOAI-unsplash.jpg"),
    price: "$130 / month",
    location: "Ibarra, Ecuador",
    amenities,
    description:
      "Shared student room with a dedicated study area, ideal for collaborative learning.",
  },
];
