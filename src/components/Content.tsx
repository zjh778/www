import React from 'react';
import styled from 'styled-components';
import { useTheme } from '../contexts/ThemeContext';
import { useUser } from '../contexts/UserContext';
import TaskList from './TaskList';

const ContentContainer = styled.main<{ theme: string }>`
  flex-grow: 1;
  padding: 2rem;
  background-color: ${props => props.theme === 'light' ? '#f9f9f9' : '#222222'};
  color: ${props => props.theme === 'light' ? '#333333' : '#ffffff'};

  @media (max-width: 768px) {
    padding: 1.5rem;
  }

  @media (max-width: 480px) {
    padding: 1rem;
  }
`;

const Title = styled.h2<{ theme: string }>`
  margin-top: 0;
  margin-bottom: 1.5rem;
  font-size: 1.8rem;
  color: ${props => props.theme === 'light' ? '#333333' : '#ffffff'};
  border-bottom: 2px solid ${props => props.theme === 'light' ? '#e0e0e0' : '#444444'};
  padding-bottom: 0.5rem;

  @media (max-width: 768px) {
    font-size: 1.5rem;
    margin-bottom: 1.2rem;
  }

  @media (max-width: 480px) {
    font-size: 1.3rem;
    margin-bottom: 1rem;
  }
`;

const Content: React.FC = () => {
  const { theme } = useTheme();
  const { isAuthenticated } = useUser();

  return (
    <ContentContainer theme={theme}>
      <Title>任务管理系统</Title>

      {isAuthenticated ? (
        <TaskList />
      ) : (
        <div style={{
          backgroundColor: theme === 'light' ? '#ffffff' : '#444444',
          borderRadius: '8px',
          padding: '2rem',
          textAlign: 'center',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
        }}>
          <h3>请登录以使用任务管理功能</h3>
          <p>点击右上角的"登录"按钮以体验完整功能。</p>
        </div>
      )}
    </ContentContainer>
  );
};

export default Content;
