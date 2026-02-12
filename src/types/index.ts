export interface Skill {
  name: string;
  icon: string;
  category: "language" | "database" | "messaging" | "tool";
}

export interface Role {
  id: string;
  title: string;
  tagline: string;
  description: string;
  skills: Skill[];
  gradient: string;
  emoji: string;
}

export type SwipeDirection = "left" | "right";

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
  matchedRole: string;
}
