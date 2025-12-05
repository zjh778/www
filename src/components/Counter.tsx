import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useTheme } from '../contexts/ThemeContext';

const CounterContainer = styled.div<{ theme: string }>`
  background-color: ${props => props.theme === 'light' ? '#ffffff' : '#444444'};
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  max-width: 400px;
  margin: 0 auto;
`;

const CounterDisplay = styled.div<{ theme: string }>`
  font-size: 3rem;
  font-weight: bold;
  text-align: center;
  margin: 1rem 0;
  color: ${props => props.theme === 'light' ? '#4285f4' : '#5a95f5'};
`;

const ButtonGroup = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
`;

const Button = styled.button<{ theme: string }>`
  background-color: ${props => props.theme === 'light' ? '#4285f4' : '#5a95f5'};
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;

  &:hover {
    background-color: ${props => props.theme === 'light' ? '#3367d6' : '#4a85e5'};
  }

  &:disabled {
    background-color: #cccccc;
    cursor: not-allowed;
  }
`;

const Status = styled.p<{ theme: string }>`
  text-align: center;
  margin-top: 1rem;
  color: ${props => props.theme === 'light' ? '#666' : '#aaa'};
`;

const Counter: React.FC = () => {
  const { theme } = useTheme();
  const [count, setCount] = useState(0);
  const [isIncrementing, setIsIncrementing] = useState(false);
  const [isDecrementing, setIsDecrementing] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isIncrementing) {
      interval = setInterval(() => {
        setCount(prevCount => prevCount + 1);
      }, 100);
    }

    return () => clearInterval(interval);
  }, [isIncrementing]);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isDecrementing) {
      interval = setInterval(() => {
        setCount(prevCount => prevCount - 1);
      }, 100);
    }

    return () => clearInterval(interval);
  }, [isDecrementing]);

  const handleIncrementStart = () => {
    setCount(count + 1);
    setIsIncrementing(true);
  };

  const handleIncrementEnd = () => {
    setIsIncrementing(false);
  };

  const handleDecrementStart = () => {
    setCount(count - 1);
    setIsDecrementing(true);
  };

  const handleDecrementEnd = () => {
    setIsDecrementing(false);
  };

  const handleReset = () => {
    setCount(0);
  };

  return (
    <CounterContainer theme={theme}>
      <h3>计数器</h3>
      <CounterDisplay theme={theme}>{count}</CounterDisplay>
      <ButtonGroup>
        <Button 
          theme={theme} 
          onMouseDown={handleDecrementStart} 
          onMouseUp={handleDecrementEnd}
          onMouseLeave={handleDecrementEnd}
          onTouchStart={handleDecrementStart}
          onTouchEnd={handleDecrementEnd}
        >
          -
        </Button>
        <Button theme={theme} onClick={handleReset}>重置</Button>
        <Button 
          theme={theme} 
          onMouseDown={handleIncrementStart} 
          onMouseUp={handleIncrementEnd}
          onMouseLeave={handleIncrementEnd}
          onTouchStart={handleIncrementStart}
          onTouchEnd={handleIncrementEnd}
        >
          +
        </Button>
      </ButtonGroup>
      <Status theme={theme}>
        {isIncrementing && '正在增加...'}
        {isDecrementing && '正在减少...'}
        {!isIncrementing && !isDecrementing && '长按 +/- 按钮可连续增减'}
      </Status>
    </CounterContainer>
  );
};

export default Counter;
