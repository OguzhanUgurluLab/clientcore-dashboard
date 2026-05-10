export type ProjectStatus = "planned" | "active" | "completed";

export interface Project {
  _id: string;
  userId: string;
  name: string;
  client: string;
  description: string;
  status: ProjectStatus;
  budget: number;
  dueDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  _id: string;
  name: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}

export interface DashboardStats {
  totalProjects: number;
  activeProjects: number;
  completedProjects: number;
  totalBudget: number;
}