/**
 * API Type Definitions for TaskManager Backend
 */

export enum TaskStatus {
  TODO = 'TODO',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
}

export enum TaskPriority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
}

export interface Category {
  id: number;
  name: string;
  color?: string;
}

export interface CreateCategoryRequest {
  name: string;
  color?: string;
}

export interface Task {
  id: string; // uuid
  text: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string | null; // LocalDateTime ISO string
  category: { id: number } | null;
  createdAt: string;
}

export interface CreateTaskRequest {
  text: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate?: string | null;
  category?: { id: number } | null;
}

export interface UserSettings {
  language: string;
  notifications: boolean;
  autoSave: boolean;
  timezone: string;
}

export interface UserProfile {
  id: string; // Auth0 sub
  email: string;
  name: string;
  bio?: string;
  avatar?: string;
  settings?: UserSettings;
}

export type AudienceType = 'tasks' | 'categories' | 'settings' | 'users';

export const AUDIENCES: Record<AudienceType, string> = {
  tasks: 'https://api.taskmanager.com/tasks',
  categories: 'https://api.taskmanager.com/categories',
  settings: 'https://api.taskmanager.com/settings',
  users: 'https://api.taskmanager.com/users',
};
