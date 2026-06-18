import { useState, useCallback } from 'react';
import { useApi } from './useApi';
import { Task, CreateTaskRequest } from '../types/api';

/**
 * Hook for managing tasks with the backend API.
 */
export function useTasks() {
  const api = useApi();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const fetchTasks = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await api.tasks.getAll();
      setTasks(data);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to fetch tasks'));
    } finally {
      setIsLoading(false);
    }
  }, [api]);

  const addTask = async (task: CreateTaskRequest) => {
    setIsLoading(true);
    try {
      const newTask = await api.tasks.create(task);
      setTasks(prev => [newTask, ...prev]);
      return newTask;
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Failed to add task');
      setError(error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const updateTask = async (id: string, updates: Partial<CreateTaskRequest>) => {
    try {
      const updatedTask = await api.tasks.update(id, updates);
      setTasks(prev => prev.map(t => t.id === id ? updatedTask : t));
      return updatedTask;
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Failed to update task');
      setError(error);
      throw error;
    }
  };

  const deleteTask = async (id: string) => {
    try {
      await api.tasks.delete(id);
      setTasks(prev => prev.filter(t => t.id !== id));
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Failed to delete task');
      setError(error);
      throw error;
    }
  };

  return {
    tasks,
    isLoading,
    error,
    fetchTasks,
    addTask,
    updateTask,
    deleteTask,
  };
}
