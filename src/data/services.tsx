import {
  Code2,
  Database,
  Globe2,
  Headphones,
  Rocket,
  ServerCog,
  Smartphone,
  Wrench
} from "lucide-react";
import type { Service } from "../types";

export const services: Service[] = [
  {
    icon: <Globe2 />,
    title: "Website Development",
    description: "Premium portfolio, business websites, landing pages, and service websites."
  },
  {
    icon: <Code2 />,
    title: "React Frontend",
    description: "Modern React + TypeScript UI with smooth animation and clean responsive layout."
  },
  {
    icon: <ServerCog />,
    title: "Java • Python • PHP Backend",
    description: "PHP APIs, contact forms, admin logic, server-side validation and integrations."
  },
  {
    icon: <Database />,
    title: "Database Integration",
    description: "MySQL setup, CRUD operations, database connection and data management."
  },
  {
    icon: <Wrench />,
    title: "Hosting Setup",
    description: "Cloud Hosting /cPanel deployment, domain connection, SSL and production setup."
  },
  {
    icon: <Smartphone />,
    title: "App Development",
    description: "Mobile app development will start soon after Play Console approval."
  },
  {
    icon: <Headphones />,
    title: "Support & Maintenance",
    description: "Bug fixing, improvements, regular updates and technical support."
  },
  {
    icon: <Rocket />,
    title: "Digital Launch",
    description: "Complete online setup for individuals, small businesses and local brands."
  }
];
