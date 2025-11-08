import type { LucideIcon } from "lucide-react";
import type React from "react";

export type NavLink = {
  href: string;
  label: string;
};

export type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
  longDescription: string;
  link?: string;
};

export type Value = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  technologies: string[];
  details: {
    problem: string;
    solution: string;
    results: string[];
  };
};

export type Testimonial = {
  name: string;
  title: string;
  image: string;
  quote: string;
};

export type TeamMember = {
  name: string;
  role: string;
  image: string;
};

export type TimelineEvent = {
  year: string;
  milestone: string;
  description: string;
};

export type Technology = {
  name: string;
  icon: React.ReactNode;
};

export type BlogArticle = {
  slug: string;
  title: string;
  date: string;
  description: string;
  image: string;
  author: string;
};
