import React from 'react';
import styled from 'styled-components';
import { useTheme } from '../contexts/ThemeContext';
import { useTask } from '../contexts/TaskContext';
import { TaskFilter, TaskSortOption, TaskStatus, TaskPriority } from '../types';

const PanelContainer = styled.div<{ theme: string }>`
  background-color: ${props => props.theme === 'light' ? '#f5f5f5' : '#333333'};
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 1rem;
`;

const PanelTitle = styled.h3`
  margin-top: 0;
  margin-bottom: 1rem;
  font-size: 1rem;
`;

const FilterSection = styled.div`
  margin-bottom: 1rem;
`;

const SectionTitle = styled.h4`
  margin: 0 0 0.5rem 0;
  font-size: 0.9rem;
`;

const OptionsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

const OptionButton = styled.button<{ theme: string; active?: boolean }>`
  padding: 0.4rem 0.8rem;
  border: 1px solid ${props => props.theme === 'light' ? '#ddd' : '#555'};
  border-radius: 4px;
  background-color: ${props => props.active 
    ? (props.theme === 'light' ? '#e0e0e0' : '#555555')
    : 'transparent'
  };
  color: ${props => props.theme === 'light' ? '#333' : '#fff'};
  cursor: pointer;

  &:hover {
    background-color: ${props => props.theme === 'light' ? '#f0f0f0' : '#444444'};
  }
`;

const SortContainer = styled.div`
  display: flex;
  gap: 0.5rem;
  align-items: center;
  margin-bottom: 1rem;
`;

const SortSelect = styled.select<{ theme: string }>`
  padding: 0.4rem 0.8rem;
  border: 1px solid ${props => props.theme === 'light' ? '#ddd' : '#555'};
  border-radius: 4px;
  background-color: ${props => props.theme === 'light' ? '#fff' : '#444'};
  color: ${props => props.theme === 'light' ? '#333' : '#fff'};
`;

const DirectionButton = styled.button<{ theme: string }>`
  padding: 0.4rem 0.8rem;
  border: 1px solid ${props => props.theme === 'light' ? '#ddd' : '#555'};
  border-radius: 4px;
  background-color: ${props => props.theme === 'light' ? '#fff' : '#444'};
  color: ${props => props.theme === 'light' ? '#333' : '#fff'};
  cursor: pointer;

  &:hover {
    background-color: ${props => props.theme === 'light' ? '#f0f0f0' : '#555'};
  }
`;

const ClearButton = styled.button<{ theme: string }>`
  padding: 0.4rem 0.8rem;
  border: 1px solid ${props => props.theme === 'light' ? '#ddd' : '#555'};
  border-radius: 4px;
  background-color: ${props => props.theme === 'light' ? '#fff' : '#444'};
  color: ${props => props.theme === 'light' ? '#333' : '#fff'};
  cursor: pointer;

  &:hover {
    background-color: ${props => props.theme === 'light' ? '#f0f0f0' : '#555'};
  }
`;

interface FilterSortPanelProps {
  filter: TaskFilter;
  setFilter: (filter: Partial<TaskFilter>) => void;
  sortOption: TaskSortOption;
  setSortOption: (sort: TaskSortOption) => void;
  clearFilter: () => void;
}

const FilterSortPanel: React.FC<FilterSortPanelProps> = ({
  filter,
  setFilter,
  sortOption,
  setSortOption,
  clearFilter
}) => {
  const { theme } = useTheme();
  const { tags } = useTask();

  const handleStatusFilter = (status: TaskStatus | undefined) => {
    setFilter({ status });
  };

  const handlePriorityFilter = (priority: TaskPriority | undefined) => {
    setFilter({ priority });
  };

  const handleTagFilter = (tag: string) => {
    const currentTags = filter.tags || [];
    const newTags = currentTags.includes(tag)
      ? currentTags.filter(t => t !== tag)
      : [...currentTags, tag];

    setFilter({ tags: newTags.length > 0 ? newTags : undefined });
  };

  const handleSortFieldChange = (field: TaskSortOption['field']) => {
    setSortOption({ ...sortOption, field });
  };

  const toggleSortDirection = () => {
    setSortOption({
      ...sortOption,
      direction: sortOption.direction === 'asc' ? 'desc' : 'asc'
    });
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

  return (
    <PanelContainer theme={theme}>
      <PanelTitle>筛选与排序</PanelTitle>

      <FilterSection>
        <SectionTitle>状态</SectionTitle>
        <OptionsContainer>
          <OptionButton
            theme={theme}
            active={!filter.status}
            onClick={() => handleStatusFilter(undefined)}
          >
            全部
          </OptionButton>
          {Object.values(TaskStatus).map(status => (
            <OptionButton
              key={status}
              theme={theme}
              active={filter.status === status}
              onClick={() => handleStatusFilter(status)}
            >
              {getStatusLabel(status)}
            </OptionButton>
          ))}
        </OptionsContainer>
      </FilterSection>

      <FilterSection>
        <SectionTitle>优先级</SectionTitle>
        <OptionsContainer>
          <OptionButton
            theme={theme}
            active={!filter.priority}
            onClick={() => handlePriorityFilter(undefined)}
          >
            全部
          </OptionButton>
          {Object.values(TaskPriority).map(priority => (
            <OptionButton
              key={priority}
              theme={theme}
              active={filter.priority === priority}
              onClick={() => handlePriorityFilter(priority)}
            >
              {getPriorityLabel(priority)}
            </OptionButton>
          ))}
        </OptionsContainer>
      </FilterSection>

      {tags.length > 0 && (
        <FilterSection>
          <SectionTitle>标签</SectionTitle>
          <OptionsContainer>
            {tags.map(tag => (
              <OptionButton
                key={tag}
                theme={theme}
                active={filter.tags?.includes(tag)}
                onClick={() => handleTagFilter(tag)}
              >
                {tag}
              </OptionButton>
            ))}
          </OptionsContainer>
        </FilterSection>
      )}

      <FilterSection>
        <SectionTitle>排序</SectionTitle>
        <SortContainer>
          <SortSelect
            theme={theme}
            value={sortOption.field}
            onChange={(e) => handleSortFieldChange(e.target.value as TaskSortOption['field'])}
          >
            <option value="createdAt">创建时间</option>
            <option value="updatedAt">更新时间</option>
            <option value="priority">优先级</option>
            <option value="dueDate">截止日期</option>
          </SortSelect>
          <DirectionButton theme={theme} onClick={toggleSortDirection}>
            {sortOption.direction === 'asc' ? '↑' : '↓'}
          </DirectionButton>
        </SortContainer>
      </FilterSection>

      <ClearButton theme={theme} onClick={clearFilter}>
        清除所有筛选
      </ClearButton>
    </PanelContainer>
  );
};

export default FilterSortPanel;
