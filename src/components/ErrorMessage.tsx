import React from 'react';
import styled from 'styled-components';
import { useTheme } from '../contexts/ThemeContext';

const ErrorContainer = styled.div<{ theme: string }>`
  background-color: ${props => props.theme === 'light' ? '#ffebee' : '#5d2b2b'};
  color: ${props => props.theme === 'light' ? '#c62828' : '#ff8a80'};
  padding: 1rem;
  border-radius: 4px;
  margin: 1rem 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const ErrorMessage = styled.p`
  margin: 0;
  font-size: 0.9rem;
`;

const CloseButton = styled.button<{ theme: string }>`
  background: none;
  border: none;
  color: ${props => props.theme === 'light' ? '#c62828' : '#ff8a80'};
  cursor: pointer;
  font-size: 1.2rem;
  padding: 0;
  margin-left: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  transition: background-color 0.2s;

  &:hover {
    background-color: ${props => props.theme === 'light' ? 'rgba(198, 40, 40, 0.1)' : 'rgba(255, 138, 128, 0.1)'};
  }
`;

interface ErrorMessageProps {
  message: string;
  onClose?: () => void;
}

const ErrorMessageComponent: React.FC<ErrorMessageProps> = ({ message, onClose }) => {
  const { theme } = useTheme();

  return (
    <ErrorContainer theme={theme}>
      <ErrorMessage>{message}</ErrorMessage>
      {onClose && (
        <CloseButton theme={theme} onClick={onClose} aria-label="关闭错误提示">
          ×
        </CloseButton>
      )}
    </ErrorContainer>
  );
};

export default ErrorMessageComponent;
