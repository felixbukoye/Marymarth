import { images } from "@/data/images";
import type { SiteImage } from "@/data/images";

/**
 * The project library. Every entry gets its own page, so a project is added
 * once here and appears in the menus, the project archive and its case study.
 */
export type Project = {
  slug: string;
  name: string;
  /** Must match one of the project categories in `navigation.ts`. */
  type: string;
  location: string;
  year: string;
  /** One line for cards and menus. */
  summary: string;
  /** The lede on the project's own page. */
  description: string;
  image: SiteImage;
};

export const projects: Project[] = [
  {
    slug: "maitama-residence",
    name: "Maitama Residence",
    type: "Homes",
    location: "Maitama, Abuja",
    year: "2024",
    summary: "Burnt velvet, bronze and low evening light.",
    description:
      "A family home built around a long, low sectional in burnt orange — panelled charcoal walls, a single bronze canvas and a ring of warm light holding the whole room together.",
    image: images.heroLounge,
  },
  {
    slug: "asokoro-courtyard-house",
    name: "Asokoro Courtyard House",
    type: "Homes",
    location: "Asokoro, Abuja",
    year: "2023",
    summary: "Mustard velvet, espresso and slow evenings.",
    description:
      "A courtyard house replanned around the family room: a mustard modular sofa, a dark feature wall with ochre lacquered panels and a media wall built for slow evenings with the family.",
    image: images.projectIvoryLiving,
  },
  {
    slug: "wuse-penthouse",
    name: "Wuse II Penthouse",
    type: "Apartments",
    location: "Wuse II, Abuja",
    year: "2025",
    summary: "An evening penthouse in obsidian and brass.",
    description:
      "A penthouse turned inward for the evenings — near-black walls, a curved moss-velvet sofa beneath a sculptural halo chandelier and a slatted feature wall that catches every warm light.",
    image: images.projectLounge,
  },
  {
    slug: "jabi-apartment",
    name: "Jabi Lakeside Apartment",
    type: "Apartments",
    location: "Jabi, Abuja",
    year: "2024",
    summary: "Sculptural white and marigold.",
    description:
      "A two-bedroom apartment for a young family: a white L-shaped sectional beneath a marigold geometric feature wall, dark timber floors and tall black-framed windows.",
    image: images.projectBedroom,
  },
  {
    slug: "central-business-district-studio",
    name: "Central Business District Studio",
    type: "Offices",
    location: "Central Business District, Abuja",
    year: "2023",
    summary: "A workplace with a strong point of view.",
    description:
      "A workspace for an Abuja design agency, planned around focus and hospitality — oxblood walls, a chrome arc lamp and a room that doubles as a gallery for new ideas.",
    image: images.projectStudio,
  },
  {
    slug: "wuse-street-kitchen",
    name: "Wuse Street Kitchen",
    type: "Restaurants and Cafés",
    location: "Central Business District, Abuja",
    year: "2025",
    summary: "Travertine, oak and morning sun.",
    description:
      "A twenty-four seat restaurant with a monolithic travertine counter, warm oak and lighting that flatters both the food and the guests at 8am and 8pm.",
    image: images.projectKitchen,
  },
  {
    slug: "asokoro-house",
    name: "The Asokoro House",
    type: "Hotels",
    location: "Asokoro, Abuja",
    year: "2024",
    summary: "Twelve suites in amber and brass.",
    description:
      "A boutique stay of twelve suites: amber velvet seating, a cluster of perforated brass pendants and layered warm light, designed to feel like the guest is staying in a well-kept Abuja home.",
    image: images.projectBathroom,
  },
  {
    slug: "gwarinpa-way-store",
    name: "Gwarinpa Way Store",
    type: "Retail",
    location: "Maitama, Abuja",
    year: "2022",
    summary: "A showroom in deep colour that lets the product speak.",
    description:
      "A concept store laid out as a sequence of small rooms in charcoal and oxblood, with bespoke fixtures and lighting tuned so the product is the loudest thing in the space.",
    image: images.projectStudio,
  },
];


export const featuredProjects = projects.slice(0, 3);

export const projectByName = new Map(projects.map((project) => [project.name, project]));
