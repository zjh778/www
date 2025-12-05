import React from 'react';
import styled, { keyframes } from 'styled-components';
import { useTheme } from '../contexts/ThemeContext';

const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const SpinnerContainer = styled.div<{ theme: string }>`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 2rem;
  width: 100%;
`;

const Spinner = styled.div<{ theme: string }>`
  border: 4px solid ${props => props.theme === 'light' ? '#f3f3f3' : '#444'};
  border-top: 4px solid #4285f4;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  animation: ${spin} 1s linear infinite;
`;

const LoadingText = styled.p<{ theme: string }>`
  margin-left: 1rem;
  color: ${props => props.theme === 'light' ? '#333' : '#fff'};
`;

const LoadingSpinner: React.FC = () => {
  const { theme } = useTheme();

  return (
    <SpinnerContainer theme={theme}>
      <Spinner theme={theme} />
      <LoadingText theme={theme}>加载中...</LoadingText>
    </SpinnerContainer>
  );
};

export default LoadingSpinner;
