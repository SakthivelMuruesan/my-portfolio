import { images } from 'C:/personal_projects/my-portfolio/src/constants.js/constants.jsx';

export const projects = [
  {
    title: "Turf Arena",
    description: "Team project for sports turf booking with real-time slot availability and admin dashboards.",
    role: "UI Developer – contributed to UI design and owner dashboard",
    tech: ["React", "TypeScript", "PostgreSQL"],
    type: "Group Project",
    image: images.turfArena,
    features: ["Real-time slot booking", "Admin dashboard", "Payment integration", "User management"]
  },
  {
    title: "MechOnGo",
    description: "On-demand car service platform connecting car owners with mechanics for real-time booking and secure payments.",
    role: "Frontend Developer – worked on UI design and booking flow",
    tech: ["HTML", "JavaScript", "React"],
    type: "Group Project",
    image: images.mechOnGo,
    features: ["Real-time booking", "Mechanic matching", "Secure payments", "Service tracking"]
  },
  {
    title: "Food Booking System",
    description: "Online/offline food ordering platform with login/signup, order management, and admin controls for college students.",
    role: "Full Stack Developer",
    tech: ["C#", "HTML", "MySQL"],
    type: "Individual Project",
    image: images.foodSystem,
    features: ["Online/offline ordering", "Order management", "Admin controls", "User authentication"]
  },
  {
    title: "Personal Portfolio",
    description: "Modern, responsive portfolio website built with React and Tailwind CSS featuring smooth animations and dark mode.",
    role: "Frontend Developer & Designer",
    tech: ["React", "Tailwind CSS", "JavaScript", "Vite"],
    type: "Personal Project",
    image: images.portfolio,
    features: ["Responsive design", "Smooth animations", "Dark mode", "Performance optimized"]
  }
];
