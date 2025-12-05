import React, { useState } from 'react';
import styled from 'styled-components';
import { useTheme } from '../contexts/ThemeContext';
import { useTask } from '../contexts/TaskContext';
import { Task, TaskStatus, TaskPriority } from '../types';
import TaskForm from './TaskForm';

const TaskItemContainer = styled.div<{ 
  theme: string; 
  isDragging?: boolean; 
  priority: TaskPriority;
  isDraggedOver?: boolean;
}>`
  background-color: ${props => props.theme === 'light' ? '#f9f9f9' : '#333333'};
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 0.75rem;
  cursor: pointer;
  transition: all 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  border-left: 4px solid ${props => {
    switch (props.priority) {
      case TaskPriority.HIGH:
        return '#f44336';
      case TaskPriority.MEDIUM:
        return '#ff9800';
      case TaskPriority.LOW:
        return '#4caf50';
      default:
        return props.theme === 'light' ? '#e0e0e0' : '#555555';
    }
  }};
  opacity: ${props => props.isDragging ? 0.6 : 1};
  transform: ${props => props.isDraggedOver ? 'translateY(-6px) scale(1.03)' : 'translateY(0)'};
  box-shadow: ${props => props.isDraggedOver 
    ? '0 12px 24px rgba(66, 133, 244, 0.25), 0 0 0 2px rgba(66, 133, 244, 0.3)' 
    : '0 2px 4px rgba(0, 0, 0, 0.1)'
  };
  border: ${props => props.isDraggedOver ? '2px solid rgba(66, 133, 244, 0.5)' : 'none'};

  &:hover {
    background-color: ${props => props.theme === 'light' ? '#f0f0f0' : '#3a3a3a'};
    transform: ${props => props.isDraggedOver ? 'translateY(-6px) scale(1.03)' : 'translateY(-2px)'};
  }
`;

const TaskHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 0.5rem;
`;

const TaskTitle = styled.h3<{ completed: boolean }>`
  margin: 0;
  font-size: 1rem;
  text-decoration: ${props => props.completed ? 'line-through' : 'none'};
  color: ${props => props.completed ? '#999' : 'inherit'};
`;

const TaskActions = styled.div`
  display: flex;
  gap: 0.5rem;
`;

const ActionButton = styled.button<{ theme: string }>`
  background: none;
  border: none;
  cursor: pointer;
  color: ${props => props.theme === 'light' ? '#666' : '#aaa'};
  font-size: 0.9rem;
  padding: 0.25rem;
  border-radius: 4px;

  &:hover {
    background-color: ${props => props.theme === 'light' ? '#e0e0e0' : '#555'};
  }
`;

const TaskDescription = styled.p<{ theme: string; completed: boolean }>`
  margin: 0.5rem 0;
  color: ${props => props.completed 
    ? (props.theme === 'light' ? '#999' : '#777')
    : (props.theme === 'light' ? '#666' : '#aaa')
  };
  font-size: 0.9rem;
  text-decoration: ${props => props.completed ? 'line-through' : 'none'};
`;

const TaskMeta = styled.div<{ theme: string }>`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.8rem;
  color: ${props => props.theme === 'light' ? '#666' : '#aaa'};
  margin-top: 0.5rem;
`;

const StatusBadge = styled.span<{ status: TaskStatus; theme: string }>`
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
  font-size: 0.7rem;
  font-weight: bold;
  text-transform: uppercase;
  background-color: ${props => {
    switch (props.status) {
      case TaskStatus.TODO:
        return props.theme === 'light' ? '#e3f2fd' : '#1a237e';
      case TaskStatus.IN_PROGRESS:
        return props.theme === 'light' ? '#fff8e1' : '#ff6f00';
      case TaskStatus.COMPLETED:
        return props.theme === 'light' ? '#e8f5e9' : '#1b5e20';
      default:
        return props.theme === 'light' ? '#f5f5f5' : '#424242';
    }
  }};
  color: ${props => {
    switch (props.status) {
      case TaskStatus.TODO:
        return props.theme === 'light' ? '#0d47a1' : '#bbdefb';
      case TaskStatus.IN_PROGRESS:
        return props.theme === 'light' ? '#ff6f00' : '#fff8e1';
      case TaskStatus.COMPLETED:
        return props.theme === 'light' ? '#1b5e20' : '#c8e6c9';
      default:
        return props.theme === 'light' ? '#212121' : '#f5f5f5';
    }
  }};
