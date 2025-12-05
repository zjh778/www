import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import { useTheme } from '../contexts/ThemeContext';
import { useTask } from '../contexts/TaskContext';
import { Task } from '../types';
import TaskItem from './TaskItem';
import TaskForm from './TaskForm';
import SearchBar from './SearchBar';
import FilterSortPanel from './FilterSortPanel';
import ImportExportPanel from './ImportExportPanel';
import LoadingSpinner from './LoadingSpinner';
import ErrorMessage from './ErrorMessage';

const TaskListContainer = styled.div<{ theme: string }>`
  background-color: ${props => props.theme === 'light' ? '#ffffff' : '#444444'};
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 1rem;

  @media (max-width: 768px) {
    padding: 1rem;
    border-radius: 0;
    box-shadow: none;
    margin-bottom: 0.5rem;
  }

  @media (max-width: 480px) {
    padding: 0.8rem;
  }
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
  gap: 1rem;

  @media (max-width: 768px) {
    margin-bottom: 1rem;
    flex-direction: column;
    align-items: flex-start;
  }

  @media (max-width: 480px) {
    margin-bottom: 0.8rem;
  }
`;

const Title = styled.h2<{ theme: string }>`
  margin: 0;
  font-size: 1.5rem;
  color: ${props => props.theme === 'light' ? '#333333' : '#ffffff'};

  @media (max-width: 768px) {
    font-size: 1.3rem;
  }

  @media (max-width: 480px) {
    font-size: 1.2rem;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;

  @media (max-width: 480px) {
    width: 100%;
    justify-content: space-between;
  }
`;

const Button = styled.button<{ theme: string; variant?: 'primary' | 'secondary' }>`
  background-color: ${props => {
    if (props.variant === 'secondary') {
      return props.theme === 'light' ? '#f0f0f0' : '#555555';
    }
    return props.theme === 'light' ? '#4285f4' : '#5a95f5';
  }};
  color: ${props => props.variant === 'secondary' 
    ? (props.theme === 'light' ? '#333333' : '#ffffff')
    : '#ffffff'
  };
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.2s;
  font-size: 0.9rem;

  &:hover {
    background-color: ${props => {
      if (props.variant === 'secondary') {
        return props.theme === 'light' ? '#e0e0e0' : '#666666';
      }
      return props.theme === 'light' ? '#3367d6' : '#4a85e5';
    }};
  }

  @media (max-width: 480px) {
    flex: 1;
    padding: 0.6rem 0.8rem;
    font-size: 0.85rem;
    text-align: center;
  }
`;

const EmptyState = styled.div<{ theme: string }>`
  text-align: center;
  padding: 2rem;
  color: ${props => props.theme === 'light' ? '#666666' : '#aaaaaa'};
`;

const TaskCount = styled.span<{ theme: string }>`
  color: ${props => props.theme === 'light' ? '#666666' : '#aaaaaa'};
  font-size: 0.9rem;
  margin-left: 1rem;

  @media (max-width: 480px) {
    display: block;
    margin-left: 0;
    margin-top: 0.3rem;
    font-size: 0.8rem;
  }
`;

