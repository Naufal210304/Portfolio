import kabarbaikImage from "../assets/archive/projects/kabarbaik.jpg";
import foodlensImage from "../assets/archive/projects/foodlens.jpg";
import shanelOutdoorImage from "../assets/archive/projects/Rent.png";

export const projects = [
  {
    id: "kabarbaik",
    slug: "kabarbaik",
    title: "KabarBaik.id",
    category: "Digital Invitation Platform",
    description:
      "An elegant digital invitation service designed to help people create memorable online invitations for their special moments.",
    overview:
      "KabarBaik.id is a digital invitation business focused on creating personalized online invitations with elegant visual designs. The platform presents various invitation themes and allows customers to select a design and submit their order.",
    role: "Founder & Web Developer",
    techStack: ["React.js", "WordPress", "MySQL"],
    image: kabarbaikImage,
    demo: "https://kabarbaik.site.je",
  },
  {
    id: "foodlens",
    slug: "foodlens",
    title: "FoodLens",
    category: "AI & Computer Vision",
    description:
      "A web-based application that uses YOLOv8 to detect multiple food objects and analyze their nutritional content.",
    overview:
      "FoodLens is an academic thesis project that applies the YOLOv8 object detection algorithm to identify multiple food objects from digital images. The application combines detection results with food portion weights entered manually by users to calculate nutritional information using food nutrition reference data.",
    role: "Researcher & Web Developer",
    techStack: ["React.js", "Python", "YOLOv8", "MySQL"],
    image: foodlensImage,
  },
  {
    id: "shanel-outdoor",
    slug: "shanel-outdoor",
    title: "Shanel Outdoor",
    category: "Outdoor Equipment Rental",
    description: "A website for Shanel Outdoor equipment rentals.",
    overview:
      "A website presenting Shanel Outdoor's outdoor equipment rental service.",
    role: "Web Developer",
    techStack: ["React.js"],
    image: shanelOutdoorImage,
  }
];
