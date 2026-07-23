import type { ReactNode } from "react";

export type Service = {
  title: string;
  description: string;
  icon: ReactNode;
};

export type SkillGroup = {
  title: string;
  skills: string[];
};

export type Project = {
  title: string;
  category: string;
  description: string;
};

export type TimelineItem = {
  title: string;
  subtitle: string;
  description: string;
};