const DragIndicator = styled.div<{ position: 'before' | 'after'; theme: string }>`
  height: 8px;
  background: linear-gradient(90deg, rgba(66,133,244,0) 0%, rgba(66,133,244,1) 10%, rgba(66,133,244,1) 90%, rgba(66,133,244,0) 100%);
  margin: ${props => props.position === 'before' ? '-12px 0 8px 0' : '8px 0 -12px 0'};
  border-radius: 4px;
  box-shadow: 0 4px 8px rgba(66,133,244,0.4), 0 0 0 1px rgba(66,133,244,0.3);
  animation: pulse 1s infinite ease-in-out;
  width: 100%;
  position: relative;
  z-index: 10;

  @keyframes pulse {
    0% {
      opacity: 0.8;
      transform: scaleX(0.95);
    }
    50% {
      opacity: 1;
      transform: scaleX(1);
    }
    100% {
      opacity: 0.8;
      transform: scaleX(0.95);
    }
  }
`;
const TaskList: React.FC = () => {
  const { theme } = useTheme();
  const {
    filteredTasks,
    tasks,
    isLoading,
    error,
    addTask,
    filter,
    setFilter,
    clearFilter,
    sortOption,
    setSortOption,
    importTasks,
    exportTasks,
    reorderTasks,
    clearError
  } = useTask();
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const [showImportExport, setShowImportExport] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [draggedOverTaskId, setDraggedOverTaskId] = useState<string | null>(null);
  const [insertPosition, setInsertPosition] = useState<'before' | 'after' | null>(null);
  const dragCounter = useRef(0);

  // 键盘快捷键
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl+K 打开搜索
      if (e.ctrlKey && e.key === 'k') {
        e.preventDefault();
        const searchInput = document.getElementById('task-search');
        if (searchInput) {
          searchInput.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // 处理拖拽开始
  const handleDragStart = (task: Task) => {
    setIsDragging(true);
    // 存储被拖拽任务的ID到dataTransfer中
    if (typeof window !== 'undefined') {
      (window as any).draggedTaskId = task.id;
    }
  };

  // 处理拖拽结束
  const handleDragEnd = () => {
    setIsDragging(false);
    setDraggedOverTaskId(null);
    // 清除dataTransfer中的数据
    if (typeof window !== 'undefined') {
      (window as any).draggedTaskId = null;
    }
  };

  // 处理任务拖拽悬停
  const handleTaskDragOver = (e: React.DragEvent, taskId: string) => {
    e.preventDefault();
    e.stopPropagation();
    e.dataTransfer.dropEffect = 'move';

    // 获取鼠标在目标元素中的相对位置
    const rect = e.currentTarget.getBoundingClientRect();
    const dropY = e.clientY - rect.top;
    const dropHeight = rect.height;

    // 根据鼠标位置决定是插入到前面还是后面
    const isInsertingAfter = dropY > dropHeight / 2;

    if (draggedOverTaskId !== taskId) {
      setDraggedOverTaskId(taskId);
    }

    // 更新插入位置状态
    setInsertPosition(isInsertingAfter ? 'after' : 'before');
  };

  // 处理任务拖拽进入
  const handleTaskDragEnter = (e: React.DragEvent, taskId: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (draggedOverTaskId !== taskId) {
      setDraggedOverTaskId(taskId);
    }
  };

  // 处理任务拖拽离开
  const handleTaskDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // 只有当鼠标真正离开元素时才清除高亮
    if (e.currentTarget.contains(e.relatedTarget as Node)) {
      return;
    }
    setDraggedOverTaskId(null);
    setInsertPosition(null);
  };

  // 处理任务放置
  const handleTaskDrop = (e: React.DragEvent, targetTaskId: string) => {
    e.preventDefault();
    e.stopPropagation();

    // 获取被拖拽任务的ID
    const draggedTaskId = e.dataTransfer.getData('text/plain') || (window as any).draggedTaskId;

    if (draggedTaskId && draggedTaskId !== targetTaskId) {
      // 获取鼠标在目标元素中的相对位置
      const rect = e.currentTarget.getBoundingClientRect();
      const dropY = e.clientY - rect.top;
      const dropHeight = rect.height;

      // 创建原始任务列表的副本
      const allTasks = [...tasks];
      const draggedTaskIndex = allTasks.findIndex(task => task.id === draggedTaskId);
      const targetTaskIndex = allTasks.findIndex(task => task.id === targetTaskId);

      if (draggedTaskIndex !== -1 && targetTaskIndex !== -1) {
        // 获取被拖拽的任务
        const [draggedTask] = allTasks.splice(draggedTaskIndex, 1);

        // 重新计算目标索引（因为删除操作改变了索引）
        let newTargetIndex = allTasks.findIndex(task => task.id === targetTaskId);

        // 根据鼠标位置决定插入位置
        if (dropY < dropHeight / 2) {
          // 鼠标在元素上半部分，插入到目标位置前面
          // 不需要调整索引，因为已经删除了被拖拽的任务
        } else {
          // 鼠标在元素下半部分，插入到目标位置后面
          newTargetIndex += 1;
        }

        // 确保索引在有效范围内
        newTargetIndex = Math.max(0, Math.min(newTargetIndex, allTasks.length));

        // 在目标位置插入被拖拽的任务
        allTasks.splice(newTargetIndex, 0, draggedTask);

        // 更新任务列表
        reorderTasks(allTasks);

        // 强制重新渲染
        setTimeout(() => {
          window.dispatchEvent(new Event('storage'));
        }, 0);
      }
    }

    setDraggedOverTaskId(null);
    setInsertPosition(null);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounter.current++;
    if (e.dataTransfer.items && e.dataTransfer.items.length > 0) {
      setIsDragging(true);
    }
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounter.current--;
    if (dragCounter.current === 0) {
      setIsDragging(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    dragCounter.current = 0;

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      const reader = new FileReader();

      reader.onload = (event) => {
        try {
          const importedTasks = JSON.parse(event.target?.result as string);
          importTasks(importedTasks);
        } catch (error) {
          console.error('Error importing tasks:', error);
          alert('导入任务失败，请确保文件格式正确');
        }
      };

      reader.readAsText(file);
    }
  };

  return (
    <TaskListContainer 
      theme={theme}
      onDragOver={handleDragOver}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <Header>
        <Title>
          任务列表
          <TaskCount theme={theme}>
            ({filteredTasks.length} 个任务)
          </TaskCount>
        </Title>
        <ButtonGroup>
          <Button theme={theme} onClick={() => setShowTaskForm(true)}>
            添加任务
          </Button>
          <Button theme={theme} variant="secondary" onClick={() => setShowFilterPanel(!showFilterPanel)}>
            筛选与排序
          </Button>
          <Button theme={theme} variant="secondary" onClick={() => setShowImportExport(!showImportExport)}>
            导入/导出
          </Button>
        </ButtonGroup>
      </Header>

      <SearchBar />

      {error && (
        <ErrorMessage 
          message={error} 
          onClose={clearError} 
        />
      )}

      {isLoading ? (
        <LoadingSpinner />
      ) : (
        <>
          {showFilterPanel && (
            <FilterSortPanel
              filter={filter}
              setFilter={setFilter}
              sortOption={sortOption}
              setSortOption={setSortOption}
              clearFilter={clearFilter}
            />
          )}

          {showImportExport && (
            <ImportExportPanel
              exportTasks={exportTasks}
              importTasks={importTasks}
            />
          )}

      {isDragging && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.1)',
          zIndex: 1000,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          pointerEvents: 'none'
        }}>
          <div style={{
            padding: '2rem',
            backgroundColor: theme === 'light' ? '#ffffff' : '#444444',
            borderRadius: '8px',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
            pointerEvents: 'auto'
          }}>
            <p>拖放文件到此处导入任务</p>
          </div>
        </div>
      )}

      {filteredTasks.length === 0 ? (
        <EmptyState theme={theme}>
          <p>没有找到任务</p>
          <p>尝试调整筛选条件或添加新任务</p>
        </EmptyState>
      ) : (
        filteredTasks.map(task => {
          const isDraggedOver = draggedOverTaskId === task.id;
          return (
            <React.Fragment key={task.id}>
              {isDraggedOver && insertPosition === 'before' && (
                <DragIndicator position="before" theme={theme} />
              )}
              <TaskItem
                task={task}
                isDraggedOver={isDraggedOver}
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
                onDragOver={handleTaskDragOver}
                onDragEnter={handleTaskDragEnter}
                onDragLeave={handleTaskDragLeave}
                onDrop={handleTaskDrop}
              />
              {isDraggedOver && insertPosition === 'after' && (
                <DragIndicator position="after" theme={theme} />
              )}
            </React.Fragment>
          );
        })
      )}
        </>
      )}

      {showTaskForm && (
        <TaskForm
          onClose={() => setShowTaskForm(false)}
          onSubmit={(taskData) => {
            addTask(taskData);
            setShowTaskForm(false);
          }}
        />
      )}
    </TaskListContainer>
  );
};

export default TaskList;
