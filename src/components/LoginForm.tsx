import React, { useState } from 'react';
import styled from 'styled-components';
import { useTheme } from '../contexts/ThemeContext';
import { useUser } from '../contexts/UserContext';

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
  max-width: 400px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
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

interface LoginFormProps {
  onClose: () => void;
}

const LoginForm: React.FC<LoginFormProps> = ({ onClose }) => {
  const { theme } = useTheme();
  const { login } = useUser();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const success = await login(email, password);
      if (success) {
        onClose();
      } else {
        setError('登录失败，请检查您的凭据');
      }
    } catch (err) {
      setError('登录过程中发生错误');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Overlay onClick={onClose}>
      <FormContainer theme={theme} onClick={(e) => e.stopPropagation()}>
        <Title>登录</Title>
        <form onSubmit={handleSubmit}>
          <FormGroup>
            <Label htmlFor="email">邮箱</Label>
            <Input
              id="email"
              type="email"
              theme={theme}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </FormGroup>
          <FormGroup>
            <Label htmlFor="password">密码</Label>
            <Input
              id="password"
              type="password"
              theme={theme}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </FormGroup>
          {error && <p style={{ color: 'red' }}>{error}</p>}
          <ButtonGroup>
            <Button theme={theme} type="button" onClick={onClose}>
              取消
            </Button>
            <Button theme={theme} primary type="submit" disabled={isLoading}>
              {isLoading ? '登录中...' : '登录'}
            </Button>
          </ButtonGroup>
        </form>
      </FormContainer>
    </Overlay>
  );
};

export default LoginForm;
