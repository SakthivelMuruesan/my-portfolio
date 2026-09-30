import { FaCode, FaRocket, FaDatabase, FaTools } from "react-icons/fa";
import ProfilePhoto from '../assets/profile-photo.png';
import TurfArenaImage from '../assets/turf-arena.jpg';
import MechOnGoImage from '../assets/mechongo.jpg';
import FoodSystemImage from '../assets/food-system.jpg';
import PortfolioImage from '../assets/portfolio.png';
import ResumePDF from '../assets/Modern_Resume_With_Internship.pdf';

export const images = {
  profile: ProfilePhoto,
  turfArena: TurfArenaImage,
  mechOnGo: MechOnGoImage,
  foodSystem: FoodSystemImage,
  portfolio: PortfolioImage,
};

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'objective', label: 'Objective' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'internship', label: 'Internship' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' }
];

export const skills = [
  { category: "Programming", items: ["C", "Java", "Python"], icon: FaCode },
  { category: "Web Development", items: ["HTML", "CSS", "JavaScript", "React", "TypeScript"], icon: FaRocket },
  { category: "Database", items: ["MySQL", "PostgreSQL"], icon: FaDatabase },
  { category: "Tools", items: ["GitHub", "VS Code", "Vite"], icon: FaTools }
];

export const resumePDF = ResumePDF;
