import React, { useState } from 'react';
import styled from 'styled-components';
import { useTheme } from '../contexts/ThemeContext';
import { useTask } from '../contexts/TaskContext';
import { Task, TaskStatus, TaskPriority } from '../types';

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const FormContainer = styled.div<{ theme: string }>`
  background-color: ${props => props.theme === 'light' ? '#ffffff' : '#444444'};
  color: ${props => props.theme === 'light' ? '#333333' : '#ffffff'};
  padding: 2rem;
  border-radius: 8px;
  width: 90%;
  max-width: 500px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  max-height: 90vh;
  overflow-y: auto;
`;

const Title = styled.h2`
  margin-top: 0;
  text-align: center;
`;

const FormGroup = styled.div`
  margin-bottom: 1rem;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  font-weight: bold;
`;

const Input = styled.input<{ theme: string }>`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid ${props => props.theme === 'light' ? '#ddd' : '#666'};
  border-radius: 4px;
  background-color: ${props => props.theme === 'light' ? '#fff' : '#555'};
  color: ${props => props.theme === 'light' ? '#333' : '#fff'};

  &:focus {
    outline: none;
    border-color: #4285f4;
  }
`;

const TextArea = styled.textarea<{ theme: string }>`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid ${props => props.theme === 'light' ? '#ddd' : '#666'};
  border-radius: 4px;
  background-color: ${props => props.theme === 'light' ? '#fff' : '#555'};
  color: ${props => props.theme === 'light' ? '#333' : '#fff'};
  min-height: 100px;
  resize: vertical;

  &:focus {
    outline: none;
    border-color: #4285f4;
  }
`;

const Select = styled.select<{ theme: string }>`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid ${props => props.theme === 'light' ? '#ddd' : '#666'};
  border-radius: 4px;
  background-color: ${props => props.theme === 'light' ? '#fff' : '#555'};
  color: ${props => props.theme === 'light' ? '#333' : '#fff'};

  &:focus {
    outline: none;
    border-color: #4285f4;
  }
`;

const TagInputContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.5rem;
`;

const Tag = styled.span<{ theme: string }>`
  display: flex;
  align-items: center;
  background-color: ${props => props.theme === 'light' ? '#e0e0e0' : '#555'};
  color: ${props => props.theme === 'light' ? '#333' : '#fff'};
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 0.8rem;
`;

const TagRemoveButton = styled.button`
  background: none;
  border: none;
  margin-left: 0.25rem;
  cursor: pointer;
  color: inherit;
`;

const ButtonGroup = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: 1.5rem;
`;

const Button = styled.button<{ theme: string; primary?: boolean }>`
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  background-color: ${props => 
    props.primary 
      ? (props.theme === 'light' ? '#4285f4' : '#5a95f5')
      : (props.theme === 'light' ? '#f0f0f0' : '#666')
  };
  color: ${props => 
    props.primary 
      ? 'white'
      : (props.theme === 'light' ? '#333' : '#fff')
  };

  &:hover {
    background-color: ${props => 
      props.primary 
        ? (props.theme === 'light' ? '#3367d6' : '#4a85e5')
        : (props.theme === 'light' ? '#e0e0e0' : '#777')
    };
  }
`;

const ErrorMessage = styled.p`
  color: #f44336;
  margin: 0.5rem 0;
`;

interface TaskFormProps {
  task?: Task;
  onClose: () => void;
  onSubmit: (taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => void;
}

const TaskForm: React.FC<TaskFormProps> = ({ task, onClose, onSubmit }) => {
  const { theme } = useTheme();
  const { tags: availableTags } = useTask();

  const [formData, setFormData] = useState({
    title: task?.title || '',
    description: task?.description || '',
    status: task?.status || TaskStatus.TODO,
    priority: task?.priority || TaskPriority.MEDIUM,
    tags: [...(task?.tags || [])],
    dueDate: task?.dueDate ? task.dueDate.toISOString().split('T')[0] : ''
  });

  const [tagInput, setTagInput] = useState('');
  const [error, setError] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddTag = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault();
      if (!formData.tags.includes(tagInput.trim())) {
        setFormData(prev => ({
          ...prev,
          tags: [...prev.tags, tagInput.trim()]
        }));
      }
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      setError('请输入任务标题');
      return;
    }

    const taskData = {
      title: formData.title.trim(),
      description: formData.description.trim(),
      status: formData.status,
      priority: formData.priority,
      tags: formData.tags,
      dueDate: formData.dueDate ? new Date(formData.dueDate) : undefined
    };

    onSubmit(taskData);
  };

  return (
    <Overlay onClick={onClose}>
      <FormContainer theme={theme} onClick={(e) => e.stopPropagation()}>
        <Title>{task ? '编辑任务' : '添加新任务'}</Title>
        <form onSubmit={handleSubmit}>
          <FormGroup>
            <Label htmlFor="title">标题 *</Label>
            <Input
              id="title"
              name="title"
              type="text"
              theme={theme}
              value={formData.title}
              onChange={handleInputChange}
              placeholder="输入任务标题"
            />
          </FormGroup>

          <FormGroup>
            <Label htmlFor="description">描述</Label>
            <TextArea
              id="description"
              name="description"
              theme={theme}
              value={formData.description}
              onChange={handleInputChange}
              placeholder="输入任务描述（可选）"
            />
          </FormGroup>

          <FormGroup>
            <Label htmlFor="status">状态</Label>
            <Select
              id="status"
              name="status"
              theme={theme}
              value={formData.status}
              onChange={handleInputChange}
            >
              <option value={TaskStatus.TODO}>待办</option>
              <option value={TaskStatus.IN_PROGRESS}>进行中</option>
              <option value={TaskStatus.COMPLETED}>已完成</option>
            </Select>
          </FormGroup>

          <FormGroup>
            <Label htmlFor="priority">优先级</Label>
            <Select
              id="priority"
              name="priority"
              theme={theme}
              value={formData.priority}
              onChange={handleInputChange}
            >
              <option value={TaskPriority.LOW}>低</option>
              <option value={TaskPriority.MEDIUM}>中</option>
              <option value={TaskPriority.HIGH}>高</option>
            </Select>
          </FormGroup>

          <FormGroup>
            <Label htmlFor="dueDate">截止日期</Label>
            <Input
              id="dueDate"
              name="dueDate"
              type="date"
              theme={theme}
              value={formData.dueDate}
              onChange={handleInputChange}
            />
          </FormGroup>

          <FormGroup>
            <Label htmlFor="tags">标签</Label>
            <Input
              id="tags"
              type="text"
              theme={theme}
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={handleAddTag}
              placeholder="输入标签并按回车添加"
            />
            {availableTags.length > 0 && (
              <p style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>
                可用标签: {availableTags.join(', ')}
              </p>
            )}
            <TagInputContainer>
              {formData.tags.map(tag => (
                <Tag key={tag} theme={theme}>
                  {tag}
                  <TagRemoveButton onClick={() => handleRemoveTag(tag)}>
                    ×
                  </TagRemoveButton>
                </Tag>
              ))}
            </TagInputContainer>
          </FormGroup>

          {error && <ErrorMessage>{error}</ErrorMessage>}

          <ButtonGroup>
            <Button theme={theme} type="button" onClick={onClose}>
              取消
            </Button>
            <Button theme={theme} primary type="submit">
              {task ? '更新' : '添加'}
            </Button>
          </ButtonGroup>
        </form>
      </FormContainer>
    </Overlay>
  );
};

export default TaskForm;