`;

const PriorityBadge = styled.span<{ priority: TaskPriority; theme: string }>`
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
  font-size: 0.7rem;
  font-weight: bold;
  text-transform: uppercase;
  background-color: ${props => {
    switch (props.priority) {
      case TaskPriority.HIGH:
        return props.theme === 'light' ? '#ffebee' : '#b71c1c';
      case TaskPriority.MEDIUM:
        return props.theme === 'light' ? '#fff3e0' : '#e65100';
      case TaskPriority.LOW:
        return props.theme === 'light' ? '#e8f5e9' : '#1b5e20';
      default:
        return props.theme === 'light' ? '#f5f5f5' : '#424242';
    }
  }};
  color: ${props => {
    switch (props.priority) {
      case TaskPriority.HIGH:
        return props.theme === 'light' ? '#b71c1c' : '#ffcdd2';
      case TaskPriority.MEDIUM:
        return props.theme === 'light' ? '#e65100' : '#ffe0b2';
      case TaskPriority.LOW:
        return props.theme === 'light' ? '#1b5e20' : '#c8e6c9';
      default:
        return props.theme === 'light' ? '#212121' : '#f5f5f5';
    }
  }};
`;

const TagContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
  margin-top: 0.5rem;
`;

const Tag = styled.span<{ theme: string }>`
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
  font-size: 0.7rem;
  background-color: ${props => props.theme === 'light' ? '#e0e0e0' : '#555'};
  color: ${props => props.theme === 'light' ? '#333' : '#fff'};
`;

interface TaskItemProps {
  task: Task;
  isDraggedOver?: boolean;
  onDragStart?: (task: Task) => void;
  onDragEnd?: () => void;
  onDragOver?: (e: React.DragEvent, taskId: string) => void;
  onDragEnter?: (e: React.DragEvent, taskId: string) => void;
  onDragLeave?: (e: React.DragEvent) => void;
  onDrop?: (e: React.DragEvent, taskId: string) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ 
  task, 
  isDraggedOver,
  onDragStart, 
  onDragEnd, 
  onDragOver, 
  onDragEnter, 
  onDragLeave, 
  onDrop 
}) => {
  const { theme } = useTheme();
  const { deleteTask, toggleTaskStatus, updateTask } = useTask();
  const [showEditForm, setShowEditForm] = useState(false);

  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', task.id); // 使用dataTransfer存储任务ID，而不是window对象
    onDragStart && onDragStart(task);
  };

  const handleDragEnd = () => {
    onDragEnd && onDragEnd();
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onDragOver && onDragOver(e, task.id);
  };

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onDragEnter && onDragEnter(e, task.id);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onDragLeave && onDragLeave(e);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onDrop && onDrop(e, task.id);
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('zh-CN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  const getPriorityLabel = (priority: TaskPriority) => {
    switch (priority) {
      case TaskPriority.HIGH:
        return '高';
      case TaskPriority.MEDIUM:
        return '中';
      case TaskPriority.LOW:
        return '低';
      default:
        return '';
    }
  };

  const getStatusLabel = (status: TaskStatus) => {
    switch (status) {
      case TaskStatus.TODO:
        return '待办';
      case TaskStatus.IN_PROGRESS:
        return '进行中';
      case TaskStatus.COMPLETED:
        return '已完成';
      default:
        return '';
    }
  };

  return (
    <>
      <TaskItemContainer
        theme={theme}
        priority={task.priority}
        isDraggedOver={isDraggedOver}
        draggable
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDragOver={handleDragOver}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <TaskHeader>
          <TaskTitle completed={task.status === TaskStatus.COMPLETED}>
            {task.title}
          </TaskTitle>
          <TaskActions>
            <ActionButton theme={theme} onClick={() => toggleTaskStatus(task.id)}>
              {task.status === TaskStatus.COMPLETED ? '↩️' : '✓'}
            </ActionButton>
            <ActionButton theme={theme} onClick={() => setShowEditForm(true)}>
              ✏️
            </ActionButton>
            <ActionButton theme={theme} onClick={() => deleteTask(task.id)}>
              🗑️
            </ActionButton>
          </TaskActions>
        </TaskHeader>

        {task.description && (
          <TaskDescription theme={theme} completed={task.status === TaskStatus.COMPLETED}>
            {task.description}
          </TaskDescription>
        )}

        <TaskMeta theme={theme}>
          <div>
            <StatusBadge status={task.status} theme={theme}>
              {getStatusLabel(task.status)}
            </StatusBadge>
            <span style={{ marginLeft: '0.5rem' }}>
              <PriorityBadge priority={task.priority} theme={theme}>
                {getPriorityLabel(task.priority)}
              </PriorityBadge>
            </span>
          </div>
          <div>
            创建于 {formatDate(task.createdAt)}
          </div>
        </TaskMeta>

        {task.tags.length > 0 && (
          <TagContainer>
            {task.tags.map(tag => (
              <Tag key={tag} theme={theme}>
                {tag}
              </Tag>
            ))}
          </TagContainer>
        )}

        {task.dueDate && (
          <TaskMeta theme={theme}>
            截止日期: {formatDate(task.dueDate)}
          </TaskMeta>
        )}
      </TaskItemContainer>

      {showEditForm && (
        <TaskForm
          task={task}
          onClose={() => setShowEditForm(false)}
          onSubmit={(taskData) => {
            updateTask(task.id, taskData);
            setShowEditForm(false);
          }}
        />
      )}
    </>
  );
};

export default TaskItem;
