import { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react'
import { useAuth0 } from '@auth0/auth0-react'
import { toast } from 'react-hot-toast'
import { useTasks as useTasksHook } from '../hooks/useTasks'
import { useCategories as useCategoriesHook } from '../hooks/useCategories'
import { useSettings as useSettingsHook } from '../hooks/useSettings'
import { useProfile } from '../hooks/useProfile'

const TaskContext = createContext()

/**
 * Global Task Context Provider (JSX)
 * Integrates the TypeScript logic layer with the existing JSX UI.
 */
export function TaskProvider({ children }) {
  const { isAuthenticated, getAccessTokenSilently } = useAuth0()
  
  // Use our specialized TypeScript hooks
  const profileHook = useProfile()
  const tasksHook = useTasksHook()
  const categoriesHook = useCategoriesHook()
  const settingsHook = useSettingsHook()

  const [backendResponse, setBackendResponse] = useState(null)

  // Initialization: Fetch all data once the profile is ready (Lazy Registration complete)
  useEffect(() => {
    if (profileHook.isReady) {
      tasksHook.fetchTasks()
      categoriesHook.fetchCategories()
      settingsHook.fetchSettings()
    }
  }, [profileHook.isReady])

  const refreshBackendStatus = useCallback(async () => {
    if (!isAuthenticated) return
    setBackendResponse('Syncing...')
    try {
      const token = await getAccessTokenSilently({
        authorizationParams: { audience: '/api/hello' }
      })
      const res = await fetch('http://localhost:8080/TaskManager-0.0.1-SNAPSHOT/api/hello', {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      const text = await res.text()
      setBackendResponse(text || 'Connected')
    } catch (e) {
      setBackendResponse('Offline (Click to retry)')
    }
  }, [isAuthenticated, getAccessTokenSilently])

  // Map hook actions to the context value expected by existing components
  const value = useMemo(() => ({
    // State
    tasks: tasksHook.tasks,
    categories: categoriesHook.categories,
    settings: settingsHook.settings,
    profile: profileHook.profile,
    isLoading: profileHook.isInitializing || tasksHook.isLoading || settingsHook.isLoading,
    isReady: profileHook.isReady,
    backendResponse,

    // Actions
    addTask: tasksHook.addTask,
    updateTask: tasksHook.updateTask,
    deleteTask: tasksHook.deleteTask,
    toggleTask: (id) => {
      const task = tasksHook.tasks.find(t => t.id === id)
      if (task) {
        return tasksHook.updateTask(id, { 
          status: task.status === 'COMPLETED' ? 'TODO' : 'COMPLETED' 
        })
      }
    },
    updateSettings: settingsHook.updateSettings,
    refreshBackendStatus,
    
    // Legacy support (stubs)
    clearAllData: () => toast.error('Bulk delete not implemented in backend yet'),
  }), [
    tasksHook, 
    categoriesHook, 
    settingsHook, 
    profileHook, 
    backendResponse, 
    refreshBackendStatus
  ])

  return (
    <TaskContext.Provider value={{ ...value }}>
      {children}
    </TaskContext.Provider>
  )
}

export function useTasks() {
  const context = useContext(TaskContext)
  if (!context) {
    throw new Error('useTasks must be used within a TaskProvider')
  }
  return context
}
