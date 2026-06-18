import { useState, useCallback } from 'react';
import { useApi } from './useApi';
import { Category, CreateCategoryRequest } from '../types/api';

/**
 * Hook for managing categories with the backend API.
 */
export function useCategories() {
  const api = useApi();
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const fetchCategories = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await api.categories.getAll();
      setCategories(data);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to fetch categories'));
    } finally {
      setIsLoading(false);
    }
  }, [api]);

  const addCategory = async (category: CreateCategoryRequest) => {
    try {
      const newCategory = await api.categories.create(category);
      setCategories(prev => [...prev, newCategory]);
      return newCategory;
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Failed to add category');
      setError(error);
      throw error;
    }
  };

  const deleteCategory = async (id: number) => {
    try {
      await api.categories.delete(id);
      setCategories(prev => prev.filter(c => c.id !== id));
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Failed to delete category');
      setError(error);
      throw error;
    }
  };

  return {
    categories,
    isLoading,
    error,
    fetchCategories,
    addCategory,
    deleteCategory,
  };
}
