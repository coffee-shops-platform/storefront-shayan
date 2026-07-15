import type { ServiceItem } from "@/types";

/**
 * Coffee types for the Services grid. Cards stagger in via Framer Motion
 * (staggerContainer in src/lib/motion.ts).
 */
export const servicesData: ServiceItem[] = [
  {
    id: 1,
    img: "/coffee2.png",
    name: "Espresso",
    description:
      "Lorem ipsum dolor sit amet ipsum dolor sit ametipsum dolor sit amet ipsum dolor sit amet.",
  },
  {
    id: 2,
    img: "/coffee2.png",
    name: "Americano",
    description:
      "Lorem ipsum dolor sit amet ipsum dolor sit ametipsum dolor sit amet ipsum dolor sit amet",
  },
  {
    id: 3,
    img: "/coffee2.png",
    name: "Cappuccino",
    description:
      "Lorem ipsum dolor sit amet ipsum dolor sit ametipsum dolor sit amet ipsum dolor sit amet",
  },
];
