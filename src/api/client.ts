import { 
  Task, 
  CreateTaskRequest, 
  Category, 
  CreateCategoryRequest, 
  UserSettings, 
  UserProfile, 
  AUDIENCES, 
  AudienceType 
} from '../types/api';

const API_BASE_URL = 'http://localhost:8080/TaskManager-0.0.1-SNAPSHOT/api';

type GetToken = (options: { authorizationParams: { audience: string } }) => Promise<string>;

export class TaskManagerClient {
  private getToken: GetToken;

  constructor(getToken: GetToken) {
    this.getToken = getToken;
  }

  private async request<T>(
    endpoint: string,
    audienceType: AudienceType,
    options: RequestInit = {}
  ): Promise<T> {
    const audience = AUDIENCES[audienceType];
    
    try {
      const token = await this.getToken({
        authorizationParams: { audience }
      });

      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
          ...options.headers,
        },
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || `API Error: ${response.status}`);
      }

      if (response.status === 204) {
        return null as unknown as T;
      }

      return await response.json();
    } catch (error) {
      console.error(`Request to ${endpoint} failed:`, error);
      throw error;
    }
  }

  // Users Resource
  users = {
    getMe: () => this.request<UserProfile>('/users/me', 'users'),
  };

  // Tasks Resource
  tasks = {
    getAll: () => this.request<Task[]>('/tasks/', 'tasks'),
    create: (data: CreateTaskRequest) => 
      this.request<Task>('/tasks/', 'tasks', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    update: (id: string, data: Partial<CreateTaskRequest>) =>
      this.request<Task>(`/tasks/${id}`, 'tasks', {
        method: 'PUT',
        body: JSON.stringify(data),
      }),
    delete: (id: string) =>
      this.request<void>(`/tasks/${id}`, 'tasks', {
        method: 'DELETE',
      }),
  };

  // Categories Resource
  categories = {
    getAll: () => this.request<Category[]>('/categories/', 'categories'),
    create: (data: CreateCategoryRequest) =>
      this.request<Category>('/categories/', 'categories', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    delete: (id: number) =>
      this.request<void>(`/categories/${id}`, 'categories', {
        method: 'DELETE',
      }),
  };

  // Settings Resource
  settings = {
    get: () => this.request<UserSettings>('/settings/', 'settings'),
    update: (data: UserSettings) =>
      this.request<UserSettings>('/settings/', 'settings', {
        method: 'PUT',
        body: JSON.stringify(data),
      }),
  };
}
