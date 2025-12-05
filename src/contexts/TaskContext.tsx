import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Task, TaskFilter, TaskSortOption, TaskStatus, TaskPriority } from '../types';

// 定义任务上下文值的类型
interface TaskContextType {
  tasks: Task[];
  filteredTasks: Task[];
  tags: string[];
  isLoading: boolean;
  error: string | null;
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  toggleTaskStatus: (id: string) => void;
  reorderTasks: (tasks: Task[]) => void;
  filter: TaskFilter;
  setFilter: (filter: Partial<TaskFilter>) => void;
  clearFilter: () => void;
  sortOption: TaskSortOption;
  setSortOption: (sort: TaskSortOption) => void;
  importTasks: (tasks: Task[]) => void;
  exportTasks: () => string;
  clearError: () => void;
}

// 创建任务上下文
const TaskContext = createContext<TaskContextType | undefined>(undefined);

// 创建任务提供者组件
export const TaskProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // 从本地存储加载任务
  const loadTasksFromStorage = (): Task[] => {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      try {
        const parsedTasks = JSON.parse(savedTasks);
        // 转换日期字符串为Date对象
        return parsedTasks.map((task: any) => ({
          ...task,
          createdAt: new Date(task.createdAt),
          updatedAt: new Date(task.updatedAt),
          dueDate: task.dueDate ? new Date(task.dueDate) : undefined
        }));
      } catch (error) {
        console.error('Error parsing tasks from localStorage:', error);
        throw new Error('加载任务失败，请检查本地存储数据');
      }
    }
    return [];
  };

  // 保存任务到本地存储
  const saveTasks = (tasksToSave: Task[]): void => {
    try {
      // 将Date对象转换为ISO字符串
      const tasksForStorage = tasksToSave.map(task => ({
        ...task,
        createdAt: task.createdAt.toISOString(),
        updatedAt: task.updatedAt.toISOString(),
        dueDate: task.dueDate ? task.dueDate.toISOString() : undefined
      }));
      localStorage.setItem('tasks', JSON.stringify(tasksForStorage));
    } catch (error) {
      console.error('Error saving tasks to localStorage:', error);
      throw new Error('保存任务失败，请检查浏览器存储权限');
    }
  };

  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // 初始化加载数据
  useEffect(() => {
    try {
      const loadedTasks = loadTasksFromStorage();
      setTasks(loadedTasks);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : '未知错误');
    } finally {
      setIsLoading(false);
    }
  }, []);
  const [filter, setFilterState] = useState<TaskFilter>({});
  const [sortOption, setSortOptionState] = useState<TaskSortOption>({
    field: 'createdAt',
    direction: 'desc'
  });

  // 保存任务到本地存储
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  // 获取所有标签
  const tags = Array.from(new Set(tasks.flatMap(task => task.tags)));

  // 清除错误
  const clearError = () => {
    setError(null);
  };

  // 添加任务
  const addTask = (taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      const newTask: Task = {
        ...taskData,
        id: Date.now().toString(),
        createdAt: new Date(),
        updatedAt: new Date()
      };
      setTasks(prevTasks => [...prevTasks, newTask]);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : '添加任务失败');
    }
  };

  // 更新任务
  const updateTask = (id: string, updates: Partial<Task>) => {
    setTasks(prevTasks => 
      prevTasks.map(task => 
        task.id === id 
          ? { ...task, ...updates, updatedAt: new Date() }
          : task
      )
    );
  };

  // 重新排序任务
  const reorderTasks = (tasks: Task[]) => {
    setTasks(tasks);
    // 保存到本地存储
    try {
      saveTasks(tasks);
    } catch (err) {
      console.error('Error saving reordered tasks:', err);
    }
  };

  // 删除任务
  const deleteTask = (id: string) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
  };

  // 切换任务状态
  const toggleTaskStatus = (id: string) => {
    setTasks(prevTasks =>
      prevTasks.map(task => {
        if (task.id === id) {
          let newStatus: TaskStatus;
          switch (task.status) {
            case TaskStatus.TODO:
              newStatus = TaskStatus.IN_PROGRESS;
              break;
            case TaskStatus.IN_PROGRESS:
              newStatus = TaskStatus.COMPLETED;
              break;
            case TaskStatus.COMPLETED:
              newStatus = TaskStatus.TODO;
              break;
            default:
              newStatus = TaskStatus.TODO;
          }
          return { ...task, status: newStatus, updatedAt: new Date() };
        }
        return task;
      })
    );
  };
  // 设置筛选条件
  const setFilter = (newFilter: Partial<TaskFilter>) => {
    setFilterState(prev => ({ ...prev, ...newFilter }));
  };

  // 清除筛选条件
  const clearFilter = () => {
    setFilterState({});
  };

  // 设置排序选项
  const setSortOption = (newSortOption: TaskSortOption) => {
    setSortOptionState(newSortOption);
  };

  // 导入任务
  const importTasks = (importedTasks: Task[]) => {
    // 转换日期字符串为Date对象
    const processedTasks = importedTasks.map(task => ({
      ...task,
      createdAt: new Date(task.createdAt),
      updatedAt: new Date(task.updatedAt),
      dueDate: task.dueDate ? new Date(task.dueDate) : undefined
    }));
    setTasks(processedTasks);
  };

  // 导出任务
  const exportTasks = (): string => {
    // 创建任务副本并确保日期被正确序列化
    const tasksToExport = tasks.map(task => ({
      ...task,
      createdAt: task.createdAt.toISOString(),
      updatedAt: task.updatedAt.toISOString(),
      dueDate: task.dueDate ? task.dueDate.toISOString() : undefined
    }));
    return JSON.stringify(tasksToExport, null, 2);
  };

  // 根据筛选条件过滤任务
  const filterTasks = (tasks: Task[], filter: TaskFilter): Task[] => {
    return tasks.filter(task => {
      // 按状态筛选
      if (filter.status && task.status !== filter.status) {
        return false;
      }

      // 按优先级筛选
      if (filter.priority && task.priority !== filter.priority) {
        return false;
      }

      // 按标签筛选
      if (filter.tags && filter.tags.length > 0) {
        if (!filter.tags.some(tag => task.tags.includes(tag))) {
          return false;
        }
      }

      // 按搜索词筛选
      if (filter.searchTerm) {
        const searchLower = filter.searchTerm.toLowerCase();
        const titleMatch = task.title.toLowerCase().includes(searchLower);
        const descriptionMatch = task.description 
          ? task.description.toLowerCase().includes(searchLower)
          : false;
        const tagsMatch = task.tags.some(tag => 
          tag.toLowerCase().includes(searchLower)
        );

        if (!titleMatch && !descriptionMatch && !tagsMatch) {
          return false;
        }
      }

      return true;
    });
  };

  // 根据排序选项排序任务
  const sortTasks = (tasks: Task[], sortOption: TaskSortOption): Task[] => {
    return [...tasks].sort((a, b) => {
      let aValue: any;
      let bValue: any;

      switch (sortOption.field) {
        case 'createdAt':
          aValue = a.createdAt.getTime();
          bValue = b.createdAt.getTime();
          break;
        case 'updatedAt':
          aValue = a.updatedAt.getTime();
          bValue = b.updatedAt.getTime();
          break;
        case 'priority':
          const priorityOrder = {
            [TaskPriority.LOW]: 1,
            [TaskPriority.MEDIUM]: 2,
            [TaskPriority.HIGH]: 3
          };
          aValue = priorityOrder[a.priority];
          bValue = priorityOrder[b.priority];
          break;
        case 'dueDate':
          aValue = a.dueDate ? a.dueDate.getTime() : Infinity;
          bValue = b.dueDate ? b.dueDate.getTime() : Infinity;
          break;
        default:
          return 0;
      }

      if (sortOption.direction === 'asc') {
        return aValue > bValue ? 1 : aValue < bValue ? -1 : 0;
      } else {
        return aValue < bValue ? 1 : aValue > bValue ? -1 : 0;
      }
    });
  };

  // 应用筛选和排序
  const filteredTasks = sortTasks(filterTasks(tasks, filter), sortOption);

  return (
    <TaskContext.Provider value={{
      tasks,
      filteredTasks,
      tags,
      isLoading,
      error,
      addTask,
      updateTask,
      deleteTask,
      toggleTaskStatus,
      reorderTasks,
      filter,
      setFilter,
      clearFilter,
      sortOption,
      setSortOption,
      importTasks,
      exportTasks,
      clearError
    }}>
      {children}
    </TaskContext.Provider>
  );
};

// 创建自定义Hook来使用任务上下文
export const useTask = () => {
  const context = useContext(TaskContext);
  if (context === undefined) {
    throw new Error('useTask must be used within a TaskProvider');
  }
  return context;
};
